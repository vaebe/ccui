import { expect, test } from './support/test'
import { openFixture } from './support/open-fixture'

test.beforeEach(async ({ page }) => {
  await openFixture(page, 'display', 'display-fixtures')
})

test('[CcAlert] renders warning message, description, and live alert semantics', async ({ page }) => {
  const alert = page.getByRole('alert')
  await expect(alert).toHaveClass(/ccui-alert--warning/)
  await expect(alert).toContainText('Storage almost fullRemove unused files')
})

test('[CcAlert] emits close and removes itself from the document', async ({ page }) => {
  // 精确匹配 Alert 的关闭按钮，避免同时命中“关闭标签”等其他控件。
  await page.getByRole('button', { name: '关闭', exact: true }).click()
  await expect(page.getByRole('alert')).toHaveCount(0)
  await expect(page.getByTestId('alert-close-count')).toHaveText('1')
})

test('[CcAvatar] derives initials from a multi-part name', async ({ page }) => {
  await expect(page.locator('.ccui-avatar')).toContainText('AL')
})

test('[CcAvatar] applies requested square geometry to its text surface', async ({ page }) => {
  const avatar = page.locator('.ccui-avatar__style')
  await expect(avatar).toHaveCSS('width', '48px')
  await expect(avatar).toHaveCSS('height', '48px')
})

test('[CcBadge] truncates counts above overflowCount', async ({ page }) => {
  await expect(page.locator('.ccui-badge').filter({ hasText: 'Inbox' })).toContainText('99+')
})

test('[CcBadge] preserves the exact count as an accessible title', async ({ page }) => {
  await expect(page.locator('.ccui-badge__sup')).toHaveAttribute('title', '120')
})

test('[CcBadgeRibbon] renders ribbon and wrapped slot content', async ({ page }) => {
  const ribbon = page.locator('.ccui-badge-ribbon')
  await expect(ribbon).toContainText('Featured')
  await expect(page.getByText('Ribbon content')).toBeVisible()
})

test('[CcBadgeRibbon] applies end placement state', async ({ page }) => {
  await expect(page.locator('.ccui-badge-ribbon')).toHaveClass(/end/)
})

test('[CcBorderBeam] renders its decorative layer as hidden from assistive technology', async ({ page }) => {
  await expect(page.locator('.ccui-border-beam__effect').first()).toHaveAttribute('aria-hidden', 'true')
})

test('[CcBorderBeam] exposes configured animation geometry and content', async ({ page }) => {
  const beam = page.locator('.ccui-border-beam')
  await expect(beam).toContainText('Beam content')
  await expect(beam).toHaveCSS('--ccui-bb-border-width', '1px')
})

test('[CcBorderBeam] keeps evenly delayed effects inside a clipping asChild host', async ({ page }) => {
  const host = page.getByTestId('border-beam-child-host')
  const effects = host.locator('.ccui-border-beam__effect--child')
  await expect(effects).toHaveCount(3)
  await expect(effects.nth(1)).toHaveCSS('--ccui-bb-delay', '-2s')
  await expect(effects.first()).toHaveCSS('--ccui-bb-inset-offset', '0px')
  await expect(effects.first()).toHaveCSS('border-radius', '12px 12px 0px 0px')
})

test('[CcBorderBeam] refreshes inferred inset when an ancestor class changes the border box', async ({ page }) => {
  const host = page.getByTestId('border-beam-dynamic-host')
  const effect = host.locator('.ccui-border-beam__effect--child')
  await expect(host).toHaveCSS('border-top-width', '2px')
  await expect(effect).toHaveCSS('--ccui-bb-inset-offset', '-2px -2px -2px -2px')

  await page.getByRole('button', { name: 'Widen beam border' }).click()
  await expect(host).toHaveCSS('border-top-width', '6px')
  await expect(effect).toHaveCSS('--ccui-bb-inset-offset', '-6px -6px -6px -6px')
})

