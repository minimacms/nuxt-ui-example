// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui',
    '@vueuse/nuxt',
    'motion-v/nuxt',
    '@hey-api/nuxt',
    '@nuxtjs/mdc'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  mdc: {
    components: {
      prose: true
    }
  },

  runtimeConfig: {
    public: {
      minimaPublicApiKey: process.env.NUXT_PUBLIC_MINIMA_PUBLIC_API_KEY
    }
  },

  compatibilityDate: '2025-10-30',

  nitro: {
    routeRules: {
      '/': { swr: 60 * 60 * 24 }
    },
    preset: 'cloudflare-module',
    sourceMap: false
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  heyApi: {
    config: {
      input: 'https://minima.ltd/api/v1/openapi.public.json'
    }
  }
})
