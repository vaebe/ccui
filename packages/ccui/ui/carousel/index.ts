import type { App } from 'vue'
import { register } from '../shared/register'
import Carousel from './src/carousel'
export type { CarouselDotPosition, CarouselEffect, CarouselExpose, CarouselProps } from './src/carousel-types'

Carousel.install = function (app: App): void {
  register(app, Carousel)
}

export { Carousel, Carousel as CcCarousel }

export default {
  title: 'Carousel 走马灯',
  category: '数据展示',
  status: '80%',
  install(app: App): void {
    register(app, Carousel)
  },
}
