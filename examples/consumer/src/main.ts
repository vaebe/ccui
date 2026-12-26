import { createApp } from 'vue'

async function mount() {
  switch (new URLSearchParams(location.search).get('path')) {
    case 'named':
      return createApp((await import('./Named.vue')).default).mount('#app')
    case 'subpath':
      return createApp((await import('./Subpath.vue')).default).mount('#app')
    case 'auto':
      return createApp((await import('./Auto.vue')).default).mount('#app')
    default:
      return import('./install')
  }
}

void mount()