test('[CcBreadcrumb] renders a labelled navigation landmark', async ({ page }) => {
  await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible()
})

test('[CcBreadcrumb] renders separators between supplied items', async ({ page }) => {
  // 两个面包屑项目之间只应渲染一个分隔符，末项不追加分隔符。
  await expect(page.locator('.ccui-breadcrumb__separator')).toHaveCount(1)
})

test('[CcBreadcrumbItem] renders linked items with their href', async ({ page }) => {
  await expect(page.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/home')
})

test('[CcBreadcrumbItem] marks the terminal item as the current page', async ({ page }) => {
  await expect(page.getByText('Components', { exact: true })).toHaveAttribute('aria-current', 'page')
})

test('[CcButton] emits a click through the native button surface', async ({ page }) => {
  await page.getByRole('button', { name: 'Primary action' }).click()
  await expect(page.getByTestId('display-button-clicks')).toHaveText('1')
})

test('[CcButton] maps disabled state to native semantics', async ({ page }) => {
  await expect(page.getByRole('button', { name: 'Unavailable action' })).toBeDisabled()
})

test('[CcButtonGroup] wraps its two related buttons', async ({ page }) => {
  await expect(page.locator('.ccui-button-group').getByRole('button')).toHaveCount(2)
})

test('[CcButtonGroup] propagates the small size to grouped buttons', async ({ page }) => {
  await expect(page.getByRole('button', { name: 'Primary action' })).toHaveClass(/small/)
})

test('[CcButton3d] emits click events from the front control', async ({ page }) => {
  await page.getByRole('button', { name: '3D action' }).click()
  await expect(page.getByTestId('display-button-clicks')).toHaveText('1')
})

test('[CcButton3d] applies the success visual state and button semantics', async ({ page }) => {
  const button = page.getByRole('button', { name: '3D action' })
  await expect(button).toHaveClass(/ccui-button-3d--success/)
  await expect(button).toBeEnabled()
})

test('[CcCard] renders configured header and default body slots', async ({ page }) => {
  const card = page.locator('.ccui-card')
  await expect(card.locator('.ccui-card__header')).toHaveText('Release notes')
  await expect(card.locator('.ccui-card__body')).toContainText('Version 2')
})

test('[CcCard] applies the default always-shadow state', async ({ page }) => {
  await expect(page.locator('.ccui-card')).toHaveClass(/ccui-card--always-shadow/)
})

test('[CcCardMeta] renders its title slot surface', async ({ page }) => {
  await expect(page.locator('.ccui-card-meta__title')).toHaveText('Version 2')
})

test('[CcCardMeta] renders its description surface', async ({ page }) => {
  await expect(page.locator('.ccui-card-meta__description')).toHaveText('A stable release')
})

test('[CcDescriptions] renders title and bordered state', async ({ page }) => {
  const descriptions = page.locator('.ccui-descriptions')
  await expect(descriptions).toHaveClass(/bordered/)
  await expect(descriptions.locator('.ccui-descriptions__title')).toHaveText('User profile')
})

test('[CcDescriptions] lays out supplied data in a semantic table', async ({ page }) => {
  await expect(page.locator('.ccui-descriptions table')).toBeVisible()
  await expect(page.locator('.ccui-descriptions__row')).toHaveCount(1)
})

test('[CcDescriptionsItem] exposes Name through a row header', async ({ page }) => {
  await expect(page.getByRole('rowheader', { name: 'Name' })).toBeVisible()
})

test('[CcDescriptionsItem] renders the matching item value in a cell', async ({ page }) => {
  await expect(page.getByRole('cell', { name: 'Grace Hopper' })).toBeVisible()
})

test('[CcDivider] renders slotted divider content', async ({ page }) => {
  await expect(page.locator('.ccui-divider')).toContainText('More content')
})

test('[CcDivider] uses the default horizontal solid border', async ({ page }) => {
  const divider = page.locator('.ccui-divider')
  await expect(divider).toHaveCSS('border-top-style', 'solid')
})

test('[CcEmpty] renders an explicit empty-state description', async ({ page }) => {
  await expect(page.locator('.ccui-empty')).toContainText('Nothing to display')
})

test('[CcEmpty] supplies a decorative default illustration', async ({ page }) => {
  await expect(page.locator('.ccui-empty svg')).toHaveAttribute('aria-hidden', 'true')
})

test('[CcFlex] applies flex layout and requested justification', async ({ page }) => {
  const flex = page.getByTestId('display-layout').locator('.ccui-flex')
  await expect(flex).toHaveCSS('display', 'flex')
  await expect(flex).toHaveCSS('justify-content', 'space-between')
})

test('[CcFlex] applies numeric gap geometry', async ({ page }) => {
  await expect(page.getByTestId('display-layout').locator('.ccui-flex')).toHaveCSS('gap', '12px')
})

test('[CcRow] renders both provided grid columns', async ({ page }) => {
  await expect(page.locator('.ccui-row > .ccui-col')).toHaveCount(2)
})

test('[CcRow] applies half-gutter negative inline margins', async ({ page }) => {
  const row = page.locator('.ccui-row')
  await expect(row).toHaveCSS('margin-left', '-8px')
  await expect(row).toHaveCSS('margin-right', '-8px')
})

test('[CcCol] maps span values to modifier classes', async ({ page }) => {
  await expect(page.locator('.ccui-col').first()).toHaveClass(/ccui-col--span-8/)
  await expect(page.locator('.ccui-col').nth(1)).toHaveClass(/ccui-col--span-16/)
})

test('[CcCol] inherits half of the Row gutter as padding', async ({ page }) => {
  await expect(page.locator('.ccui-col').first()).toHaveCSS('padding-left', '8px')
})

test('[CcIcon] exposes labelled noninteractive icons as images', async ({ page }) => {
  const icon = page.getByRole('img', { name: 'Settings icon' })
  await expect(icon).toHaveCSS('font-size', '24px')
  await expect(icon.locator('svg')).toBeVisible()
})

test('[CcIcon] supports keyboard activation when clickable', async ({ page }) => {
  const icon = page.getByRole('button', { name: 'Clickable icon' })
  await icon.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByTestId('icon-click-count')).toHaveText('1')
})

