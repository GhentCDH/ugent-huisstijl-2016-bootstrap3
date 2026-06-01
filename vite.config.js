import { defineConfig } from 'vite'
import { resolve } from 'path'
import inject from '@rollup/plugin-inject'

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'js/bundle.entry.js'),
      formats: ['iife'],
      name: 'ugent',
      fileName: () => 'bundle.min',
    },
    outDir: 'static/js',
    emptyOutDir: false,
    sourcemap: true,
    rollupOptions: {
      output: {
        entryFileNames: 'bundle.min.js',
      },
      plugins: [
        inject({
          $: 'jquery',
          jQuery: 'jquery',
          'window.jQuery': 'jquery',
          tocbot: 'tocbot',
          SmoothScroll: 'smooth-scroll',
        }),
      ],
    },
  },
})
