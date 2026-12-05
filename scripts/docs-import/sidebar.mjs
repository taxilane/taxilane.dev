import { parse } from 'yaml';
import { pageUrl } from './pages.mjs';

const URL_SCHEME = /^[a-z][a-z\d+.-]*:/i;

export function parseMkdocsConfig(text) {
  return parse(text, { logLevel: 'error' }) ?? {};
}

export function spanishNavTranslations(config) {
  const i18n = (config.plugins ?? []).find((plugin) => typeof plugin === 'object' && plugin !== null && 'i18n' in plugin)?.i18n;
  const spanish = (i18n?.languages ?? []).find((language) => language.locale === 'es');
  return spanish?.nav_translations ?? {};
}

export function buildSidebar(config, { availablePages, titles = {} }) {
  const translations = spanishNavTranslations(config);
  return sidebarItems(config.nav ?? [], { availablePages, titles, translations });
}

function sidebarItems(entries, context) {
  return entries.flatMap((entry) => {
    const item = sidebarItem(entry, context);
    return item === undefined ? [] : [item];
  });
}

function sidebarItem(entry, context) {
  if (typeof entry === 'string') {
    return untitledPageItem(entry, context);
  }
  if (typeof entry !== 'object' || entry === null) {
    return undefined;
  }
  const [label, value] = Object.entries(entry)[0] ?? [];
  if (Array.isArray(value)) {
    const items = sidebarItems(value, context);
    return items.length === 0 ? undefined : { ...labelled(label, context), items };
  }
  if (typeof value === 'string') {
    return pageItem(label, value, context);
  }
  return undefined;
}

function pageItem(label, target, context) {
  if (URL_SCHEME.test(target)) {
    return { ...labelled(label ?? target, context), link: target };
  }
  if (!context.availablePages.has(target)) {
    return undefined;
  }
  return { ...labelled(label ?? target, context), link: pageUrl(target, 'en') };
}

function untitledPageItem(target, context) {
  const item = pageItem(context.titles[target]?.en ?? target, target, context);
  const spanish = context.titles[target]?.es;
  return item === undefined || spanish === undefined ? item : { ...item, translations: { es: spanish } };
}

function labelled(label, { translations }) {
  const spanish = translations[label];
  return spanish === undefined ? { label } : { label, translations: { es: spanish } };
}
