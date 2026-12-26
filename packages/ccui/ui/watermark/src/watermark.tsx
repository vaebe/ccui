import type { WatermarkFont, WatermarkProps } from './watermark-types'
import { defineComponent, mergeProps, onBeforeUnmount, onMounted, ref, useAttrs, watch } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { watermarkProps } from './watermark-types'
import './watermark.scss'

interface ResolvedFont {
  color: string
  fontSize: number
  fontWeight: NonNullable<WatermarkFont['fontWeight']>
  fontStyle: NonNullable<WatermarkFont['fontStyle']>
  fontFamily: string
}

const FONT_DEFAULTS: ResolvedFont = {
  color: 'rgba(128, 128, 128, 0.15)',
  fontSize: 16,
  fontWeight: 'normal',
  fontStyle: 'normal',
  fontFamily: 'sans-serif',
}

const WATERMARK_TAG = 'data-ccui-watermark'

/** 将外部数值归一化，避免无效尺寸或间距生成不可用的 canvas/CSS。 */
function normalizeNumber(value: number, fallback: number, min = -Infinity) {
  return Number.isFinite(value) && value >= min ? value : fallback
}

function getRatio() {
  return typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1
}

function buildStyleString(
  zIndex: number,
  gap: [number, number],
  offset: [number, number] | undefined,
  dataUrl: string,
  size: { width: number; height: number },
): string {
  const [gapX, gapY] = gap
  const offsetLeft = offset?.[0] ?? gapX / 2
  const offsetTop = offset?.[1] ?? gapY / 2
  const bgWidth = size.width + gapX
  const bgHeight = size.height + gapY
  return [
    'position: absolute',
    'inset: 0',
    'pointer-events: none',
    `z-index: ${zIndex}`,
    `background-image: url('${dataUrl}')`,
    `background-size: ${bgWidth}px ${bgHeight}px`,
    `background-position: ${offsetLeft}px ${offsetTop}px`,
    'background-repeat: repeat',
  ].join(';')
}

function drawText(ctx: CanvasRenderingContext2D, lines: string[], width: number, height: number, font: ResolvedFont) {
  const fontSize = font.fontSize
  ctx.font = `${font.fontStyle} ${font.fontWeight} ${fontSize}px ${font.fontFamily}`
  ctx.fillStyle = font.color
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'center'
  const lineHeight = fontSize + 4
  const startY = height / 2 - ((lines.length - 1) * lineHeight) / 2
  lines.forEach((line, i) => {
    ctx.fillText(line, width / 2, startY + i * lineHeight)
  })
}

