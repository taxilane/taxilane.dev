import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { productRepositoryUrl } from './src/data/repository.ts';

export default defineConfig({
  site: 'https://taxilane.dev',
  integrations: [
    starlight({
      title: 'Taxilane',
      logo: {
        light: './src/assets/taxilane-mark-light.svg',
        dark: './src/assets/taxilane-mark-dark.svg',
      },
      customCss: ['./src/styles/theme.css'],
      disable404Route: true,
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        es: { label: 'Español', lang: 'es' },
      },
      social: [
        { icon: 'github', label: 'GitHub', href: productRepositoryUrl },
      ],
    }),
  ],
});
