import { useConfig } from '@vaebe/ccui'
export { uiProps, useNamespace } from '@vaebe/ccui'
export type { Ui, ControlSize } from '@vaebe/ccui'

export type AiLanguage = 'zh-CN' | 'en-US' | 'ja-JP' | 'ko-KR'
export type AiMessages<Key extends string> = {
  'zh-CN': Record<Key, string>
} & Partial<Record<Exclude<AiLanguage, 'zh-CN'>, Partial<Record<Key, string>>>>

export function useAiText<Key extends string>(messages: AiMessages<Key>) {
  const config = useConfig()
  return (key: Key, explicit?: string) => {
    const language = config.locale?.locale as AiLanguage
    return explicit || messages[language]?.[key] || messages['zh-CN'][key]
  }
}
