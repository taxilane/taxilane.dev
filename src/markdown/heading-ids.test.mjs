import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { markdownToHtml } from 'satteri';
import { mkdocsHeadingIds, mkdocsSlugify, uniqueId } from './heading-ids.mjs';

async function render(markdown, frontmatter = {}) {
  const data = { astro: { frontmatter, headings: [], localImagePaths: new Set(), remoteImagePaths: new Set() } };
  const { html } = await markdownToHtml(markdown, { hastPlugins: [mkdocsHeadingIds], data });
  return html;
}

describe('mkdocsSlugify', () => {
  it('strips accents like Python-Markdown', () => {
    assert.equal(mkdocsSlugify('Dispositivos físicos'), 'dispositivos-fisicos');
    assert.equal(mkdocsSlugify('Detección de stacks'), 'deteccion-de-stacks');
  });

  it('drops punctuation and collapses spaces and hyphens', () => {
    assert.equal(mkdocsSlugify('Configuración del repositorio (.shogunai.json)'), 'configuracion-del-repositorio-shogunaijson');
    assert.equal(mkdocsSlugify("Google's Android CLI"), 'googles-android-cli');
    assert.equal(mkdocsSlugify('Versioned machine files (VersionedJsonFile)'), 'versioned-machine-files-versionedjsonfile');
    assert.equal(mkdocsSlugify('Iteration 1 — Domain'), 'iteration-1-domain');
  });
});

describe('uniqueId', () => {
  it('numbers repeated ids like MkDocs', () => {
    const used = new Set();

    assert.deepEqual(['base', 'base', 'base', ''].map((id) => uniqueId(id, used)), ['base', 'base_1', 'base_2', '_1']);
  });
});

describe('mkdocsHeadingIds', () => {
  it('gives headings MkDocs anchors', async () => {
    assert.equal(await render('## Dispositivos físicos\n'), '<h2 id="dispositivos-fisicos">Dispositivos físicos</h2>\n');
  });

  it('honours an explicit id and hides it', async () => {
    assert.equal(
      await render('## Título de la release {#titulo-de-la-release}\n'),
      '<h2 id="titulo-de-la-release">Título de la release</h2>\n',
    );
  });

  it('de-duplicates repeated headings within a page', async () => {
    const html = await render('## Build\n\n### Build\n');

    assert.match(html, /<h2 id="build">/);
    assert.match(html, /<h3 id="build_1">/);
  });

  it('reserves the slug of the page title like MkDocs does for the first heading', async () => {
    assert.match(await render('## Providers\n', { title: 'Providers' }), /<h2 id="providers_1">/);
  });

  it('reserves explicit ids before giving out automatic ones', async () => {
    const html = await render('## Release title\n\n## Other {#release-title}\n');

    assert.match(html, /<h2 id="release-title_1">Release title/);
    assert.match(html, /<h2 id="release-title">Other/);
  });

  it('starts counting again on every page', async () => {
    await render('## Build\n');

    assert.match(await render('## Build\n'), /<h2 id="build">/);
  });
});
