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

test('every local periodic-table plate reference resolves to an image', () => {
  const references = [...tableSource.matchAll(/src:\s*'\.\/(plates\/[^']+)'/g)]
    .map((match) => match[1]);

  assert.equal(references.length, 7);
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
