import { test } from 'node:test';
import assert from 'node:assert/strict';
import { landing } from './landing.ts';
import { repositoryCommands } from '../data/uninstall.ts';
import { docsPath, installationPath, landingPath, otherLocale, uninstallationPath } from './paths.ts';

const locales = ['en', 'es'] as const;

const shapeOf = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(shapeOf);
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([key, child]) => [key, shapeOf(child)]),
    );
  }
  return typeof value;
};

const textsOf = (value: unknown): string[] =>
  typeof value === 'string'
    ? [value]
    : Object.values(value as Record<string, unknown>).flatMap(textsOf);

const allTexts = [...textsOf(landing.en), ...textsOf(landing.es)];

test('English and Spanish copy have the same structure', () => {
  assert.deepEqual(shapeOf(landing.es), shapeOf(landing.en));
});

test('no copy text is empty', () => {
  for (const text of allTexts) {
    assert.notEqual(text.trim(), '');
  }
});

test('demo ids match between languages', () => {
  assert.deepEqual(
    landing.es.demo.items.map((item) => item.id),
    landing.en.demo.items.map((item) => item.id),
  );
});

test('paths are localized', () => {
  assert.equal(landingPath('en'), '/');
  assert.equal(landingPath('es'), '/es/');
  assert.equal(docsPath('en'), '/docs/');
  assert.equal(docsPath('es'), '/es/docs/');
  assert.equal(installationPath('es'), '/es/docs/guide/installation/');
  assert.equal(uninstallationPath('en'), '/docs/guide/installation/#uninstall');
  assert.equal(uninstallationPath('es'), '/es/docs/guide/installation/#desinstalar');
  assert.equal(otherLocale('en'), 'es');
  assert.equal(otherLocale('es'), 'en');
});

test('inline code marks are balanced', () => {
  for (const text of allTexts) {
    assert.equal(text.split('`').length % 2, 1, text);
  }
});

test('savings copy states no token, cost or percentage figures', () => {
  for (const text of [...textsOf(landing.en.savings), ...textsOf(landing.es.savings)]) {
    assert.doesNotMatch(
      text,
      /%|\bpercent\b|\bpor ciento\b|[$€£]\s*\d|\d\s*(?:[$€£]|(?:USD|EUR|dollars?|euros?|dólares?)\b)|\d[\d.,]*\s*k?\s*tokens?\b|\b(thousands|millions) of tokens|\b(miles|millones) de tokens/i,
      text,
    );
  }
});

test('the cost check catches currency written before or after the number', () => {
  const costFigure =
    /%|\bpercent\b|\bpor ciento\b|[$€£]\s*\d|\d\s*(?:[$€£]|(?:USD|EUR|dollars?|euros?|dólares?)\b)|\d[\d.,]*\s*k?\s*tokens?\b/i;
  for (const text of ['cuesta 5 €.', 'costs 5$ less', '500 dólares', '$5', '20 %', '3k tokens']) {
    assert.match(text, costFigure, text);
  }
  assert.doesNotMatch('7 vs 15 commands', costFigure);
});

test('savings copy states the measured 7 versus 15 in both languages', () => {
  for (const locale of locales) {
    const { measuredFigure } = landing[locale].savings;
    assert.match(measuredFigure, /\b7\b/);
    assert.match(measuredFigure, /\b15\b/);
  }
});

test('hero states the rename date and until when the old names work', () => {
  assert.match(landing.en.hero.rename, /December 5, 2026/);
  assert.match(landing.en.hero.rename, /January 10, 2027/);
  assert.match(landing.es.hero.rename, /5 de diciembre de 2026/);
  assert.match(landing.es.hero.rename, /10 de enero de 2027/);
  for (const locale of locales) {
    assert.match(landing[locale].hero.rename, /`shogun`/);
    assert.match(landing[locale].hero.rename, /`\.shogunai\.json`/);
  }
});

test('the former name appears only in the rename line and the demo intro', () => {
  for (const locale of locales) {
    const { hero, demo, ...rest } = landing[locale];
    const { rename, ...heroRest } = hero;
    const { intro, ...demoRest } = demo;
    for (const text of [...textsOf(rest), ...textsOf(heroRest), ...textsOf(demoRest)]) {
      assert.doesNotMatch(text, /shogun/i, text);
    }
  }
});

test('every repository removal command has a label in both languages', () => {
  for (const locale of locales) {
    const labels = landing[locale].requirements.commandLabels;
    for (const entry of repositoryCommands) assert.ok(labels[entry.id], `${locale}: ${entry.id}`);
  }
});

test('the quickstart has three steps in both languages', () => {
  for (const locale of locales) assert.equal(landing[locale].quickstart.steps.length, 3);
});
