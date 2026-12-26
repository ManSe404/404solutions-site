// The hive components, the honeycomb layout, the colour tokens, the project
// schema and the projects are declared copies from the portfolio repository.
// scripts/copies.json records, per copy, the commit it was made at and the
// hashes of the source and of the copy; these tests hold the copies to that
// record without the portfolio checked out. Refresh: scripts/copies.mjs.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { cssBlock, filesNamingSource, readManifest, ROOT, sha256, verify } from '../scripts/copies.mjs';

test('every declared copy is as recorded in scripts/copies.json', () => {
  assert.deepEqual(verify(), []);
});

test('every file that names the portfolio as its source is recorded, and nothing else is', () => {
  const recorded = readManifest().copies.map((copy) => copy.path).sort();
  assert.deepEqual(filesNamingSource().sort(), recorded);
});

test('every record is complete', () => {
  for (const copy of readManifest().copies) {
    assert.match(copy.commit, /^[0-9a-f]{7,40}$/, copy.path);
    assert.match(copy.source_sha256, /^[0-9a-f]{64}$/, copy.path);
    assert.match(copy.copy_sha256, /^[0-9a-f]{64}$/, copy.path);
    assert.ok(['unchanged', 'adapted', 'synced'].includes(copy.kind), copy.path);
    assert.ok(copy.source_path.startsWith('website/'), copy.path);
  }
});

test('a css block runs from its selector to the closing brace', () => {
  assert.equal(cssBlock('a {\n  x: 1;\n}\n:root {\n  --c: red;\n}\nb {\n}\n', ':root'), ':root {\n  --c: red;\n}');
  assert.throws(() => cssBlock('a {\n}\n', ':root'));
});

// The check itself is checked on a scratch copy of the files it reads.
function scratch(change: (root: string) => void): string[] {
  const root = mkdtempSync(join(tmpdir(), 'copies-'));
  try {
    cpSync(join(ROOT, 'src'), join(root, 'src'), { recursive: true });
    cpSync(join(ROOT, 'scripts'), join(root, 'scripts'), { recursive: true });
    change(root);
    return verify(root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

const edit = (root: string, path: string, change: (text: string) => string) =>
  writeFileSync(join(root, path), change(readFileSync(join(root, path), 'utf8')));

test('a copy edited without recording it fails', () => {
  const problems = scratch((root) => edit(root, 'src/components/hive/ProjectHive.astro', (text) => `${text}\n<!-- edit -->\n`));
  assert.equal(problems.length, 1);
  assert.match(problems[0], /ProjectHive\.astro: changed since it was recorded/);
});

test('an unchanged copy that no longer equals its source fails, even when re-recorded', () => {
  const problems = scratch((root) => {
    edit(root, 'src/lib/honeycomb.ts', (text) => text.replace('0.75', '0.8'));
    const manifest = readManifest(root);
    const copy = manifest.copies.find((entry) => entry.path === 'src/lib/honeycomb.ts');
    assert.ok(copy);
    copy.copy_sha256 = sha256(readFileSync(join(root, copy.path), 'utf8'));
    writeFileSync(join(root, 'scripts/copies.json'), JSON.stringify(manifest));
  });
  assert.equal(problems.length, 1);
  assert.match(problems[0], /honeycomb\.ts: declared unchanged, but differs from its source/);
});

test('a colour token changed without recording it fails, other styles do not', () => {
  const token = scratch((root) => edit(root, 'src/styles/global.css', (text) => text.replace('--bio: #ffb627', '--bio: #ffb628')));
  assert.equal(token.length, 1);
  assert.match(token[0], /global\.css: changed since it was recorded/);
  assert.deepEqual(scratch((root) => edit(root, 'src/styles/global.css', (text) => `${text}\n.x { color: red; }\n`)), []);
});

test('a header that names another commit than the record fails', () => {
  const problems = scratch((root) => edit(root, 'src/lib/dashboard.ts', (text) => text.replace('webpage@36bb05b', 'webpage@0000000')));
  assert.ok(problems.some((line) => /dashboard\.ts: does not name ManSe404\/webpage@36bb05b/.test(line)));
});

test('a new copy that is not recorded fails', () => {
  const problems = scratch((root) => writeFileSync(join(root, 'src/lib/new.ts'), '// Declared copy of ManSe404/webpage@1adafb1 website/src/lib/new.ts\n'));
  assert.deepEqual(problems, ['src/lib/new.ts: names the portfolio as its source but is not listed in scripts/copies.json']);
});
