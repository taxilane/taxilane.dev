import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { collectReleases, releaseNotes, renderChangelog, shiftHeadings } from './changelog.mjs';

const REPOSITORY_URL = 'https://github.com/example/project';

describe('collectReleases (ports scripts/mkdocs/changelog_hook.py of the product)', () => {
  it('sorts versions numerically, newest first', () => {
    const notes = { '0.9.5.md': 'a', '0.10.0.md': 'b', '0.9.10.md': 'c' };

    assert.deepEqual(collectReleases(notes).map((release) => release.version), ['0.10.0', '0.9.10', '0.9.5']);
  });

  it('ignores files that are not release notes', () => {
    const notes = { 'README.md': 'x', '0.9.5.txt': 'x', 'v0.9.6.md': 'x', '0.9.md': 'x', '0.9.5.md': 'a' };

    assert.deepEqual(collectReleases(notes).map((release) => release.version), ['0.9.5']);
  });

  it('keeps Spanish notes with their release', () => {
    const [release] = collectReleases({ '0.9.5.md': 'english', '0.9.5.es.md': 'spanish' });

    assert.equal(releaseNotes(release, 'en'), 'english');
    assert.equal(releaseNotes(release, 'es'), 'spanish');
  });

  it('falls back to English notes in Spanish', () => {
    const [release] = collectReleases({ '0.9.6.md': 'english' });

    assert.equal(releaseNotes(release, 'es'), 'english');
  });

  it('does not list a release with only Spanish notes', () => {
    const notes = { '0.9.7.es.md': 'spanish', '0.9.5.md': 'english' };

    assert.deepEqual(collectReleases(notes).map((release) => release.version), ['0.9.5']);
  });
});

describe('shiftHeadings', () => {
  it('moves the shallowest heading to the given level', () => {
    assert.equal(shiftHeadings("## What's new\n\n- item\n\n### Detail\n", 3), "### What's new\n\n- item\n\n#### Detail\n");
  });

  it('shifts top-level headings too', () => {
    assert.equal(shiftHeadings('# Fixes\n- item\n', 3), '### Fixes\n- item\n');
  });

  it('never goes deeper than level six', () => {
    assert.equal(shiftHeadings('# A\n###### B\n', 3), '### A\n###### B\n');
  });

  it('leaves notes without headings unchanged', () => {
    assert.equal(shiftHeadings('- item\n#hashtag\n', 3), '- item\n#hashtag\n');
  });

  it('leaves lines inside code fences unchanged', () => {
    const notes = '## Fixes\n\n```bash\n# a comment\n```\n\n~~~\n## not a heading\n~~~\n';

    assert.equal(shiftHeadings(notes, 3), '### Fixes\n\n```bash\n# a comment\n```\n\n~~~\n## not a heading\n~~~\n');
  });
});

describe('renderChangelog', () => {
  it('lists English releases with their links, newest first', () => {
    const releases = collectReleases({ '0.9.5.md': "## What's new\n\n- old\n", '0.10.0.md': '## Fixes\n\n- new\n' });

    const page = renderChangelog(releases, 'en', REPOSITORY_URL);

    assert.ok(page.startsWith('# Changelog\n'));
    assert.ok(page.includes(`[all releases on GitHub](${REPOSITORY_URL}/releases)`));
    assert.ok(page.includes(`## 0.10.0\n\n[View on GitHub](${REPOSITORY_URL}/releases/tag/v0.10.0)\n\n### Fixes\n\n- new\n`));
    assert.ok(page.includes(`## 0.9.5\n\n[View on GitHub](${REPOSITORY_URL}/releases/tag/v0.9.5)\n\n### What's new\n\n- old\n`));
    assert.ok(page.indexOf('## 0.10.0') < page.indexOf('## 0.9.5'));
  });

  it('uses Spanish texts and notes in Spanish', () => {
    const releases = collectReleases({ '0.9.5.md': "## What's new\n", '0.9.5.es.md': '## Novedades\n' });

    const page = renderChangelog(releases, 'es', REPOSITORY_URL);

    assert.ok(page.startsWith('# Historial de cambios\n'));
    assert.ok(page.includes(`[todas las versiones en GitHub](${REPOSITORY_URL}/releases)`));
    assert.ok(page.includes(`[Ver en GitHub](${REPOSITORY_URL}/releases/tag/v0.9.5)\n\n### Novedades\n`));
    assert.ok(!page.includes("What's new"));
  });

  it('ignores a trailing slash in the repository URL', () => {
    const page = renderChangelog(collectReleases({ '0.9.5.md': '- item' }), 'en', `${REPOSITORY_URL}/`);

    assert.ok(page.includes(`(${REPOSITORY_URL}/releases/tag/v0.9.5)`));
  });

  it('says so when there are no releases', () => {
    const english = renderChangelog([], 'en', REPOSITORY_URL);
    const spanish = renderChangelog([], 'es', REPOSITORY_URL);

    assert.ok(english.includes('No release has notes yet.'));
    assert.ok(!english.includes('## '));
    assert.ok(spanish.includes('Ninguna versión tiene notas todavía.'));
  });

  it('uses English texts for an unknown locale', () => {
    assert.ok(renderChangelog([], 'fr', REPOSITORY_URL).startsWith('# Changelog\n'));
  });
});
