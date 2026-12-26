import type { App } from 'vue'
import { register } from '../shared/register'
import { Link, Paragraph, Text, Title, Typography } from './src/typography'
export type {
  CopyableConfig,
  EditableConfig,
  EllipsisConfig,
  LinkProps,
  ParagraphProps,
  TextProps,
  TitleLevel,
  TitleProps,
  TypographyType,
} from './src/typography-types'

const components = [Typography, Text, Paragraph, Title, Link]

;(Typography as any).install = function (app: App): void {
  components.forEach((c) => register(app, c))
}

export {
  Link,
  Link as CcLink,
  Paragraph,
  Paragraph as CcParagraph,
  Text,
  Text as CcText,
  Title,
  Title as CcTitle,
  Typography,
  Typography as CcTypography,
}

export default {
  title: 'Typography 排版',
  category: '通用',
  status: '100%',
  install(app: App): void {
    components.forEach((c) => register(app, c))
  },
}