test('[CcLayout] renders nested layout sections', async ({ page }) => {
  await expect(page.locator('.ccui-layout')).toHaveCount(2)
})

test('[CcLayout] detects its registered Sider child', async ({ page }) => {
  await expect(page.locator('.ccui-layout').nth(1)).toHaveClass(/has-sider/)
})

test('[CcHeader] renders a semantic header element', async ({ page }) => {
  await expect(page.locator('header.ccui-layout-header')).toHaveText('Site header')
})

test('[CcHeader] remains inside the outer Layout', async ({ page }) => {
  await expect(page.locator('.ccui-layout').first().locator('header')).toHaveCount(1)
})

test('[CcContent] renders a semantic main element', async ({ page }) => {
  await expect(page.getByTestId('display-layout').locator('main.ccui-layout-content')).toHaveText('Page content')
})

test('[CcContent] occupies the nested content branch', async ({ page }) => {
  await expect(page.locator('.ccui-layout').nth(1).locator('main')).toHaveCount(1)
})

test('[CcFooter] renders a semantic footer element', async ({ page }) => {
  await expect(page.locator('footer.ccui-layout-footer')).toHaveText('Site footer')
})

test('[CcFooter] remains inside the outer Layout', async ({ page }) => {
  await expect(page.locator('.ccui-layout').first().locator('footer')).toHaveCount(1)
})

test('[CcSider] uses configured expanded width and expansion ARIA', async ({ page }) => {
  const sider = page.locator('aside.ccui-layout-sider')
  await expect(sider).toHaveCSS('width', '160px')
  await expect(sider.getByRole('button')).toHaveAttribute('aria-expanded', 'true')
})

