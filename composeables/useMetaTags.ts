export const useMetaTags = () => {
    const siteUrl = 'https://shahabgohar.dev'
    const faviconVersion = '0.0.4'

    const route = useRoute()

    const defaultTitle = 'AI Engineer: CRM Automation, Call Tracking & AI Agents | Shahab Gohar'
    const defaultDescription =
      'I build the software your operations run on: CRM automation, call tracking, AI call analytics and AI agents. A working demo on your own data by day 14.'
    const defaultKeywords =
      'AI solution engineer, solution engineer, business automation, workflow automation, ' +
      'custom software development, AI automation, AI workflows, AI integration, ' +
      'app developer for startups, software for creators, automation consultant, ' +
      'full-stack developer, Vue.js developer, Nuxt developer, Laravel developer, Python developer, ' +
      'API development, SaaS development, ' +
      'SuiteCRM developer, SuiteCRM customization, SuiteCRM plugin, SuiteCRM migration, ' +
      'Mautic integration, Salesforce alternative, open-source CRM, CRM automation, ' +
      'Shahab Gohar, software engineer, AI engineer, remote developer for hire'

    const pageTitle = route.meta.title
      ? `${route.meta.title} | Shahab Gohar`
      : defaultTitle

    // Match the URLs Netlify actually serves (trailing slash) so canonical,
    // og:url, and sitemap all agree — mismatches cause GSC "Redirect error".
    const normalizedPath = route.path.endsWith('/') ? route.path : `${route.path}/`
    const canonicalUrl = `${siteUrl}${normalizedPath}`

    useHead({
        title: pageTitle,
        htmlAttrs: {
          lang: 'en'
        },
        meta: [
            // Core SEO
            { name: 'description', content: defaultDescription },
            { name: 'keywords', content: defaultKeywords },
            { name: 'author', content: 'Shahab Gohar' },
            { name: 'creator', content: 'Shahab Gohar' },
            { name: 'publisher', content: 'Shahab Gohar' },

            // Open Graph (Facebook, LinkedIn, WhatsApp, etc.)
            { property: 'og:type', content: 'website' },
            { property: 'og:site_name', content: 'Shahab Gohar' },
            { property: 'og:title', content: pageTitle },
            { property: 'og:description', content: defaultDescription },
            { property: 'og:url', content: canonicalUrl },
            { property: 'og:locale', content: 'en_US' },
            { property: 'og:image', content: `${siteUrl}/img/og-image.png` },
            { property: 'og:image:type', content: 'image/png' },
            { property: 'og:image:width', content: '1200' },
            { property: 'og:image:height', content: '630' },
            { property: 'og:image:alt', content: 'Shahab Gohar, Production AI Engineer' },

            // Twitter Card
            { name: 'twitter:card', content: 'summary_large_image' },
            { name: 'twitter:title', content: pageTitle },
            { name: 'twitter:description', content: defaultDescription },
            { name: 'twitter:image', content: `${siteUrl}/img/og-image.png` },
            { name: 'twitter:image:alt', content: 'Shahab Gohar, Production AI Engineer' },

            // Theme (theme-color itself is set in app.vue so it tracks light/dark)
            { name: 'msapplication-TileColor', content: '#FF4F12' },
        ],
        link: [
            // Canonical
            { rel: 'canonical', href: canonicalUrl },
            // Favicons
            {
                rel: 'apple-touch-icon',
                sizes: '180x180',
                href: `/favicon/apple-touch-icon.png?v=${faviconVersion}`
            },
            {
                rel: 'icon',
                type: 'image/png',
                sizes: '32x32',
                href: `/favicon/favicon-32x32.png?v=${faviconVersion}`
            },
            {
                rel: 'icon',
                type: 'image/png',
                sizes: '16x16',
                href: `/favicon/favicon-16x16.png?v=${faviconVersion}`
            },
            {
                rel: 'manifest',
                href: `/favicon/site.webmanifest?v=${faviconVersion}`
            },
            {
                rel: 'mask-icon',
                color: '#FF4F12',
                href: `/favicon/safari-pinned-tab.svg?v=${faviconVersion}`
            },
            {
                rel: 'shortcut icon',
                href: `/favicon/favicon.ico?v=${faviconVersion}`
            }
        ]
    })
}
