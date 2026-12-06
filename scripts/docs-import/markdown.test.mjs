import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { parse } from 'yaml';
import { convertAdmonitions, editUrl, extractTitle, pageTitle, rewriteLinks, transformPage } from './markdown.mjs';
import { describePage } from './pages.mjs';

const source = { repository: 'example/project', ref: 'main' };

function pageFor(sourcePath) {
  return { ...describePage(sourcePath), ...source };
}

describe('extractTitle', () => {
  it('takes the first level-one heading as the title and removes it', () => {
    const { title, body } = extractTitle('# Installation\n\nFirst paragraph.\n');

    assert.equal(title, 'Installation');
    assert.equal(body, 'First paragraph.\n');
  });

  it('ignores headings inside code fences', () => {
    const { title, body } = extractTitle('```bash\n# a comment\n```\n\n# Real title\n\nText\n');

    assert.equal(title, 'Real title');
    assert.equal(body, '```bash\n# a comment\n```\n\nText\n');
  });

  it('strips code marks and explicit ids from the title', () => {
    assert.equal(extractTitle('# The `shogun` CLI {#cli}\n').title, 'The shogun CLI');
  });

  it('leaves a page without a level-one heading untouched', () => {
    assert.deepEqual(extractTitle('## Only a section\n'), { title: undefined, body: '## Only a section\n' });
  });
});

describe('convertAdmonitions', () => {
  it('turns a note with a custom title into a titled callout', () => {
    const markdown = [
      '!!! note "Superseded"',
      '    The first entry below no longer describes the code. See [Architecture › Overview](../architecture/overview.md).',
      '',
      '**Next paragraph.**',
    ].join('\n');

    assert.equal(
      convertAdmonitions(markdown),
      [
        ':::note[Superseded]',
        'The first entry below no longer describes the code. See [Architecture › Overview](../architecture/overview.md).',
        ':::',
        '',
        '**Next paragraph.**',
      ].join('\n'),
    );
  });

  it('keeps inline code in the title and maps info to note', () => {
    assert.equal(
      convertAdmonitions('!!! info "Why a `core` module now"\n    Body.\n'),
      ':::note[Why a `core` module now]\nBody.\n:::\n',
    );
  });

  it('uses the default title when none is given', () => {
    assert.equal(convertAdmonitions('!!! note\n    Body.'), ':::note\nBody.\n:::');
  });

  it('maps each admonition type to its callout kind', () => {
    const kinds = ['tip', 'success', 'warning', 'danger', 'failure', 'bug', 'question', 'unknown'].map(
      (type) => convertAdmonitions(`!!! ${type}\n    Body.`).split('\n')[0],
    );

    assert.deepEqual(kinds, [':::tip', ':::tip', ':::caution', ':::danger', ':::danger', ':::danger', ':::note', ':::note']);
  });

  it('ignores extra classes after the type', () => {
    assert.equal(convertAdmonitions('!!! tip inline end "Hint"\n    Body.'), ':::tip[Hint]\nBody.\n:::');
  });

  it('converts collapsible admonitions as plain callouts', () => {
    assert.equal(convertAdmonitions('??? warning "Careful"\n    Body.'), ':::caution[Careful]\nBody.\n:::');
  });

  it('keeps blank lines and code blocks inside the body', () => {
    const markdown = '!!! tip\n    First.\n\n    ```bash\n    shogun new task-123\n    ```\n\nAfter.';

    assert.equal(convertAdmonitions(markdown), ':::tip\nFirst.\n\n```bash\nshogun new task-123\n```\n:::\n\nAfter.');
  });

  it('nests admonitions with a longer outer marker', () => {
    const markdown = '!!! note "Outer"\n    Text.\n\n    !!! warning\n        Inner.';

    assert.equal(convertAdmonitions(markdown), '::::note[Outer]\nText.\n\n:::caution\nInner.\n:::\n::::');
  });

  it('keeps the indentation of an admonition inside a list item', () => {
    assert.equal(convertAdmonitions('- Item\n\n    !!! note\n        Body.'), '- Item\n\n    :::note\n    Body.\n    :::');
  });

  it('leaves admonition syntax inside code fences alone', () => {
    const markdown = '```markdown\n!!! note "Title"\n    Body.\n```';

    assert.equal(convertAdmonitions(markdown), markdown);
  });
});

