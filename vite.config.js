import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { directProductPages } from './scripts/direct-product-pages.js'
import { appSwitchPage } from './scripts/app-switch-page.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), appSwitchPage(), directProductPages()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        // The App Switch overview is its own page (app-switch/index.html), built with the design kit.
        appSwitch: resolve(import.meta.dirname, 'app-switch/index.html'),
      },
    },
  },
})
