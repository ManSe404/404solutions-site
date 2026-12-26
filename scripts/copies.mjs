#!/usr/bin/env node
// Keeps the declared copies from the portfolio repository (ManSe404/webpage)
// honest. scripts/copies.json lists every copied file with the commit it was
// copied at, the SHA-256 of the source file at that commit and the SHA-256 of
// the copy as it stands here.
//
//   node scripts/copies.mjs
//       Offline, what `npm test` also runs (tests/copies.test.ts): every copy
//       still has the recorded hash, names the recorded commit and path, and
//       no file names the portfolio as its source without being listed.
//
//   node scripts/copies.mjs <portfolio-checkout> [git-ref]
//       With a local clone of the portfolio: also checks the recorded source
//       hashes against the clone, and reports every copy whose source changed
//       between the commit it names and [git-ref] (default origin/main).
//       Exits 1 on a wrong record, 3 when a copy is behind its source.
//
//   node scripts/copies.mjs --record [<portfolio-checkout>]
//       Writes the hashes of the copies as they stand into copies.json. Run it
//       after changing a copy on purpose. With the clone it also rewrites the
//       source hashes at each entry's commit and rebuilds the entries of the
//       synced projects from their `source:` lines, so run it with the clone
//       after scripts/sync-projects.mjs and after moving a copy to a newer
//       commit (change the commit in the file's header and in copies.json
//       first).
//
// The clone is only read (`git show`, `git diff`); nothing is fetched.

import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
export const ROOT = join(here, '..');
export const MANIFEST = 'scripts/copies.json';
const PROJECTS = 'src/content/projects';
/** How a file names its source: `ManSe404/webpage@<commit>` (the stylesheet writes ` @ `). */
const NAMES_SOURCE = /ManSe404\/webpage ?@ ?[0-9a-f]{7,40}\b/;
const SCANNED = /\.(astro|ts|mjs|js|css|md)$/;

/** @param {string | Buffer} text */
export const sha256 = (text) => createHash('sha256').update(text).digest('hex');

/** @returns {{ _about: string, source: string, copies: Copy[] }} */
export function readManifest(root = ROOT) {
  return JSON.parse(readFileSync(join(root, MANIFEST), 'utf8'));
}

/**
 * @typedef {object} Copy
 * @property {string} path the copy, from the repository root
 * @property {string} commit the portfolio commit the copy was made at
 * @property {string} source_path the file in the portfolio
 * @property {'unchanged' | 'adapted' | 'synced'} kind unchanged: the source under a header;
 *   adapted: changed on purpose, the header of the file says how; synced: written by sync-projects.mjs
 * @property {number} [header_lines] unchanged copies: the lines added above the source
 * @property {string} [block] hash only this CSS rule (its selector), not the whole file
 * @property {string} source_sha256 SHA-256 of the source (or its block) at `commit`
 * @property {string} copy_sha256 SHA-256 of the copy (or its block) here
 */

/** The text of one top-level CSS rule, from its selector to the closing brace in column one. */
export function cssBlock(text, selector) {
  const lines = text.split('\n');
  const start = lines.findIndex((line) => line.startsWith(selector) && line.trimEnd().endsWith('{'));
  const length = start < 0 ? -1 : lines.slice(start).findIndex((line) => line.startsWith('}'));
  if (start < 0 || length < 0) throw new Error(`no top-level rule "${selector}"`);
  return lines.slice(start, start + length + 1).join('\n');
}

/** What is hashed of a file: all of it, or the block the entry names. */
export function hashed(text, copy) {
  return copy.block ? cssBlock(text, copy.block) : text;
}

/** An unchanged copy without the header it carries here: must equal the source byte for byte. */
export function withoutHeader(text, copy) {
  return text.split('\n').slice(copy.header_lines ?? 0).join('\n');
}

function* walk(path) {
  if (statSync(path).isDirectory()) {
    for (const name of readdirSync(path).sort()) yield* walk(join(path, name));
  } else if (SCANNED.test(path)) yield path;
}

/** Files under src/ that name the portfolio as their source, from the repository root. */
export function filesNamingSource(root = ROOT) {
  return [...walk(join(root, 'src'))]
    .filter((file) => NAMES_SOURCE.test(readFileSync(file, 'utf8')))
    .map((file) => file.slice(root.length + 1).split('\\').join('/'));
}

/**
 * The offline check. Returns one line per problem; an empty list means every
 * copy is as recorded.
 * @returns {string[]}
 */
