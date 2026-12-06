import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { DESCRIPTION_LIMIT, describeBody, plainText, shorten } from './description.mjs';

const longSentence = (words) => Array.from({ length: words }, (_, index) => `word${index}`).join(' ');

describe('describeBody', () => {
  it('uses a short opening paragraph as it is, without Markdown', () => {
    assert.equal(
      describeBody('Which branch work starts from and where its [pull request](x.md) goes.\n\n| Branch | Role |\n'),
      'Which branch work starts from and where its pull request goes.',
    );
  });

  it('skips code, lists, tables, quotes, admonitions and headings before the first paragraph', () => {
    const markdown = [
      '```bash',
      'taxilane new task',
      '',
      'still code',
      '```',
      '',
      '- a list item',
      '',
      '| a | b |',
      '',
      '> quoted',
      '',
      '!!! note "Title"',
      '    Admonition body.',
      '',
      '## Section',
      '',
      '![Screenshot](assets/shot.png)',
      '',
      '<div>html</div>',
      '',
      'The real paragraph.',
    ].join('\n');

    assert.equal(describeBody(markdown), 'The real paragraph.');
  });

  it('joins a very short first paragraph with the next one', () => {
    const markdown = [
      'ShogunAi is now Taxilane.',
      '',
      'Run several AI coding agents in parallel on the same machine without them stepping on each other. Taxilane is a `taxilane` command and a desktop control tower that take care of:',
      '',
      '- Creating worktrees.',
    ].join('\n');

    assert.equal(
      describeBody(markdown),
      'ShogunAi is now Taxilane. Run several AI coding agents in parallel on the same machine without them stepping on each other.',
    );
  });

  it('stops joining at the first block that is not a paragraph', () => {
    assert.equal(describeBody('Short intro.\n\n- item\n\nLater paragraph.\n'), 'Short intro.');
  });

  it('joins the lines of a wrapped paragraph', () => {
    assert.equal(describeBody('First line\nsecond line.\n'), 'First line second line.');
  });

  it('ignores HTML comments, also before the first paragraph', () => {
    assert.equal(describeBody('<!-- hidden -->\nText <!-- TODO: more --> here.\n'), 'Text here.');
  });

  it('keeps a paragraph that starts with inline HTML or an image', () => {
    assert.equal(describeBody('![badge](b.svg) Taxilane does X.\n'), 'Taxilane does X.');
    assert.equal(describeBody('<kbd>Cmd</kbd> opens it.\n'), 'Cmd opens it.');
  });

  it('skips indented continuations of a list', () => {
    assert.equal(describeBody('- item\n\n  Continuation of the item.\n\nReal paragraph.\n'), 'Real paragraph.');
  });

  it('skips setext headings and definition lists', () => {
    assert.equal(describeBody('Overview\n========\n\nTerm\n:   Definition.\n'), undefined);
    assert.equal(describeBody('Overview\n--------\n\n:   Definition.\n\nReal text.\n'), 'Real text.');
  });

  it('gives no description to a page without prose', () => {
    assert.equal(describeBody('## Section\n\n| a | b |\n\n```\ncode\n```\n'), undefined);
    assert.equal(describeBody(''), undefined);
  });
});

describe('plainText', () => {
  it('keeps link text and code content and drops emphasis, images, footnotes and HTML', () => {
    assert.equal(
      plainText('The [`taxilane` command](guide/cli.md) is **fast**, _simple_ and *small*[^1] ![logo](a.png) <br> [ref][r].'),
      'The taxilane command is fast, simple and small ref.',
    );
  });

  it('keeps the URL of an autolink', () => {
    assert.equal(plainText('See <https://example.com> for more.'), 'See https://example.com for more.');
  });

  it('handles parentheses inside link destinations', () => {
    assert.equal(plainText('Use the [docs](https://x.com/a_(b) "Title") now.'), 'Use the docs now.');
  });

  it('decodes HTML entities', () => {
    assert.equal(plainText('Tom &amp; Jerry&nbsp;&mdash; &#8220;fine&#x201D;.'), 'Tom & Jerry — “fine”.');
  });

  it('leaves Markdown characters inside code untouched', () => {
    assert.equal(plainText('Run `taxilane new <id> --from *main*`.'), 'Run taxilane new <id> --from *main*.');
  });

  it('keeps underscores inside words and unescapes characters', () => {
    assert.equal(plainText('Set snake_case_name to 1\\*2.'), 'Set snake_case_name to 1*2.');
  });
});

describe('shorten', () => {
  it('keeps a text within the limit whole', () => {
    const text = 'a'.repeat(DESCRIPTION_LIMIT);

    assert.equal(shorten(text), text);
  });

  it('cuts at the last sentence end within the limit', () => {
    const first = `This first sentence is long enough to be a description on its own here.`;
    const text = `${first} Then ${longSentence(40)}.`;

    assert.equal(shorten(text), first);
  });

  it('cuts at a word boundary with an ellipsis when the only sentence end is too early', () => {
    const text = `Too short. ${longSentence(40)}`;
    const result = shorten(text);

    assert.ok(result.length <= DESCRIPTION_LIMIT);
    assert.ok(result.endsWith('…'));
    assert.ok(text.startsWith(result.slice(0, -1)));
    assert.match(result, /word\d+…$/);
  });

  it('does not treat abbreviations or lowercase continuations as sentence ends', () => {
    const text = `Local files (e.g. Android's properties, p. ej. otros) and more words keep going, so the sentence goes on ${longSentence(20)}`;

    assert.ok(shorten(text).endsWith('…'));
  });

  it('does not leave an unclosed parenthesis before the ellipsis', () => {
    const text = `The app starts external processes ${'x'.repeat(100)} (git, ps, lsof, herdr, orca, xcrun and more tools here)`;
    const result = shorten(text);

    assert.ok(result.length <= DESCRIPTION_LIMIT);
    assert.ok(!result.includes('('));
    assert.ok(result.endsWith(`${'x'.repeat(100)}…`));
  });

  it('drops trailing punctuation before the ellipsis', () => {
    const text = `${'a'.repeat(150)}, ${'b'.repeat(20)}`;

    assert.equal(shorten(text), `${'a'.repeat(150)}…`);
  });
});
