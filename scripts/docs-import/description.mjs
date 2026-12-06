import { fenceTracker } from './fences.mjs';

export const DESCRIPTION_LIMIT = 155;
const SHORTEST_SENTENCE_CUT = 50;
const ELLIPSIS = '…';

const NON_PROSE_START = /^(?:\s|#{1,6}(?:\s|$)|[-*+]\s|\d+[.)]\s|\||>|:\s|!!!|\?\?\?|:::|\[[^\]]+\]:|(?:[-*_]\s*){3,}$|!\[[^\]]*\]\([^)]*\)\s*$|<\/?(?:address|article|aside|blockquote|details|dialog|div|dl|figure|footer|form|h[1-6]|header|hr|iframe|img|nav|ol|p|picture|pre|section|summary|table|ul|video)\b)/i;
const SECOND_LINE_OF_NON_PROSE = /^(?:\s*(?:=+|-+)\s*$|:\s)/;
const HTML_COMMENT = /<!--[\s\S]*?(?:-->|$)/g;
const AUTOLINK = /<([a-z][a-z\d+.-]*:[^<>\s]+)>/gi;
const CODE_SPAN = /(`+)([\s\S]*?)\1/g;
const PLACEHOLDER = /\u0000(\d+)\u0000/g;
const IMAGE = /!\[[^\]]*\]\((?:[^()\s]|\([^()]*\))*(?:\s+(?:"[^"]*"|'[^']*'))?\s*\)/g;
const INLINE_LINK = /\[([^\]]*)\]\((?:[^()\s]|\([^()]*\))*(?:\s+(?:"[^"]*"|'[^']*'))?\s*\)/g;
const REFERENCE_LINK = /\[([^\]]+)\]\[[^\]]*\]/g;
const FOOTNOTE_REFERENCE = /\[\^[^\]]+\]/g;
const HTML_TAG = /<\/?[a-zA-Z][^>]*>/g;
const STRONG = /(\*\*|__)(?=\S)([\s\S]*?\S)\1/g;
const EMPHASIS = /(^|[^\w*])([*_])(?=\S)([\s\S]*?\S)\2(?![\w*])/g;
const ESCAPE = /\\([\\`*_{}[\]()#+\-.!|<>])/g;
const SENTENCE_END = /[.!?…](?=\s+[\p{Lu}¿¡"“(])/gu;
const ENTITY = /&(#x[\da-f]+|#\d+|[a-z]+);/gi;
const NAMED_ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '—', ndash: '–', hellip: '…', laquo: '«', raquo: '»', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“' };
const ABBREVIATION = /(?:\be\.g|\bi\.e|\bvs|\bp\. ej|\betc)\.$/i;

export function describeBody(markdown) {
  const text = openingProse(blocksOf(markdown.replace(HTML_COMMENT, '')));
  return text === '' ? undefined : shorten(text);
}

function blocksOf(markdown) {
  const blocks = [];
  const insideFence = fenceTracker();
  let current = null;
  for (const line of markdown.split('\n')) {
    const fenced = insideFence(line);
    const kind = fenced ? 'code' : 'text';
    if (!fenced && line.trim() === '') {
      current = null;
      continue;
    }
    if (current === null || current.kind !== kind) {
      current = { kind, lines: [] };
      blocks.push(current);
    }
    current.lines.push(line);
  }
  return blocks;
}

function isParagraph(block) {
  return (
    block.kind === 'text' &&
    !NON_PROSE_START.test(block.lines[0]) &&
    !SECOND_LINE_OF_NON_PROSE.test(block.lines[1] ?? '') &&
    plainText(block.lines.join(' ')) !== ''
  );
}

function openingProse(blocks) {
  const start = blocks.findIndex(isParagraph);
  if (start === -1) {
    return '';
  }
  let text = '';
  for (const block of blocks.slice(start)) {
    if (!isParagraph(block) || text.length >= DESCRIPTION_LIMIT) {
      break;
    }
    text = [text, plainText(block.lines.join(' '))].filter(Boolean).join(' ');
  }
  return text;
}

export function plainText(markdown) {
  const codeSpans = [];
  const protectedText = markdown.replace(CODE_SPAN, (whole, ticks, content) => {
    codeSpans.push(content.trim());
    return `\u0000${codeSpans.length - 1}\u0000`;
  });
  return protectedText
    .replace(IMAGE, '')
    .replace(INLINE_LINK, '$1')
    .replace(FOOTNOTE_REFERENCE, '')
    .replace(REFERENCE_LINK, '$1')
    .replace(AUTOLINK, '$1')
    .replace(HTML_TAG, '')
    .replace(STRONG, '$2')
    .replace(EMPHASIS, '$1$3')
    .replace(ESCAPE, '$1')
    .replace(ENTITY, decodeEntity)
    .replace(PLACEHOLDER, (whole, index) => codeSpans[Number(index)])
    .replace(/\s+/g, ' ')
    .trim();
}

function decodeEntity(whole, name) {
  if (name.startsWith('#')) {
    const code = name[1].toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : Number(name.slice(1));
    return Number.isInteger(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : whole;
  }
  return NAMED_ENTITIES[name.toLowerCase()] ?? whole;
}

export function shorten(text) {
  if (text.length <= DESCRIPTION_LIMIT) {
    return text;
  }
  const sentenceCut = lastSentenceEnd(text);
  if (sentenceCut >= SHORTEST_SENTENCE_CUT) {
    return text.slice(0, sentenceCut);
  }
  const room = text.slice(0, DESCRIPTION_LIMIT - ELLIPSIS.length + 1);
  const wordCut = room.lastIndexOf(' ');
  const kept = withoutUnclosedParenthesis(room.slice(0, wordCut > 0 ? wordCut : room.length - 1));
  return kept.replace(/[\s,;:.(\-–—]+$/, '') + ELLIPSIS;
}

function withoutUnclosedParenthesis(text) {
  let depth = 0;
  let unclosed = -1;
  for (const [index, character] of [...text].entries()) {
    if (character === '(') {
      depth += 1;
      unclosed = depth === 1 ? index : unclosed;
    } else if (character === ')' && depth > 0) {
      depth -= 1;
    }
  }
  return depth > 0 ? [...text].slice(0, unclosed).join('') : text;
}

function lastSentenceEnd(text) {
  let cut = -1;
  for (const match of text.matchAll(SENTENCE_END)) {
    const end = match.index + 1;
    if (end > DESCRIPTION_LIMIT) {
      break;
    }
    if (!ABBREVIATION.test(text.slice(0, end))) {
      cut = end;
    }
  }
  return cut;
}
