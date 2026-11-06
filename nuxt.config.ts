export default defineNuxtConfig({
  compatibilityDate: '2026-09-17',
  devtools: { enabled: true },
  ssr: true,
  modules: ['@nuxt/ui', '@pinia/nuxt', '@nuxt/image'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    lainezApiUrl:
        process.env.NUXT_PUBLIC_API_BASE ||
        'https://grupolainez.com/api/web/v1',
    lainezApiKey: process.env.NUXT_LAINEZ_API_KEY,
    public: {
      siteUrl: 'https://surtilainez.com'
    }
  },
  components: [
    {
      path: '~/components',
      pathPrefix: false
    }
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'es' },
      titleTemplate: '%s | Surtidora Laínez',
      meta: [
        { name: 'theme-color', content: '#304FA3' },
        { name: 'description', content: 'Muebles, electrodomésticos, tecnología y motocicletas en Surtidora Laínez.' }
      ]
    }
  }
})
