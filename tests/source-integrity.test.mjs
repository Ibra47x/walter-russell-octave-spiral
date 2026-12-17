import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const records = JSON.parse(
  readFileSync(path.join(projectRoot, 'src/periodic-elements.json'), 'utf8'),
);
const tableSource = readFileSync(path.join(projectRoot, 'src/periodic-table.ts'), 'utf8');
const htmlSource = readFileSync(path.join(projectRoot, 'index.html'), 'utf8');
const tableStyles = readFileSync(path.join(projectRoot, 'src/periodic-table.css'), 'utf8');
const assetCredits = readFileSync(path.join(projectRoot, 'ASSET-CREDITS.md'), 'utf8');
const readme = readFileSync(path.join(projectRoot, 'README.md'), 'utf8');

test('preserves all 125 supplied chart records with unique IDs', () => {
  assert.equal(records.length, 125);
  const ids = records.map((record) => record.id);
  assert.equal(new Set(ids).size, records.length);
});

test('keeps the source total discrepancy explicit', () => {
  assert.ok(tableSource.includes('121 TOTAL (PRINTED SOURCE SUMMARY)'));
  assert.ok(tableSource.includes('125 records'));
});

test('plays the source-order melody through the sound-enabled wave sweep', () => {
  assert.match(tableSource, /function updateWaveHighlights\(playSweepTone = true\)/);
  assert.match(tableSource, /if \(playSweepTone && state\.chimeEnabled\)\s*\{\s*playElementChime\(current, getSweepToneDuration\(\)\)/);
  assert.match(tableSource, /function getSweepToneDuration\(\)/);
  assert.match(tableSource, /context\.resume\(\)\.catch/);
  assert.match(tableSource, /if \(state\.wavePlaying && state\.chimeEnabled && audioContext\)/);
  assert.match(tableSource, /if \(enabled && state\.wavePlaying && audioContext\)/);
});

test('connects source references to the live cross-section controls', () => {
  assert.ok(tableSource.includes("id: 'periodic-atom-spiral'"));
  assert.ok(tableSource.includes("id: 'periodic-cubical-arrangement'"));
  assert.ok(tableSource.includes('id="pt-section-reference"'));
  assert.ok(tableSource.includes('data-explore-plate'));
  assert.ok(tableSource.includes("state.layout = 'sections'"));
  for (const filename of [
    'periodic-structure-of-the-atom.jpeg',
    'periodic-cubical-arrangement.gif',
    'periodic-radial-element-chart.png',
    'periodic-fourth-fifth-sixth-octaves.jpeg',
    'periodic-radial-color-chart.jpeg',
  ]) {
    assert.ok(assetCredits.includes(filename), `Missing asset-credit entry: ${filename}`);
  }
});

test('supports accessible resizing, full-table mode, and pane swapping', () => {
  assert.ok(tableSource.includes('role="separator"'));
  assert.ok(tableSource.includes("addEventListener('pointerdown'"));
  assert.ok(tableSource.includes("addEventListener('pointermove'"));
  assert.ok(tableSource.includes("event.key === 'ArrowLeft' || event.key === 'ArrowRight'"));
  assert.ok(tableSource.includes('id="pt-full-table"'));
  assert.ok(tableSource.includes('id="pt-swap-sides"'));
  assert.ok(htmlSource.includes('periodic-full-table'));
  assert.ok(htmlSource.includes('periodicPanelWidth'));
  assert.ok(tableStyles.includes('body.periodic-split-reversed'));
});

test('resets playback sliders on double-click and touch double-tap', () => {
  assert.ok(tableSource.includes('phase: 28, amplitude: 1, speed: 0.9'));
  assert.ok(tableSource.includes("input.addEventListener('dblclick'"));
  assert.ok(tableSource.includes("input.addEventListener('pointerup'"));
});

test('shows unambiguous red-off and green-on sound states', () => {
  assert.ok(tableStyles.includes('#pt-chime-toggle'));
  assert.ok(tableStyles.includes('#pt-chime-toggle.active'));
  assert.ok(tableStyles.includes('#ff7770'));
  assert.ok(tableStyles.includes('#54ffa0'));
});

test('keeps every README screenshot and animation available', () => {
  const mediaReferences = [...readme.matchAll(/docs\/media\/([a-z0-9.-]+\.(?:gif|png|jpe?g|svg))/gi)];
  assert.ok(mediaReferences.length >= 10);
  for (const [, filename] of mediaReferences) {
    assert.ok(existsSync(path.join(projectRoot, 'docs/media', filename)), `Missing README media file: ${filename}`);
  }
});

test('every local periodic-table plate reference resolves to an image', () => {
  const references = [...tableSource.matchAll(/src:\s*'\.\/(plates\/[^']+)'/g)]
    .map((match) => match[1]);

  assert.equal(references.length, 12);
  for (const reference of references) {
    assert.ok(
      existsSync(path.join(projectRoot, 'public', reference)),
      `Missing plate: ${reference}`,
    );
  }
});

test('the main gallery uses separate local image assets', () => {
  const references = [...htmlSource.matchAll(/src:\s*"\.\/(plates\/plate-[1-5]\.jpg)"/g)]
    .map((match) => match[1]);

  assert.equal(references.length, 5);
  for (const reference of references) {
    assert.ok(
      existsSync(path.join(projectRoot, 'public', reference)),
      `Missing archival plate: ${reference}`,
    );
  }
  assert.ok(!htmlSource.includes('data:image/jpeg;base64,'));
});
