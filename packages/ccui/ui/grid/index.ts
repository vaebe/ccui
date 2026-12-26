import type { App } from 'vue'
import { register } from '../shared/register'
import { Col, Row } from './src/grid'
export type { Align, Breakpoint, ColProps, ColSize, ColSizeProp, Gutter, Justify, RowProps } from './src/grid-types'

;(Row as any).install = function (app: App): void {
  register(app, Row)
  register(app, Col)
}

export { Col, Col as CcCol, Row, Row as CcRow }

export default {
  title: 'Grid 栅格',
  category: '布局',
  status: '100%',
  install(app: App): void {
    register(app, Row)
    register(app, Col)
  },
}
