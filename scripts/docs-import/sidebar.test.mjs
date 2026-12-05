import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { buildSidebar, parseMkdocsConfig } from './sidebar.mjs';

const MKDOCS_YML = `
site_name: Example
markdown_extensions:
  - pymdownx.superfences:
      custom_fences:
        - name: mermaid
          class: mermaid
          format: !!python/name:pymdownx.superfences.fence_code_format
plugins:
  - search
  - i18n:
      docs_structure: suffix
      languages:
        - locale: en
          default: true
        - locale: es
          nav_translations:
            Home: Inicio
            User guide: Guía de uso
            Installation: Instalación
            Changelog: Historial de cambios
nav:
  - Home: index.md
  - User guide:
      - Installation: guide/installation.md
      - Missing: guide/missing.md
  - Empty group:
      - Gone: gone.md
  - Providers: guide/providers.md
  - roadmap.md
  - Releases: https://github.com/example/project/releases
  - Changelog: changelog.md
`;

const availablePages = new Set(['index.md', 'guide/installation.md', 'guide/providers.md', 'roadmap.md', 'changelog.md']);

describe('parseMkdocsConfig', () => {
  it('tolerates Python-specific YAML tags', () => {
    const config = parseMkdocsConfig(MKDOCS_YML);

    assert.equal(config.site_name, 'Example');
    assert.equal(config.nav.length, 7);
  });

  it('returns an empty configuration for an empty file', () => {
    assert.deepEqual(parseMkdocsConfig(''), {});
  });
});

describe('buildSidebar', () => {
  const sidebar = buildSidebar(parseMkdocsConfig(MKDOCS_YML), {
    availablePages,
    titles: { 'roadmap.md': { en: 'Roadmap', es: 'Hoja de ruta' } },
  });

  it('follows the navigation order with Spanish translations', () => {
    assert.deepEqual(sidebar[0], { label: 'Home', translations: { es: 'Inicio' }, link: '/docs/' });
    assert.deepEqual(sidebar[1], {
      label: 'User guide',
      translations: { es: 'Guía de uso' },
      items: [{ label: 'Installation', translations: { es: 'Instalación' }, link: '/docs/guide/installation/' }],
    });
  });

  it('keeps a label without translation as it is', () => {
    assert.deepEqual(sidebar[2], { label: 'Providers', link: '/docs/guide/providers/' });
  });

  it('drops pages that do not exist and groups left empty', () => {
    const labels = JSON.stringify(sidebar);

    assert.ok(!labels.includes('Missing'));
    assert.ok(!labels.includes('Empty group'));
  });

  it('labels untitled entries with the page titles of each language', () => {
    assert.deepEqual(sidebar[3], { label: 'Roadmap', translations: { es: 'Hoja de ruta' }, link: '/docs/roadmap/' });
  });

  it('keeps external links', () => {
    assert.deepEqual(sidebar[4], { label: 'Releases', link: 'https://github.com/example/project/releases' });
  });

  it('links the generated changelog', () => {
    assert.deepEqual(sidebar[5], { label: 'Changelog', translations: { es: 'Historial de cambios' }, link: '/docs/changelog/' });
  });

  it('returns no items without a navigation', () => {
    assert.deepEqual(buildSidebar({}, { availablePages }), []);
  });
});