export default defineComponent({
  name: 'CcWatermark',
  props: watermarkProps,
  setup(props: WatermarkProps, { slots }) {
    const ns = useNamespace('watermark')
    const attrs = useAttrs()
    const containerRef = ref<HTMLDivElement>()
    const watermarkEl = ref<HTMLDivElement | null>(null)
    let observer: MutationObserver | null = null
    // 单调递增的渲染序号：丢弃过期（被后续渲染取代）的异步结果，避免并发竞态
    let renderToken = 0

    const generateBase64 = async (): Promise<{ url: string; size: { width: number; height: number } } | null> => {
      const ratio = getRatio()
      const canvas = document.createElement('canvas')
      let ctx: CanvasRenderingContext2D | null = null
      try {
        ctx = canvas.getContext('2d')
      } catch {
        ctx = null
      }
      if (!ctx) {
        return null
      }
      const width = normalizeNumber(props.width, 120, 1)
      const height = normalizeNumber(props.height, 64, 1)
      const w = width * ratio
      const h = height * ratio
      canvas.width = w
      canvas.height = h

      ctx.translate(w / 2, h / 2)
      ctx.rotate((Math.PI / 180) * normalizeNumber(props.rotate, -22))
      ctx.translate(-w / 2, -h / 2)
      ctx.scale(ratio, ratio)

      const font = {
        ...FONT_DEFAULTS,
        ...props.font,
        // Canvas 接受的字号必须为有限正数，保留其它合法字体配置。
        fontSize: normalizeNumber(props.font.fontSize ?? FONT_DEFAULTS.fontSize, FONT_DEFAULTS.fontSize, 1),
      }

      if (props.image) {
        try {
          const img = new Image()
          img.crossOrigin = 'anonymous'
          await new Promise<void>((resolve, reject) => {
            img.onload = () => resolve()
            img.onerror = reject
            img.src = props.image
          })
          ctx.drawImage(img, 0, 0, width, height)
        } catch {
          // fallback to text
          const text = Array.isArray(props.content) ? props.content : [props.content]
          drawText(ctx, text.filter(Boolean) as string[], width, height, font)
        }
      } else {
        const text = Array.isArray(props.content) ? props.content : [props.content]
        drawText(ctx, text.filter(Boolean) as string[], width, height, font)
      }

      let url: string
      try {
        url = canvas.toDataURL()
      } catch {
        // 画布被跨域图片污染，toDataURL 抛 SecurityError；返回 null 走仅占位 style 分支
        return null
      }
      return {
        url,
        size: { width, height },
      }
    }

    const handleMutations = (mutations: MutationRecord[]) => {
      let needRebuild = false
      for (const m of mutations) {
        // 水印节点被移除
        m.removedNodes.forEach((n) => {
          if (n === watermarkEl.value) {
            needRebuild = true
          }
        })
        // 水印节点自身的 style / class 被篡改（如手动删除 background-image）
        if (m.type === 'attributes' && m.target === watermarkEl.value) {
          needRebuild = true
        }
      }
      if (needRebuild) {
        watermarkEl.value?.remove()
        watermarkEl.value = null
        renderWatermark()
      }
    }

    // 容器只看子节点增删（抓水印被移除）；水印节点单独看 style/class（抓篡改），
    // 不用 subtree，避免业务内容里任意后代的属性变更都唤起回调
    const reobserve = () => {
      if (!containerRef.value || typeof MutationObserver === 'undefined') {
        return
      }
      if (!observer) {
        observer = new MutationObserver(handleMutations)
      }
      observer.disconnect()
      observer.observe(containerRef.value, { childList: true })
      if (watermarkEl.value) {
        observer.observe(watermarkEl.value, { attributes: true, attributeFilter: ['style', 'class'] })
      }
    }

    const renderWatermark = async () => {
      if (!containerRef.value) {
        return
      }
      const token = ++renderToken
      const result = await generateBase64()
      // 过期结果（已被后续渲染取代）或已卸载则丢弃，确保只有最新一次写入 style
      if (token !== renderToken || !containerRef.value) {
        return
      }
      // 先断开 observer 再做自身 DOM 写入：disconnect 会清空待处理记录，
      // 自身的 append/setAttribute 不会被记录，彻底避免「标记位 + 微任务」的竞态
      observer?.disconnect()
      if (!watermarkEl.value) {
        watermarkEl.value = document.createElement('div')
        watermarkEl.value.setAttribute(WATERMARK_TAG, '1')
        // 水印层仅为视觉背景，避免被辅助技术重复读取。
        watermarkEl.value.setAttribute('aria-hidden', 'true')
        containerRef.value.appendChild(watermarkEl.value)
      }
      watermarkEl.value.className = props.ui?.overlay ?? ''
      const styleStr = result
        ? buildStyleString(
            normalizeNumber(props.zIndex, 9),
            [normalizeNumber(props.gap[0], 100, 0), normalizeNumber(props.gap[1], 100, 0)],
            props.offset && [normalizeNumber(props.offset[0], 0), normalizeNumber(props.offset[1], 0)],
            result.url,
            result.size,
          )
        : `position: absolute; inset: 0; pointer-events: none; z-index: ${normalizeNumber(props.zIndex, 9)};`
      watermarkEl.value.setAttribute('style', styleStr)
      reobserve()
    }

    onMounted(() => {
      renderWatermark()
    })
    onBeforeUnmount(() => {
      observer?.disconnect()
      observer = null
      watermarkEl.value?.remove()
      watermarkEl.value = null
    })

    watch(
      () => [
        props.ui?.overlay,
        props.content,
        props.image,
        props.width,
        props.height,
        props.rotate,
        props.gap,
        props.offset,
        props.zIndex,
        props.font,
      ],
      () => {
        renderWatermark()
      },
      { deep: true },
    )

    return () => (
      <div
        ref={containerRef}
        {...mergeProps(attrs, { class: [ns.b(), props.ui?.root], 'data-unstyled': props.unstyled || undefined })}
      >
        {slots.default?.()}
      </div>
    )
  },
})