export function verify(root = ROOT) {
  const problems = [];
  const { copies } = readManifest(root);
  const listed = new Set();
  for (const copy of copies) {
    if (listed.has(copy.path)) problems.push(`${copy.path}: listed twice in ${MANIFEST}`);
    listed.add(copy.path);
    let text;
    try {
      text = readFileSync(join(root, copy.path), 'utf8');
    } catch {
      problems.push(`${copy.path}: listed in ${MANIFEST} but missing`);
      continue;
    }
    // Comment markers and line breaks may sit between the commit and the path.
    const flat = text.replace(/^\s*(\/\/|\*)/gm, ' ').replace(/\s+/g, ' ');
    if (!new RegExp(`ManSe404/webpage ?@ ?${copy.commit}\\b`).test(flat) || !flat.includes(copy.source_path)) {
      problems.push(`${copy.path}: does not name ManSe404/webpage@${copy.commit} ${copy.source_path}, the source ${MANIFEST} records`);
    }
    let part;
    try {
      part = hashed(text, copy);
    } catch (error) {
      problems.push(`${copy.path}: ${error.message}`);
      continue;
    }
    if (sha256(part) !== copy.copy_sha256) {
      problems.push(`${copy.path}: changed since it was recorded; compare it with its source, then run \`node scripts/copies.mjs --record\``);
    }
    if (copy.kind === 'unchanged' && sha256(withoutHeader(text, copy)) !== copy.source_sha256) {
      problems.push(`${copy.path}: declared unchanged, but differs from its source at ${copy.commit}`);
    }
  }
  for (const file of filesNamingSource(root)) {
    if (!listed.has(file)) problems.push(`${file}: names the portfolio as its source but is not listed in ${MANIFEST}`);
  }
  return problems;
}

/** `source: ManSe404/webpage@<commit> <path>` of a synced project file. */
function syncedSource(text) {
  const match = /^source: ManSe404\/webpage@([0-9a-f]{7,40}) (\S+)$/m.exec(text);
  if (!match) throw new Error('no `source:` line');
  return { commit: match[1], source_path: match[2] };
}

function main(argv) {
  const record = argv.includes('--record');
  const [checkout, ref = 'origin/main'] = argv.filter((arg) => arg !== '--record');
  const git = (...args) => execFileSync('git', ['-C', checkout, ...args], { encoding: 'utf8' });
  const manifest = readManifest();

  if (record) {
    let copies = manifest.copies;
    if (checkout) {
      // The synced projects are whatever sync-projects.mjs left in the folder.
      const projects = readdirSync(join(ROOT, PROJECTS)).filter((name) => name.endsWith('.md')).sort();
      copies = [
        ...copies.filter((copy) => copy.kind !== 'synced'),
        ...projects.map((name) => {
          const path = `${PROJECTS}/${name}`;
          return { path, ...syncedSource(readFileSync(join(ROOT, path), 'utf8')), kind: 'synced', source_sha256: '', copy_sha256: '' };
        }),
      ];
    }
    for (const copy of copies) {
      copy.copy_sha256 = sha256(hashed(readFileSync(join(ROOT, copy.path), 'utf8'), copy));
      if (checkout) copy.source_sha256 = sha256(hashed(git('show', `${copy.commit}:${copy.source_path}`), copy));
    }
    writeFileSync(join(ROOT, MANIFEST), `${JSON.stringify({ ...manifest, copies }, null, 2)}\n`);
    console.log(`recorded ${copies.length} copies in ${MANIFEST}${checkout ? ', source hashes included' : ' (copy hashes only)'}`);
  }

  const problems = verify();
  let behind = 0;
  if (checkout) {
    const tip = git('rev-parse', '--short', ref).trim();
    for (const copy of readManifest().copies) {
      const at = sha256(hashed(git('show', `${copy.commit}:${copy.source_path}`), copy));
      if (at !== copy.source_sha256) problems.push(`${copy.path}: the recorded source hash is not that of ${copy.source_path} at ${copy.commit}`);
      let now = null;
      try {
        now = sha256(hashed(git('show', `${ref}:${copy.source_path}`), copy));
      } catch {
        // The source file, or its block, is gone at the ref.
      }
      if (now !== at) {
        behind += 1;
        console.log(`behind: ${copy.path} — ${copy.source_path} ${now === null ? 'no longer exists' : 'changed'} between ${copy.commit} and ${ref} (${tip}): git -C <portfolio-checkout> diff ${copy.commit} ${ref} -- ${copy.source_path}`);
      }
    }
    console.log(`${readManifest().copies.length} copies compared with ${ref} (${tip}): ${behind} behind`);
  }
  for (const problem of problems) console.error(problem);
  if (problems.length) process.exit(1);
  if (!checkout) console.log(`${readManifest().copies.length} copies as recorded in ${MANIFEST}`);
  if (behind) process.exit(3);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main(process.argv.slice(2));
