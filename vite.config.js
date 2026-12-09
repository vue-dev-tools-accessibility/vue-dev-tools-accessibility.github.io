/* eslint-disable import-x/no-extraneous-dependencies */
import { fileURLToPath, URL } from 'node:url';

/* eslint-disable-next-line */
import vue from '@vitejs/plugin-vue';
/* eslint-disable-next-line */
import { defineConfig } from 'vite';
import vueDevTools from 'vite-plugin-vue-devtools';
import vueDevToolsAccessibility from 'vue-dev-tools-accessibility';

const config = defineConfig({
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              test: /node_modules\/normalize.css/,
              name: 'normalize'
            },
            {
              test: /node_modules\/vue-options-api-constants-plugin/,
              name: 'vue-options-api-constants-plugin'
            },
            {
              test: /node_modules\/vue-doxen/,
              name: 'vue-doxen'
            },
            {
              test: /node_modules\/vue/,
              name: 'vue'
            },
            {
              test: /node_modules/,
              name: 'vendors'
            },
            {
              test: /index\.js/,
              name: 'CSSLOP'
            }
          ]
        }
      }
    },
    sourcemap: true
  },
  plugins: [
    vue(),
    vueDevTools({
      launchEditor: 'subl'
    }),
    vueDevToolsAccessibility()
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
});

export default config;
