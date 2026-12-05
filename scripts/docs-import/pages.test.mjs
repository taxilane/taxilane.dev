import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { describePage, isMarkdown, pageUrl } from './pages.mjs';

describe('describePage', () => {
  it('maps an English page under docs', () => {
    assert.deepEqual(describePage('guide/installation.md'), {
      sourcePath: 'guide/installation.md',
      englishPath: 'guide/installation.md',
      locale: 'en',
      outputPath: 'docs/guide/installation.md',
    });
  });

  it('maps a Spanish page under es/docs with its English file name', () => {
    assert.deepEqual(describePage('guide/installation.es.md'), {
      sourcePath: 'guide/installation.es.md',
      englishPath: 'guide/installation.md',
      locale: 'es',
      outputPath: 'es/docs/guide/installation.md',
    });
  });

  it('keeps index pages as index files', () => {
    assert.equal(describePage('index.md').outputPath, 'docs/index.md');
    assert.equal(describePage('decisions/index.es.md').outputPath, 'es/docs/decisions/index.md');
  });
});

describe('pageUrl', () => {
  it('builds the URL of a page in each locale', () => {
    assert.equal(pageUrl('guide/installation.md', 'en'), '/docs/guide/installation/');
    assert.equal(pageUrl('guide/installation.md', 'es'), '/es/docs/guide/installation/');
  });

  it('maps index pages to their folder', () => {
    assert.equal(pageUrl('index.md', 'en'), '/docs/');
    assert.equal(pageUrl('decisions/index.md', 'es'), '/es/docs/decisions/');
  });
});

describe('isMarkdown', () => {
  it('only accepts Markdown files', () => {
    assert.deepEqual(['a.md', 'a.es.md', 'assets/b.png', 'c.yml'].map(isMarkdown), [true, true, false, false]);
  });
});
