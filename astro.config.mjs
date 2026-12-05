import { existsSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import { productRepositoryUrl } from './src/data/repository.ts';
import { mkdocsHeadingIds } from './src/markdown/heading-ids.mjs';
import { mermaidBlocks } from './src/markdown/mermaid.mjs';
import { buildInfoIntegration } from './scripts/build-info.mjs';

const sidebarFile = new URL('./src/generated/sidebar.json', import.meta.url);
const docsSidebar = existsSync(sidebarFile) ? JSON.parse(readFileSync(sidebarFile, 'utf8')) : [];

export default defineConfig({
  site: 'https://taxilane.dev',
  markdown: {
    processor: satteri({ mdastPlugins: [mermaidBlocks()], hastPlugins: [mkdocsHeadingIds] }),
  },
  vite: {
    build: { chunkSizeWarningLimit: 1600 },
  },
  integrations: [
    buildInfoIntegration(),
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
      sidebar: docsSidebar,
      components: {
        MarkdownContent: './src/components/MarkdownContent.astro',
      },
      plugins: [starlightLinksValidator({ exclude: ['/', '/es/'] })],
    }),
  ],
});
