export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: false },

  modules: ['@vite-pwa/nuxt'],

  app: {
    head: {
      title: 'Dm Snack\'licious - Cookies & Verrines Artisanaux',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Découvrez nos délicieux cookies et verrines artisanaux. Commandez facilement vos packs préférés.' },
        { name: 'theme-color', content: '#3D2820' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },

  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: 'Dm Snack\'licious',
      short_name: 'DmSnack',
      description: 'Cookies et Verrines Artisanaux',
      theme_color: '#3D2820',
      background_color: '#FFFFFF',
      icons: [
        {
          src: '/logodmsnack_(1).png',
          sizes: '192x192',
          type: 'image/png'
        },
        {
          src: '/logodmsnack_(1).png',
          sizes: '512x512',
          type: 'image/png'
        }
      ]
    },
    workbox: {
      navigateFallback: '/',
      globPatterns: ['**/*.{js,css,html,png,svg,ico,jpeg,jpg}']
    },
    devOptions: {
      enabled: true,
      type: 'module'
    }
  },

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    public: {
      supabaseUrl: process.env.NUXT_PUBLIC_SUPABASE_URL || process.env.VITE_SUPABASE_URL,
      supabaseKey: process.env.NUXT_PUBLIC_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY
    }
  }
})
