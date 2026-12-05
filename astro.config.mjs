import { existsSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import { mkdocsHeadingIds } from './src/markdown/heading-ids.mjs';
import { mermaidBlocks } from './src/markdown/mermaid.mjs';

const productRepository = process.env.DOCS_REPOSITORY ?? 'CiroFeliu/ShogunAi';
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
      sidebar: docsSidebar,
      components: {
        MarkdownContent: './src/components/MarkdownContent.astro',
      },
      plugins: [starlightLinksValidator({ exclude: ['/', '/es/'] })],
    }),
  ],
});
