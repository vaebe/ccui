export const sections = [
  { text: '基础组件', link: '/components/', description: '从按钮、表单到弹窗，搭好工作台。' },
  { text: 'AI 组件', link: '/ai/', description: '组织对话、展示回答，跟进任务执行。' },
  { text: '图标', link: '/icons/', description: '为消息、文件和工具操作选择图标。' },
]

export default [
  { text: '指南', link: '/quick-start' },
  ...sections.map(({ text, link }) => ({ text, link })),
  { text: 'Playground', link: '/playground/' },
  { text: '贡献者', link: '/team' },
]