describe('rewriteLinks', () => {
  it('points a Spanish link with a fragment to the Spanish page', () => {
    const markdown = 'Ver [tests de KMP](guide/providers.md#tests-de-kmp).';

    assert.equal(rewriteLinks(markdown, pageFor('agents.es.md')), 'Ver [tests de KMP](/es/docs/guide/providers/#tests-de-kmp).');
  });

  it('resolves parent-relative links from nested pages', () => {
    assert.equal(rewriteLinks('[Orca](../agents.md#orca)', pageFor('guide/cli.md')), '[Orca](/docs/agents/#orca)');
  });

  it('maps index pages to their folder URL', () => {
    assert.equal(rewriteLinks('[decisions](../decisions/index.md)', pageFor('architecture/overview.md')), '[decisions](/docs/decisions/)');
    assert.equal(rewriteLinks('[home](index.md)', pageFor('roadmap.es.md')), '[home](/es/docs/)');
  });

  it('treats a link to a Spanish file as a link to its page', () => {
    assert.equal(rewriteLinks('[CLI](cli.es.md#orca)', pageFor('guide/installation.es.md')), '[CLI](/es/docs/guide/cli/#orca)');
  });

  it('points files outside docs to the product repository at the configured ref', () => {
    assert.equal(
      rewriteLinks('See [AGENTS.md](../../AGENTS.md#git).', pageFor('process/branching.md')),
      'See [AGENTS.md](https://github.com/example/project/blob/main/AGENTS.md#git).',
    );
  });

  it('rewrites image paths to the copied assets relative to the generated page', () => {
    assert.equal(
      rewriteLinks('![Control tower](../assets/control-tower.png)', pageFor('guide/desktop-app.es.md')),
      '![Control tower](../../../../../assets/docs/assets/control-tower.png)',
    );
    assert.equal(
      rewriteLinks('![Control tower](assets/control-tower.png "Screenshot")', pageFor('index.md')),
      '![Control tower](../../../assets/docs/assets/control-tower.png "Screenshot")',
    );
  });

  it('publishes images stored anywhere in docs', () => {
    assert.equal(rewriteLinks('![Flow](img/flow.png)', pageFor('guide/cli.md')), '![Flow](../../../../assets/docs/guide/img/flow.png)');
  });

  it('points images outside docs to their raw file on GitHub', () => {
    assert.equal(
      rewriteLinks('![Logo](../../art/logo.png)', pageFor('guide/cli.md')),
      '![Logo](https://raw.githubusercontent.com/example/project/main/art/logo.png)',
    );
  });

  it('points plain links to non-page files to GitHub', () => {
    assert.equal(
      rewriteLinks('[Download the screenshot](assets/control-tower.png)', pageFor('index.md')),
      '[Download the screenshot](https://github.com/example/project/blob/main/docs/assets/control-tower.png)',
    );
  });

  it('tells an image inside a link from the link around it', () => {
    assert.equal(
      rewriteLinks('[![Shot](assets/shot.png)](guide/cli.md)', pageFor('index.md')),
      '[![Shot](../../../assets/docs/assets/shot.png)](/docs/guide/cli/)',
    );
  });

  it('survives malformed escapes and encodes page URLs', () => {
    assert.equal(rewriteLinks('[x](100%-coverage.md)', pageFor('index.md')), '[x](/docs/100%25-coverage/)');
    assert.equal(rewriteLinks('[x](my%20page.md)', pageFor('index.md')), '[x](/docs/my%20page/)');
  });

  it('leaves footnote definitions alone', () => {
    assert.equal(rewriteLinks('[^1]: See the guide.', pageFor('index.md')), '[^1]: See the guide.');
  });

  it('does not close a fence on a line with an info string', () => {
    const markdown = '````markdown\n```bash\n[x](y.md)\n```\n````\n[z](roadmap.md)';

    assert.equal(rewriteLinks(markdown, pageFor('index.md')), '````markdown\n```bash\n[x](y.md)\n```\n````\n[z](/docs/roadmap/)');
  });

  it('leaves in-page fragments, absolute paths and external URLs untouched', () => {
    const markdown = '[a](#base) [b](/docs/) [c](https://example.com/x.md) [d](mailto:someone@example.com)';

    assert.equal(rewriteLinks(markdown, pageFor('guide/cli.md')), markdown);
  });

  it('rewrites a link whose text starts on the previous line', () => {
    assert.equal(rewriteLinks('the [Changelog\n](../changelog.md), newest first', pageFor('process/release.md')), 'the [Changelog\n](/docs/changelog/), newest first');
  });

  it('rewrites reference definitions', () => {
    assert.equal(rewriteLinks('[cli]: guide/cli.md#new', pageFor('index.md')), '[cli]: /docs/guide/cli/#new');
  });

  it('leaves links inside code spans and code fences alone', () => {
    const markdown = 'Use `[x](y.md)` or [z](roadmap.md).\n\n```markdown\n[x](y.md)\n```';

    assert.equal(rewriteLinks(markdown, pageFor('index.md')), 'Use `[x](y.md)` or [z](/docs/roadmap/).\n\n```markdown\n[x](y.md)\n```');
  });
});

