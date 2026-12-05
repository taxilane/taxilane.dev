import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const productRepository = process.env.DOCS_REPOSITORY ?? 'CiroFeliu/ShogunAi';

export default defineConfig({
  site: 'https://taxilane.dev',
  integrations: [
    starlight({
      title: 'Taxilane',
      disable404Route: true,
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        es: { label: 'Español', lang: 'es' },
      },
      social: [
        { icon: 'github', label: 'GitHub', href: `https://github.com/${productRepository}` },
      ],
    }),
  ],
});