test('[CcSider] keeps default dark content readable', async ({ page }) => {
  const sider = page.locator('aside.ccui-layout-sider')
  await expect(sider).toHaveClass(/sider--dark/)
  await sider.evaluate((el) => el.style.setProperty('--ccui-on-primary', 'rgb(250, 245, 240)'))
  await expect(sider).toHaveCSS('color', 'rgb(250, 245, 240)')
})

test('[CcSider] preserves controlled state at a narrow responsive breakpoint', async ({ page }) => {
  await page.setViewportSize({ width: 600, height: 800 })
  await page.reload()
  await expect(page.getByTestId('display-fixtures')).toBeVisible()
  const sider = page.locator('aside.ccui-layout-sider')
  expect(await page.evaluate(() => window.matchMedia('(max-width: 767px)').matches)).toBe(true)
  await expect(sider).toHaveCSS('width', '160px')
  await expect(page.getByTestId('sider-collapsed')).toHaveText('false')
})

test('[CcProgress] renders its numeric percentage information', async ({ page }) => {
  await expect(page.locator('.ccui-progress__text')).toHaveText('42%')
})

test('[CcProgress] maps percent to line width geometry', async ({ page }) => {
  const ratio = await page.locator('.ccui-progress__bg').evaluate((element) => {
    const inner = element.parentElement!
    return element.getBoundingClientRect().width / inner.getBoundingClientRect().width
  })
  expect(ratio).toBeCloseTo(0.42, 2)
})

test('[CcResult] renders success title and subtitle', async ({ page }) => {
  const result = page.locator('.ccui-result')
  await expect(result).toContainText('Payment complete')
  await expect(result).toContainText('Receipt is ready')
})

test('[CcResult] applies success state and renders its status icon', async ({ page }) => {
  const result = page.locator('.ccui-result')
  await expect(result).toHaveClass(/ccui-result--success/)
  await expect(result.locator('svg')).toBeVisible()
})

test('[CcSkeleton] renders the requested avatar placeholder', async ({ page }) => {
  await expect(page.locator('.ccui-skeleton__avatar')).toBeVisible()
})

test('[CcSkeleton] renders exactly two requested paragraph rows', async ({ page }) => {
  await expect(page.locator('.ccui-skeleton__paragraph-row')).toHaveCount(2)
})

test('[CcSkeletonNode] exposes busy and decorative ARIA state', async ({ page }) => {
  const node = page.locator('.ccui-skeleton-node')
  await expect(node).toHaveAttribute('aria-busy', 'true')
  await expect(node).toHaveAttribute('aria-hidden', 'true')
})

test('[CcSkeletonNode] applies explicit width and height geometry', async ({ page }) => {
  const node = page.locator('.ccui-skeleton-node')
  await expect(node).toHaveCSS('width', '80px')
  await expect(node).toHaveCSS('height', '24px')
})

test('[CcSpace] wraps each slotted child in an item', async ({ page }) => {
  await expect(page.locator('.ccui-space__item')).toHaveCount(2)
})

test('[CcSpace] applies vertical direction and numeric row gap', async ({ page }) => {
  const space = page.locator('.ccui-space')
  await expect(space).toHaveClass(/vertical/)
  await expect(space).toHaveCSS('row-gap', '12px')
})

test('[CcSpaceCompact] renders a compact grouping root', async ({ page }) => {
  await expect(page.locator('.ccui-space-compact')).toBeVisible()
})

test('[CcSpaceCompact] preserves both compact child controls', async ({ page }) => {
  await expect(page.locator('.ccui-space-compact').getByRole('button')).toHaveCount(2)
})

test('[CcSpin] exposes a polite status with configured tip', async ({ page }) => {
  const spin = page.getByRole('status', { name: 'Loading preview' })
  await expect(spin).toHaveAttribute('aria-live', 'polite')
})