describe('transformPage', () => {
  it('writes the title and the edit link of the Spanish source to the front matter', () => {
    const page = pageFor('agents.es.md');
    const output = transformPage('# Uso con agentes\n\nTexto.\n', page);
    const [, frontMatter, body] = output.split('---\n');

    assert.deepEqual(parse(frontMatter), {
      title: 'Uso con agentes',
      description: 'Texto.',
      editUrl: 'https://github.com/example/project/edit/main/docs/agents.es.md',
    });
    assert.equal(body, '\nTexto.\n');
  });

  it('quotes titles that would otherwise be invalid YAML', () => {
    const output = transformPage('# Notes: "quoted" #1\n', pageFor('guide/notes.md'));

    assert.equal(parse(output.split('---\n')[1]).title, 'Notes: "quoted" #1');
  });

  it('disables the edit link of generated pages', () => {
    const output = transformPage('# Changelog\n', { ...pageFor('changelog.md'), generated: true });

    assert.equal(parse(output.split('---\n')[1]).editUrl, false);
  });

  it('titles the documentation home in each language instead of using its heading', () => {
    const english = transformPage('# Taxilane\n\nIntro.\n', pageFor('index.md'));
    const spanish = transformPage('# Taxilane\n\nIntro.\n', pageFor('index.es.md'));

    assert.equal(parse(english.split('---\n')[1]).title, 'Documentation');
    assert.equal(parse(spanish.split('---\n')[1]).title, 'Documentación');
    assert.equal(english.split('---\n')[2], '\nIntro.\n');
  });

  it('titles the documentation home in English for a locale without its own title', () => {
    assert.equal(pageTitle('# Taxilane\n', { ...pageFor('index.md'), locale: 'fr' }), 'Documentation');
  });

  it('gives no title from the page itself when there is no heading', () => {
    assert.equal(pageTitle('Text.\n', pageFor('guide/cli.es.md')), undefined);
  });

  it('keeps the heading as the title of an index page below the root', () => {
    assert.equal(parse(transformPage('# Decisions\n', pageFor('decisions/index.md')).split('---\n')[1]).title, 'Decisions');
  });

  it('describes the page from its opening prose without Markdown', () => {
    const output = transformPage('# Guide\n\nSee the [`taxilane` command](cli.md) **first**.\n', pageFor('guide/intro.md'));

    assert.equal(parse(output.split('---\n')[1]).description, 'See the taxilane command first.');
  });

  it('omits the description of a page without prose', () => {
    const output = transformPage('# Table\n\n| a | b |\n', pageFor('guide/table.md'));

    assert.equal('description' in parse(output.split('---\n')[1]), false);
  });

  it('falls back to the file name when there is no title', () => {
    assert.equal(parse(transformPage('Text.\n', pageFor('guide/cli.md')).split('---\n')[1]).title, 'cli');
  });
});

describe('editUrl', () => {
  it('targets the source file of the page in the product repository', () => {
    assert.equal(editUrl(pageFor('guide/cli.md')), 'https://github.com/example/project/edit/main/docs/guide/cli.md');
  });
});
