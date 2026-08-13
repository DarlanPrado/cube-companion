// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui', '@tresjs/nuxt'],

  // Required for Tauri — no Node/Nitro server in the desktop shell
  ssr: false,

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  compatibilityDate: '2026-06-30',

  devServer: {
    host: '0.0.0.0'
  },

  vite: {
    clearScreen: false,
    envPrefix: ['VITE_', 'TAURI_'],
    server: {
      strictPort: true
    }
  },

  // Avoids EMFILE / excessive watchers on the Rust target dir
  ignore: ['**/src-tauri/**'],

  // Align static output with tauri.conf.json frontendDist ../dist
  nitro: {
    output: {
      publicDir: 'dist'
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})
