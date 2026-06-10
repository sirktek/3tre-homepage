import { defineConfig } from 'vite'
import { resolve } from 'path'

// Mirrors the sirk-tek-homepage setup: Vite bundles the site's custom JS/CSS
// from `assets/` into `static/assets/`, which Hugo then serves as static files.
// A manifest is emitted so the Hugo layout can resolve the hashed filenames.
export default defineConfig({
  root: 'assets',
  // Relative base so emitted asset URLs (e.g. @font-face src) resolve under any
  // deploy path — root domain or a GitHub Pages project subpath.
  base: './',
  build: {
    outDir: '../static/assets',
    emptyOutDir: true,
    manifest: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'assets/js/main.js')
      },
      output: {
        entryFileNames: 'js/[name]-[hash].js',
        chunkFileNames: 'js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name.split('.')
          const ext = info[info.length - 1]
          if (/\.(css)$/.test(assetInfo.name)) {
            return `css/[name]-[hash].${ext}`
          }
          return `[name]-[hash].${ext}`
        }
      }
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler'
      }
    }
  },
  server: {
    proxy: {
      '/': 'http://localhost:1313'
    }
  }
})