test('[CcSpin] marks nested content busy while spinning', async ({ page }) => {
  await expect(page.locator('.ccui-spin__container')).toHaveAttribute('aria-busy', 'true')
})

test('[CcSteps] identifies the controlled current step', async ({ page }) => {
  await expect(page.locator('[aria-current="step"]')).toContainText('Profile')
})

test('[CcSteps] updates controlled state through keyboard activation', async ({ page }) => {
  const done = page.getByLabel(/Done/)
  await done.focus()
  await page.keyboard.press('Enter')
  await expect(done).toHaveAttribute('aria-current', 'step')
})

test('[CcSteps] stacks navigation items without title overlap on narrow screens', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.reload()

  const steps = page.locator('.ccui-steps--navigation')
  await expect(steps).toHaveCSS('flex-direction', 'column')

  const boxes = await steps.locator('.ccui-steps__item').evaluateAll((items) =>
    items.map((item) => {
      const rect = item.getBoundingClientRect()
      return { top: rect.top, bottom: rect.bottom }
    }),
  )
  expect(boxes).toHaveLength(3)
  expect(boxes[1].top).toBeGreaterThanOrEqual(boxes[0].bottom)
  expect(boxes[2].top).toBeGreaterThanOrEqual(boxes[1].bottom)
})

test('[CcTag] applies success and outlined state classes', async ({ page }) => {
  const tag = page.locator('.ccui-tag').filter({ hasText: 'Stable' })
  await expect(tag).toHaveClass(/success/)
  await expect(tag).toHaveClass(/outlined/)
})

test('[CcTag] emits close and allows its controlled removal', async ({ page }) => {
  await page.locator('.ccui-tag__close').click()
  await expect(page.locator('.ccui-tag').filter({ hasText: 'Stable' })).toHaveCount(0)
})

test('[CcTimeline] renders a timeline root containing all entries', async ({ page }) => {
  await expect(page.locator('.ccui-timeline')).toContainText('Project createdReview requested')
})

test('[CcTimeline] preserves the declared item order', async ({ page }) => {
  await expect(page.locator('.ccui-timeline-item')).toHaveText(['Project created', 'Review requested'])
})

test('[CcTimelineItem] applies a custom green dot color', async ({ page }) => {
  await expect(page.locator('.ccui-timeline-item').first().locator('.ccui-timeline-item__node')).toHaveCSS(
    'border-color',
    'rgb(0, 128, 0)',
  )
})

test('[CcTimelineItem] applies warning type state', async ({ page }) => {
  await expect(page.locator('.ccui-timeline-item').nth(1).locator('.ccui-timeline-item__node')).toHaveClass(/warning/)
})

test('[CcTypography] renders its article landmark wrapper', async ({ page }) => {
  await expect(page.locator('article.ccui-typography')).toBeVisible()
})

test('[CcTypography] groups all four typography subcomponents', async ({ page }) => {
  await expect(page.locator('article.ccui-typography').locator('.ccui-typography')).toHaveCount(4)
})

test('[CcTitle] maps level three to an h3 element', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 3, name: 'Typography title' })).toBeVisible()
})

test('[CcTitle] retains the shared typography class', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Typography title' })).toHaveClass(/ccui-typography/)
})

test('[CcText] renders strong decoration around its content', async ({ page }) => {
  await expect(page.locator('strong')).toHaveText('Strong text')
})

test('[CcText] uses an inline span host', async ({ page }) => {
  await expect(page.locator('span.ccui-typography').filter({ hasText: 'Strong text' })).toBeVisible()
})

test('[CcParagraph] renders the paragraph variant host', async ({ page }) => {
  await expect(page.getByTestId('display-typography').locator('div.ccui-typography--paragraph')).toContainText(
    'const answer = 42',
  )
})

test('[CcParagraph] wraps content in code decoration', async ({ page }) => {
  await expect(page.locator('.ccui-typography--paragraph code')).toHaveText('const answer = 42')
})

