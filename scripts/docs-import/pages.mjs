import path from 'node:path/posix';

export const DEFAULT_LOCALE = 'en';
export const LOCALES = ['en', 'es'];

const SPANISH_SUFFIX = '.es.md';
const MARKDOWN_SUFFIX = '.md';

export function isMarkdown(sourcePath) {
  return sourcePath.endsWith(MARKDOWN_SUFFIX);
}

export function describePage(sourcePath) {
  const locale = sourcePath.endsWith(SPANISH_SUFFIX) ? 'es' : DEFAULT_LOCALE;
  const englishPath = englishPagePath(sourcePath);
  return {
    sourcePath,
    englishPath,
    locale,
    outputPath: path.join(localeRoot(locale), englishPath),
  };
}

export function englishPagePath(sourcePath) {
  return sourcePath.endsWith(SPANISH_SUFFIX) ? sourcePath.slice(0, -SPANISH_SUFFIX.length) + MARKDOWN_SUFFIX : sourcePath;
}

export function localeRoot(locale) {
  return locale === DEFAULT_LOCALE ? 'docs' : path.join(locale, 'docs');
}

export function pageUrl(englishPath, locale) {
  const withoutExtension = englishPath.slice(0, -MARKDOWN_SUFFIX.length);
  const slug = path.basename(withoutExtension) === 'index' ? path.dirname(withoutExtension) : withoutExtension;
  const prefix = locale === DEFAULT_LOCALE ? '' : `/${locale}`;
  return slug === '.' ? `${prefix}/docs/` : `${prefix}/docs/${slug}/`;
}
