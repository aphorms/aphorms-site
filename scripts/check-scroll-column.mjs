#!/usr/bin/env node
/**
 * Static check for plan task 11.1 — Royal Scroll layout shell.
 *
 * Asserts, purely by parsing src/App.tsx (no test runner, no network):
 *  1. An element with className="scroll-column" exists.
 *  2. All 7 sections (Hero, Tenets, Pillars, Anatomy, DualRitual, Sandbox,
 *     Invitation) are descendants of .scroll-column.
 *  3. <Header /> and <Footer /> are NOT inside .scroll-column.
 *
 * Exits non-zero on any failure. Intended to fail against the current code
 * (which has no .scroll-column) and pass once 11.1 is implemented.
 */

import { readFileSync } from 'node:fs'

const APP = 'src/App.tsx'

const SECTIONS = ['Hero', 'Tenets', 'Pillars', 'Anatomy', 'DualRitual', 'Sandbox', 'Invitation']
const OUTSIDE = ['Header', 'Footer']

let failures = 0

function fail(msg) {
  failures += 1
  console.error(`FAIL: ${msg}`)
}

const source = readFileSync(APP, 'utf8')

// --- 1. .scroll-column element must exist ---------------------------------
const openMatch = source.match(/<[A-Za-z][A-Za-z0-9]*\b[^>]*className\s*=\s*["'][^"']*\bscroll-column\b[^"']*["'][^>]*>/)

if (!openMatch) {
  fail(`no element with className containing "scroll-column" found in ${APP}`)
  process.exit(1)
}

const openTag = openMatch[0]
const tagName = openTag.match(/<([A-Za-z][A-Za-z0-9]*)\b/)[1]
const openEnd = openMatch.index + openMatch.length

// --- 2. Find the matching closing tag by tracking tag depth ---------------
// Walk the source character-by-character looking for `<`. At each `<`,
// determine whether it opens or closes a `tagName` element and adjust depth.
// The first time depth returns to 0, we've found the real matching close.
let depth = 1
let closeIndex = -1
let cursor = openEnd

while (depth > 0 && cursor < source.length) {
  const nextLt = source.indexOf('<', cursor)
  if (nextLt === -1) break

  const rest = source.slice(nextLt)

  // Is this a closing tag </tagName> ?
  const closeRe = new RegExp(`^</${tagName}\\s*>`)
  const closeM = rest.match(closeRe)
  // Is this an opening tag <tagName ...> (including self-closing)?
  const openRe = new RegExp(`^<${tagName}(\\b|/|\s|>)`)
  const openM = rest.match(openRe)

  if (closeM && closeM.index === 0) {
    depth -= 1
    if (depth === 0) {
      closeIndex = nextLt
      break
    }
    cursor = nextLt + closeM[0].length
  } else if (openM && openM.index === 0) {
    depth += 1
    cursor = nextLt + openM[0].length
  } else {
    // Not an open/close of our tag — skip past this `<`.
    cursor = nextLt + 1
  }
}

if (closeIndex === -1) {
  fail(`could not find a matching </${tagName}> for the .scroll-column element in ${APP}`)
  process.exit(1)
}

const columnStart = openEnd
const columnEnd = closeIndex
const columnBody = source.slice(columnStart, columnEnd)

// --- 3. All 7 sections must be descendants of .scroll-column --------------
for (const name of SECTIONS) {
  // Match <Name /> or <Name ...> or <Name> (component usage)
  const re = new RegExp(`<${name}(\\b|/|\\s|>)`)
  if (!re.test(columnBody)) {
    fail(`<${name} /> is not a descendant of .scroll-column in ${APP}`)
  }
}

// --- 4. Header and Footer must NOT be inside .scroll-column ---------------
for (const name of OUTSIDE) {
  const re = new RegExp(`<${name}(\\b|/|\\s|>)`)
  if (re.test(columnBody)) {
    fail(`<${name} /> is inside .scroll-column in ${APP} (it must stay full-width outside)`)
  }
}

// --- Result ---------------------------------------------------------------
if (failures > 0) {
  console.error(`\n${failures} assertion(s) failed — .scroll-column layout shell not yet implemented.`)
  process.exit(1)
}

console.log(`PASS: ${APP} — .scroll-column wraps all 7 sections; Header and Footer stay outside.`)
process.exit(0)
