import type { Locale } from './landing.ts';

const prefix: Record<Locale, string> = { en: '', es: '/es' };

export const otherLocale = (locale: Locale): Locale => (locale === 'en' ? 'es' : 'en');

export const landingPath = (locale: Locale) => `${prefix[locale]}/`;

export const docsPath = (locale: Locale) => `${prefix[locale]}/docs/`;

export const installationPath = (locale: Locale) => `${prefix[locale]}/docs/guide/installation/`;

const uninstallAnchor: Record<Locale, string> = { en: 'uninstall', es: 'desinstalar' };

export const uninstallationPath = (locale: Locale) => `${installationPath(locale)}#${uninstallAnchor[locale]}`;
