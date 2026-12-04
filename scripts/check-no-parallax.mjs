#!/usr/bin/env node
/**
 * Static check for plan task 11.2 — Phase 10 parallax drift removed.
 *
 * Asserts:
 *  1. No `data-parallax` / `data-parallax-layer` attributes remain in src/.
 *  2. No `useParallax` references remain in src/.
 *  3. Parallax files deleted: src/lib/parallax.js, src/lib/parallax.d.ts,
 *     scripts/parallax-selfcheck.mjs, src/hooks/useParallax.ts.
 *
 * Exits non-zero on any failure. Intended to fail while parallax is still
 * present, pass once 11.2 is implemented.
 */

import { readFileSync, existsSync, readdirSync } from 'node:fs'

let failures = 0
function fail(msg) {
  failures += 1
  console.error(`FAIL: ${msg}`)
}

const SRC = 'src'
const PATTERNS = ['data-parallax', 'useParallax']

function walk(dir) {
  let results = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = `${dir}/${entry.name}`
    if (entry.isDirectory()) results = results.concat(walk(full))
    else if (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts') || entry.name.endsWith('.css')) {
      try {
        results.push({ file: full, content: readFileSync(full, 'utf8') })
      } catch (_) { /* ignore unreadable */ }
    }
  }
  return results
}

const files = walk(SRC)

for (const { file, content } of files) {
  for (const pat of PATTERNS) {
    if (content.includes(pat)) {
      fail(`"${pat}" still present in ${file}`)
    }
  }
}

// Parallax files must be deleted
for (const f of [
  'src/lib/parallax.js',
  'src/lib/parallax.d.ts',
  'scripts/parallax-selfcheck.mjs',
  'src/hooks/useParallax.ts',
]) {
  if (existsSync(f)) fail(`parallax file still present: ${f}`)
}

// --- Result ----------------------------------------------------------------
if (failures > 0) {
  console.error(`\n${failures} assertion(s) failed — parallax drift not yet removed.`)
  process.exit(1)
}

console.log('PASS: no parallax references in src/; parallax files deleted.')
process.exit(0)
