import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const landingSource = readFileSync(new URL('../src/components/landing/Landing.astro', import.meta.url), 'utf8');

function mainComponents(source) {
  const main = source.slice(source.indexOf('<main>'), source.indexOf('</main>'));
  return [...main.matchAll(/<([A-Z]\w*)([^>]*)\/>/g)].map(([, name, attributes]) =>
    name === 'Centerline' ? `Centerline${attributes.includes('westbound') ? ':west' : ':east'}` : name,
  );
}

test('the landing shows its sections in the order the spec records', () => {
  const sections = mainComponents(landingSource).filter((name) => !name.startsWith('Centerline'));
  assert.deepEqual(sections, [
    'Hero',
    'Install',
    'Problem',
    'Features',
    'Quickstart',
    'Savings',
    'Demo',
    'Requirements',
    'Maker',
  ]);
});

test('the landing dividers alternate direction', () => {
  const dividers = mainComponents(landingSource).filter((name) => name.startsWith('Centerline'));
  assert.deepEqual(dividers, ['Centerline:east', 'Centerline:west', 'Centerline:east', 'Centerline:west']);
});

test('only the last divider uses the near page end range', () => {
  const dividerTags = [...landingSource.matchAll(/<Centerline[^>]*\/>/g)].map(([tag]) => tag);
  assert.deepEqual(
    dividerTags.map((tag) => tag.includes('nearPageEnd')),
    [false, false, false, true],
  );
});
