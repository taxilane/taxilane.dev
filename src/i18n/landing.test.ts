import { test } from 'node:test';
import assert from 'node:assert/strict';
import { landing } from './landing.ts';
import { docsPath, installationPath, landingPath, otherLocale } from './paths.ts';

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
  assert.equal(otherLocale('en'), 'es');
  assert.equal(otherLocale('es'), 'en');
});

test('inline code marks are balanced', () => {
  for (const text of allTexts) {
    assert.equal(text.split('`').length % 2, 1, text);
  }
});

test('savings copy states no figures', () => {
  for (const text of [...textsOf(landing.en.savings), ...textsOf(landing.es.savings)]) {
    assert.doesNotMatch(text, /%|\d[\d.,]*\s*k?\s*tokens?\b|\b(thousands|millions) of tokens|\b(miles|millones) de tokens/i, text);
  }
});
