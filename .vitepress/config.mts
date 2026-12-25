import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  head: [

    ['link', { rel: 'icon', href: '/crinière.png' }],],
  title: "Nophinou",
  description: "Nophinou",
  base: '/',
  logo: '/crinière.png',
  cleanUrls: true,
  locales: {
    root: {
      label: 'English',
      lang: 'en',
      link: '/'
    },
    fr: {
      label: 'Français',
      lang: 'fr', // optional, will be added  as `lang` attribute on `html` tag
      link: '/fr/', // default /fr/ -- shows on navbar translations menu, can be external
      themeConfig: {
        docFooter: {
          prev: 'Page précédente',
          next: 'Page suivante'
        },
        returnToTopLabel: 'Retour en haut',
        sidebarMenuLabel: 'Menu',
        darkModeSwitchLabel: 'Thème',
        lightModeSwitchTitle: 'Passer en mode clair',
        darkModeSwitchTitle: 'Passer en mode sombre',
        langMenuLabel: 'Changer de langue',
        outline: {
          label: 'Sur cette page'
        },
        nav: [
         // { text: 'Portfolio', link: '/fr/Portfolio/About', activeMatch: '/fr/Portfolio/' },
          { text: 'Outils spécialisés', link: '/fr/Notes/Tools/About', activeMatch: '/fr/Notes/Tools'},
          { text: 'Apprendre en public', link: '/fr/Notes/Learning/About', activeMatch: '/fr/Notes/Learning'},
          { text: 'Faire en public', link: '/fr/Notes/Doing/About', activeMatch: '/fr/Notes/Doing'},
        //  { text: 'Maintenant', link: '/fr/Now.md', activeMatch: '/fr/Now'}    
        ]
      }
    }
  } ,
  

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
     // { text: 'Portfolio', link: '/Portfolio/About.md', activeMatch: '/Portfolio/' },
      { text: 'Tools and practices', link: '/Notes/Tools/About', activeMatch: '/Notes/Tools'},    
      { text: 'Learning in public', link: '/Notes/Learning/About', activeMatch: '/Notes/Learning'},    
      { text: 'Doing in public', link: '/Notes/Doing/About', activeMatch: '/Notes/Doing/'},    
     // { text: 'Now', link: '/Now.md', activeMatch: '/Now'},    
    ],
    logo: '/crinière.png',
    i18nRouting: true,
    lastUpdated: false,
    externalLinkIcon: true,
    outline: {
      level: 'deep'
    },
    search: {
      provider: 'local',
      options: {
        locales: {
          fr: {
            translations: {
              button: {
                buttonText: 'Recherche',
                buttonAriaLabel: 'Recherche',
              },
              modal: {
                displayDetails: 'Afficher les détails',
                resetButtonTitle: 'Réinitialiser',
                backButtonTitle: 'Retour',
                noResultsText: 'Pas de résultat pour',
                footer: {
                  selectText: 'pour sélectionner',
                  selectKeyAriaLabel: 'sélection',
                  navigateText: 'pour naviguer',
                  navigateUpKeyAriaLabel: 'haut',
                  navigateDownKeyAriaLabel: 'bas',
                  closeText: 'Fermer',
                  closeKeyAriaLabel: 'esc'
                }
              }
            }
          }
        }
      }
    },

    sidebar: {
      '/Notes/Learning/': [
        { text: 'About', link: '/Notes/Learning/About' },
      { 
        text: 'Narrative design',
        items: [
          { text: 'Storylets', link: '/Notes/Learning/Storylets' },
          { text: 'Puzzle design', link: '/Notes/Learning/Puzzle design' },
          { text: 'Puzzle types', link: '/Notes/Learning/Puzzle types' },
          { text: 'Tools', link: '/Notes/Learning/Tools' },
          { text: 'Choices', link: '/Notes/Learning/Choices' },
          { text: 'Dialogue', link: '/Notes/Learning/Dialogue' },
          { text: 'NPCs', link: '/Notes/Learning/NPCs' },
          { text: 'Protagonists', link: '/Notes/Learning/Protagonists' },
          { text: 'Implicit and explicit content', link: '/Notes/Learning/Implicit and explicit content' },
          { text: 'Branching narratives', link: '/Notes/Learning/Branching narratives' },
          { text: 'Story shapes', link: '/Notes/Learning/Story shapes' },
          { text: 'Bibliography', link: '/Notes/Learning/bibliography' },

        ]
      },
      { 
        text: 'Games',
        items: [
          { text: 'Celeste', link: '/Notes/Learning/Celeste' },
          { text: 'Balatro', link: '/Notes/Learning/Balatro' },


        ]
      },
    ],

    
      '/Notes/Tools': [
        { text: 'About', link: '/Notes/Tools/About' },
      
    ],

    '/Notes/Doing/': [
        { text: 'About', link: '/Notes/Doing/About' },
      
    ],



    '/Notes/Perso/': [
        { text: 'About', link: '/Notes/Perso/About' },
      
    ],


      '/fr/Notes/Learning/': [
        { text: 'À propos', link: '/fr/Notes/Learning/About' },
      { 
        text: 'Narrative Design',
        items: [
          { text: 'Narramiettes', link: '/fr/Notes/Learning/Storylets' },
          { text: 'Puzzle design', link: '/fr/Notes/Learning/Puzzle design' },
          { text: 'Types de puzzles', link: '/fr/Notes/Learning/Puzzle types' },
          { text: 'Outils', link: '/fr/Notes/Learning/Tools' },
          { text: 'Choix', link: '/fr/Notes/Learning/choices' },
          { text: 'Dialogue', link: '/fr/Notes/Learning/Dialogue' },
          { text: 'PNJs', link: '/fr/Notes/Learning/NPCs' },
          { text: 'Protagonistes', link: '/fr/Notes/Learning/protagonists' },
          { text: 'Contenu implicite et explicite', link: '/fr/Notes/Learning/Implicit and explicit content' },
          { text: 'Narrations à embranchements', link: '/fr/Notes/Learning/Branching narratives' },
          { text: 'Anatomie d\'une histoire', link: '/fr/Notes/Learning/Story shapes' },
          { text: 'Bibliographie', link: '/fr/Notes/Learning/bibliography' },

        ]
      },
      { 
        text: 'Jeux',
        items: [
          { text: 'Celeste', link: '/fr/Notes/Learning/Celeste' },
          { text: 'Balatro', link: '/fr/Notes/Learning/Balatro' },


        ]
      },
    ],



    '/fr/Notes/Tools/': [
        { text: 'À propos', link: '/fr/Notes/Tools/About' },


    ],


    '/fr/Notes/Doing/': [
        { text: 'À propos', link: '/fr/Notes/Doing/About' },


    ],


    '/fr/Notes/Perso/': [
        { text: 'À propos', link: '/fr/Notes/Perso/About' },


    ],

  },
  
    
    socialLinks: [
      { icon: 'twitch', link: 'https://www.twitch.tv/nophinou' },
      { icon: 'mastodon', link: 'https://mastodon.gamedev.place/@Noph' },
      { icon: { svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 176"> <path d="m9.1 1.9c-1.9 1-4.5 3.4-5.8 5.3-1.3 1.8-2.3 4.2-2.1 5.2 0.2 1.3 21.2 15.6 63 43.2 34.6 22.8 63.2 41.4 63.8 41.4 0.6 0 29.2-18.6 63.8-41.4 41.8-27.6 62.8-41.9 63-43.2 0.2-1-0.7-3.4-2-5.3-1.3-1.9-3.9-4.2-5.8-5.3-3.4-1.7-8.4-1.8-119-1.8-111.7 0-115.6 0.1-118.9 1.9zm-9.1 86.6v55.5c66.6-42.2 85.6-54.8 85.2-55.2-0.4-0.4-19.5-13.1-42.4-28.2-23-15.2-42-27.6-42.3-27.6-0.3 0-0.5 25-0.5 55.5zm212.8-27.7c-22.9 15.3-41.9 27.9-42.2 28.2-0.3 0.3 18.8 12.8 42.4 27.8l43 27.2c0-86-0.3-111-0.8-110.9-0.4 0-19.5 12.5-42.4 27.7zm-161.8 69.7c-32.1 20.3-49.6 32-49.8 33.2-0.2 1 0.7 3.3 2 5.2 1.3 1.9 3.9 4.2 5.8 5.3 3.4 1.7 8.4 1.8 119 1.8 110.6 0 115.6-0.1 119-1.8 1.9-1.1 4.5-3.4 5.8-5.3 1.2-1.9 2.2-4.2 2.2-5.1 0-1.3-15.4-11.5-50.1-33.3l-50.2-31.5c-20.1 13.6-24.6 16-26.7 16-2.1 0-6.7-2.4-15-8-6.6-4.4-12.1-8-12.2-7.9-0.2 0-22.6 14.1-49.8 31.4z"></svg>'}, link: 'mailto:contact@nophinou.com'},
    ]

}})