test('[CcLink] renders its configured target href', async ({ page }) => {
  await expect(page.getByRole('link', { name: 'Documentation link' })).toHaveAttribute('href', '#display-target')
})

test('[CcLink] preserves an explicit same-context target', async ({ page }) => {
  await expect(page.getByRole('link', { name: 'Documentation link' })).toHaveAttribute('target', '_self')
})

test('[CcWatermark] inserts a noninteractive overlay above slotted content', async ({ page }) => {
  const fixture = page.getByTestId('display-watermark')
  await expect(fixture.getByText('Protected document')).toBeVisible()
  await expect(fixture.locator('[data-ccui-watermark="1"]')).toHaveCSS('pointer-events', 'none')
})

test('[CcWatermark] repairs its overlay after external DOM removal', async ({ page }) => {
  const fixture = page.getByTestId('display-watermark')
  await fixture.locator('[data-ccui-watermark="1"]').evaluate((element) => element.remove())
  await expect(fixture.locator('[data-ccui-watermark="1"]')).toHaveCount(1)
})

test('[CcSplitter,CcPanel] percentage panes survive dragging and viewport changes', async ({ page }) => {
  const reading = page.getByTestId('reading-layout')
  const left = reading.locator('.left-pane')
  await expect(left).toHaveCSS('width', '180px', { timeout: 2000 })
  const separator = reading.getByRole('separator')
  await separator.scrollIntoViewIfNeeded()
  const handle = (await separator.boundingBox())!
  await page.mouse.move(handle.x, handle.y + 30)
  await page.mouse.down()
  await page.mouse.move(handle.x + 220, handle.y + 30)
  await page.mouse.up()
  await expect(left).toHaveCSS('width', '300px')
  await page.setViewportSize({ width: 400, height: 720 })
  await expect(left).toHaveCSS('width', '160px')
  const actions = (await reading.getByText('Actions', { exact: true }).boundingBox())!
  const history = (await reading.getByText('History').boundingBox())!
  expect(history.y - actions.y - actions.height).toBeCloseTo(8)
  await reading.getByRole('button', { name: '展开' }).click({ timeout: 2000 })
  await expect(reading.getByRole('button', { name: '收起' })).toBeVisible()
  expect(await reading.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
})

test('[CcSpin] keeps the loading tip readable with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const status = page.getByRole('status', { name: 'Loading preview' })
  await expect(status.getByText('Loading preview')).toBeVisible()
  await expect(status.locator('.ccui-spin__dot')).toHaveCSS('animation-iteration-count', '1')
  await expect(page.locator('.ccui-skeleton__title')).toHaveCSS('animation-name', 'none')
})

test('[CcCard] local theme and unstyled mode apply independently of body customization', async ({ page }) => {
  const card = page.locator('.ccui-card')
  await expect(card).toHaveCSS('color', 'rgb(237, 237, 171)')
  await expect(card).toHaveCSS('border-top-width', '1px')
  await page.getByRole('button', { name: 'Toggle card style' }).click()
  await expect(card).toHaveCSS('border-top-width', '0px')
  await expect(card).toHaveCSS('box-shadow', 'none')
  await expect(card.locator('.release-body')).toHaveCSS('padding-top', '0px')
})

test('[CcTag] [CcBadge] processing pulses respect system and provider motion preferences', async ({ page }) => {
  const pulses = () =>
    page.evaluate(() => [
      getComputedStyle(document.querySelector('.ccui-tag--processing')!, '::before').animationName,
      getComputedStyle(document.querySelector('.ccui-badge__status-dot--processing')!, '::after').animationName,
    ])
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  expect(await pulses()).toEqual(['ccui-tag-processing-pulse', 'ccuiBadgeProcessing'])
  await page.emulateMedia({ reducedMotion: 'reduce' })
  expect.soft(await pulses()).toEqual(['none', 'none'])
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.getByText('Disable motion').click()
  expect(await pulses()).toEqual(['none', 'none'])
})
