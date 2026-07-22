export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  css: [
    '~/assets/css/main.css'
  ],

  app: {
    head: {
      title: 'XV Años Ivanna Gisselle',
      meta: [
        {
          name: 'description',
          content: 'Invitación digital para los XV años de Ivanna Gisselle Casarrubias Ocampo.'
        },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, maximum-scale=1'
        }
      ],
      link: [
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com'
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: ''
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Great+Vibes&family=Montserrat:wght@300;400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap'
        }
      ]
    }
  },

  modules: [
    '@vueuse/motion/nuxt'
  ]
})