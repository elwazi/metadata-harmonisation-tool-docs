import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { stops, more } from './src/roadmap.mjs';

// GitHub Pages serves a project site from /<repository-name>/. The publish
// workflow sets DOCS_BASE and DOCS_SITE; on your own computer it is just "/".
const base = process.env.DOCS_BASE ?? '/';
const site = process.env.DOCS_SITE ?? 'http://localhost:4321';

export default defineConfig({
  site,
  base,
  server: { host: '127.0.0.1' },
  integrations: [
    starlight({
      title: 'Metadata Harmonisation Tool',
      description: 'A step-by-step guide to the eLwazi Metadata Harmonisation Tool.',
      logo: { src: './src/assets/elwazi-icon.png', alt: '' },
      favicon: '/favicon.png',
      customCss: [
        '@fontsource-variable/inter',
        '@fontsource/jetbrains-mono/400.css',
        '@fontsource/jetbrains-mono/500.css',
        './src/styles/roadmap.css',
      ],
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 2 },
      sidebar: [
        { label: 'The guide, in order', items: stops.map((s) => ({ label: s.title, slug: s.slug })) },
        { label: 'Look things up', items: more.map((m) => ({ label: m.title, slug: m.slug })) },
      ],
      components: {
        Banner: './src/components/Banner.astro',
        Sidebar: './src/components/Sidebar.astro',
        SocialIcons: './src/components/HeaderLinks.astro',
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/Empty.astro',
        PageTitle: './src/components/PageTitle.astro',
      },
    }),
  ],
});
