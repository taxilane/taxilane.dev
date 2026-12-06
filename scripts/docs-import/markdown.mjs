import path from 'node:path/posix';
import { stringify } from 'yaml';
import { describeBody } from './description.mjs';
import { fenceTracker, mapLinesOutsideFences } from './fences.mjs';
import { englishPagePath, pageUrl } from './pages.mjs';

const TITLE_HEADING = /^#\s+(.*?)\s*#*\s*$/;
const HEADING_ID = /\s*\{#[\w-]+\}\s*$/;
const ADMONITION = /^(\s*)(?:!!!|\?\?\?\+?)\s+([\w-]+)(?:\s+[\w-]+)*(?:\s+"(.*)")?\s*$/;
const ADMONITION_INDENT = 4;
const DIRECTIVE_LINE = /^\s*(:{3,})/;
const INLINE_DESTINATION = /(!?\[(?:[^[\]]|\[[^[\]]*\](?!\())*)?\]\(\s*([^)\s<]+)(\s+(?:"[^"]*"|'[^']*'))?\s*\)/g;
const REFERENCE_DEFINITION = /^(\s{0,3}\[(?!\^)[^\]]+\]:\s*)(\S+)(.*)$/;
const CODE_SPAN = /(`+)[\s\S]*?\1/g;
const URL_SCHEME = /^[a-z][a-z\d+.-]*:/i;
const DOCS_HOME = 'index.md';
const DOCS_HOME_TITLES = { en: 'Documentation', es: 'Documentación' };

export const CALLOUT_KINDS = {
  note: 'note',
  info: 'note',
  abstract: 'note',
  example: 'note',
  question: 'note',
  tip: 'tip',
  success: 'tip',
  warning: 'caution',
  danger: 'danger',
  failure: 'danger',
  bug: 'danger',
};

export function extractTitle(markdown) {
  const lines = markdown.split('\n');
  const insideFence = fenceTracker();
  const index = lines.findIndex((line) => !insideFence(line) && TITLE_HEADING.test(line));
  if (index === -1) {
    return { title: undefined, body: markdown };
  }
  const title = plainTitle(TITLE_HEADING.exec(lines[index])[1]);
  const removeCount = lines[index + 1]?.trim() === '' ? 2 : 1;
  lines.splice(index, removeCount);
  return { title, body: lines.join('\n') };
}

function plainTitle(text) {
  return text.replace(HEADING_ID, '').replaceAll('`', '').trim();
}

export function convertAdmonitions(markdown) {
  const lines = markdown.split('\n');
  const output = [];
  const insideFence = fenceTracker();
  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    const match = insideFence(line) ? null : ADMONITION.exec(line);
    if (match === null) {
      output.push(line);
      index += 1;
      continue;
    }
    const [, indent, type, title] = match;
    const { body, next } = admonitionBody(lines, index + 1, indent.length + ADMONITION_INDENT);
    output.push(...directive(indent, type, title, convertAdmonitions(body.join('\n')).split('\n')));
    index = next;
  }
  return output.join('\n');
}

function admonitionBody(lines, start, bodyIndent) {
  let end = start;
  let lastContent = start - 1;
  while (end < lines.length && (lines[end].trim() === '' || leadingSpaces(lines[end]) >= bodyIndent)) {
    if (lines[end].trim() !== '') {
      lastContent = end;
    }
    end += 1;
  }
  const body = lines.slice(start, lastContent + 1).map((line) => line.slice(Math.min(bodyIndent, leadingSpaces(line))));
  return { body, next: lastContent + 1 };
}

function leadingSpaces(line) {
  return line.length - line.trimStart().length;
}

function directive(indent, type, title, body) {
  const kind = CALLOUT_KINDS[type.toLowerCase()] ?? 'note';
  const deepestNested = Math.max(0, ...body.map((line) => DIRECTIVE_LINE.exec(line)?.[1].length ?? 0));
  const marker = ':'.repeat(Math.max(3, deepestNested + 1));
  const label = title ? `[${title.replace(/[[\]]/g, '\\$&')}]` : '';
  return [
    `${indent}${marker}${kind}${label}`,
    ...body.map((line) => (line === '' ? '' : indent + line)),
    `${indent}${marker}`,
  ];
}

export function rewriteLinks(markdown, page) {
  return mapLinesOutsideFences(markdown, (line) => {
    const definition = REFERENCE_DEFINITION.exec(line);
    if (definition !== null) {
      return definition[1] + resolveTarget(definition[2], page) + definition[3];
    }
    return mapOutsideCodeSpans(line, (text) =>
      text.replace(INLINE_DESTINATION, (whole, opening = '', target, title = '') => {
        const resolved = resolveTarget(target, page, { image: opening.startsWith('!') });
        return `${opening}](${resolved}${title})`;
      }),
    );
  });
}

function mapOutsideCodeSpans(line, transform) {
  let result = '';
  let last = 0;
  for (const match of line.matchAll(CODE_SPAN)) {
    result += transform(line.slice(last, match.index)) + match[0];
    last = match.index + match[0].length;
  }
  return result + transform(line.slice(last));
}

export function resolveTarget(target, page, { image = false } = {}) {
  if (!isRelative(target)) {
    return target;
  }
  const hashIndex = target.indexOf('#');
  const targetPath = hashIndex === -1 ? target : target.slice(0, hashIndex);
  const fragment = hashIndex === -1 ? '' : target.slice(hashIndex);
  const resolved = path.normalize(path.join(path.dirname(page.sourcePath), safeDecode(targetPath)));
  const repositoryPath = path.normalize(path.join('docs', resolved));
  if (resolved.startsWith('../')) {
    return (image ? rawGithubUrl(page, repositoryPath) : githubUrl(page, repositoryPath)) + fragment;
  }
  if (resolved.endsWith('.md')) {
    return encodeURI(pageUrl(englishPagePath(resolved), page.locale)) + fragment;
  }
  if (image) {
    return assetPath(page.outputPath, resolved) + fragment;
  }
  return githubUrl(page, repositoryPath) + fragment;
}

function safeDecode(text) {
  try {
    return decodeURI(text);
  } catch {
    return text;
  }
}

function isRelative(target) {
  return target !== '' && !target.startsWith('#') && !target.startsWith('/') && !URL_SCHEME.test(target);
}

function githubUrl(page, repositoryPath) {
  return `https://github.com/${page.repository}/blob/${page.ref}/${encodeURI(repositoryPath)}`;
}

function rawGithubUrl(page, repositoryPath) {
  return `https://raw.githubusercontent.com/${page.repository}/${page.ref}/${encodeURI(repositoryPath)}`;
}

function assetPath(outputPath, resolved) {
  const pageFolder = path.dirname(path.join('src/content/docs', outputPath));
  const asset = path.join('src/assets/docs', resolved);
  return encodeURI(path.relative(pageFolder, asset));
}

export function withFrontMatter(body, frontMatter) {
  return `---\n${stringify(frontMatter)}---\n\n${body.replace(/^\n+/, '')}`;
}

export function editUrl(page) {
  return `https://github.com/${page.repository}/edit/${page.ref}/docs/${encodeURI(page.sourcePath)}`;
}

export function pageTitle(markdown, page) {
  if (page.englishPath === DOCS_HOME) {
    return DOCS_HOME_TITLES[page.locale] ?? DOCS_HOME_TITLES.en;
  }
  return extractTitle(markdown).title;
}

export function transformPage(markdown, page) {
  const { body } = extractTitle(markdown);
  const converted = rewriteLinks(convertAdmonitions(body), page);
  const description = describeBody(body);
  return withFrontMatter(converted, {
    title: pageTitle(markdown, page) ?? path.basename(page.englishPath, '.md'),
    ...(description === undefined ? {} : { description }),
    editUrl: page.generated ? false : editUrl(page),
  });
}
