import sidebar from './sidebar'

const [guide, ...components] = sidebar['/']

export default {
  '/components/': [{ text: '基础组件', link: '/components/' }, ...components],
  '/': [guide],
}
