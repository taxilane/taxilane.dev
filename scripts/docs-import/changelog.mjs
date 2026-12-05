import { fenceTracker } from './fences.mjs';

const NOTES_FILE_NAME = /^(\d+)\.(\d+)\.(\d+)(\.es)?\.md$/;
const HEADING = /^(#{1,6})(\s.*)?$/;
const DEEPEST_HEADING = 6;
const NOTES_TOP_HEADING = 3;

export const CHANGELOG_SOURCES = { en: 'changelog.md', es: 'changelog.es.md' };

const TEXTS = {
  en: {
    title: 'Changelog',
    intro:
      'What each release brings, newest first. Versions published before these notes existed are in [all releases on GitHub]({releases}).',
    link: 'View on GitHub',
    empty: 'No release has notes yet.',
  },
  es: {
    title: 'Historial de cambios',
    intro:
      'Lo que trae cada versión, de la más nueva a la más antigua. Las versiones publicadas antes de que existieran estas notas están en [todas las versiones en GitHub]({releases}).',
    link: 'Ver en GitHub',
    empty: 'Ninguna versión tiene notas todavía.',
  },
};

export function collectReleases(notesByFileName) {
  const english = new Map();
  const spanish = new Map();
  for (const [fileName, content] of Object.entries(notesByFileName)) {
    const match = NOTES_FILE_NAME.exec(fileName);
    if (match === null) {
      continue;
    }
    const version = [match[1], match[2], match[3]].map(Number).join('.');
    (match[4] ? spanish : english).set(version, content);
  }
  return [...english.keys()].sort(compareVersionsDescending).map((version) => ({
    version,
    english: english.get(version),
    spanish: spanish.get(version),
  }));
}

function compareVersionsDescending(left, right) {
  const leftParts = left.split('.').map(Number);
  const rightParts = right.split('.').map(Number);
  const difference = leftParts.map((part, index) => rightParts[index] - part).find((value) => value !== 0);
  return difference ?? 0;
}

export function releaseNotes(release, locale) {
  return locale === 'es' && release.spanish !== undefined ? release.spanish : release.english;
}

export function shiftHeadings(markdown, topLevel) {
  const lines = markdown.split('\n');
  const insideFence = fenceTracker();
  const headingLines = lines.flatMap((line, index) => (!insideFence(line) && HEADING.test(line) ? [index] : []));
  if (headingLines.length === 0) {
    return markdown;
  }
  const shallowest = Math.min(...headingLines.map((index) => HEADING.exec(lines[index])[1].length));
  const shift = topLevel - shallowest;
  for (const index of headingLines) {
    const [, hashes, rest = ''] = HEADING.exec(lines[index]);
    lines[index] = '#'.repeat(Math.min(hashes.length + shift, DEEPEST_HEADING)) + rest;
  }
  return lines.join('\n');
}

export function renderChangelog(releases, locale, repositoryUrl) {
  const texts = TEXTS[locale] ?? TEXTS.en;
  const releasesUrl = `${repositoryUrl.replace(/\/+$/, '')}/releases`;
  const sections = [`# ${texts.title}`, texts.intro.replace('{releases}', releasesUrl)];
  if (releases.length === 0) {
    sections.push(texts.empty);
  }
  for (const release of releases) {
    sections.push(`## ${release.version}`);
    sections.push(`[${texts.link}](${releasesUrl}/tag/v${release.version})`);
    sections.push(shiftHeadings(releaseNotes(release, locale).trim(), NOTES_TOP_HEADING));
  }
  return `${sections.join('\n\n')}\n`;
}
