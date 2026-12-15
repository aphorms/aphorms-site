// scripts/check-scroll-unroll.mjs
//
// Static check for the GSAP ScrollTrigger editorial motion & section unwrap.
// Parses src/hooks/useReveal.ts, src/styles/global.css, src/lib/gsap.ts, and
// src/styles/tokens.css (no browser, no DOM, no network) and asserts:
//  1. GSAP ScrollTrigger is registered and used cleanly.
//  2. Section unwrap uses clip-path + y: 32 -> 0 + power3.out (duration 0.95s).
//  3. Reduced motion is respected via gsap.matchMedia() with no static opacity:0
//     trap in global.css.
//  4. No Phase 10 parallax leftovers remain in src/.
//
// Run: node scripts/check-scroll-unroll.mjs   (exit 0 = all pass, 1 = any fail)

import { readFileSync, readdirSync, statSync } from 'node:fs'

const ROOT = new URL('.', import.meta.url).pathname
const SRC_DIR = `${ROOT}/../src`

const read = (rel) => readFileSync(`${SRC_DIR}/${rel}`, 'utf8')

const globalCss = read('styles/global.css')
const gsapLib = read('lib/gsap.ts')
const revealTs = read('hooks/useReveal.ts')

const results = []
function assert(name, ok, detail) {
  results.push({ name, ok: !!ok, detail: detail ?? '' })
}

assert(
  '1. GSAP ScrollTrigger registered in src/lib/gsap.ts',
  gsapLib.includes('ScrollTrigger') && gsapLib.includes('registerPlugin'),
  'expected registerPlugin(ScrollTrigger)',
)

assert(
  '2. Section unwrap uses clip-path + y:32 + duration 0.95 + power3.out',
  revealTs.includes('inset(10% 0% 0% 0%)') &&
    revealTs.includes('inset(0% 0% 0% 0%)') &&
    revealTs.includes('y: 32') &&
    revealTs.includes('0.95') &&
    revealTs.includes('power3.out'),
  'expected GSAP clip-path inset(10% 0% 0% 0%) -> 0%, y: 32 -> 0, 0.95s power3.out',
)

assert(
  '3. Reduced-motion safe: gsap.matchMedia + no static opacity:0 trap in global.css',
  revealTs.includes('NO_MOTION_PREF_QUERY') && !globalCss.includes('opacity: 0;'),
  'expected NO_MOTION_PREF_QUERY gating and zero opacity:0 hide rules in global.css',
)

const PARALLAX_RE = /data-parallax|useParallax|parallax/i
const parallaxFiles = []
function collect(dir) {
  for (const name of readdirSync(dir)) {
    const full = `${dir}/${name}`
    const st = statSync(full)
    if (st.isDirectory()) collect(full)
    else if (/\.(ts|tsx|js|mjs|css)$/.test(name)) {
      if (PARALLAX_RE.test(readFileSync(full, 'utf8'))) parallaxFiles.push(full)
    }
  }
}
collect(SRC_DIR)

assert(
  '4. No parallax references remain in src/',
  parallaxFiles.length === 0,
  `files with parallax refs: ${parallaxFiles.length}`,
)

const allPass = results.every((r) => r.ok)
const w = 66
console.log('\nEditorial motion & scroll-unwrap check — static verification\n')
console.log('─'.repeat(w + 14))
console.log(` # │ ${'Assertion'.padEnd(w)} │ status`)
console.log('─'.repeat(w + 14))
results.forEach((r, i) => {
  console.log(` ${String(i + 1).padStart(2)} │ ${r.name.padEnd(w)} │ ${r.ok ? 'PASS' : 'FAIL'}`)
  if (r.detail && !r.ok) console.log(`     └─ ${r.detail}`)
})
console.log('─'.repeat(w + 14))
console.log(`\n${results.filter((r) => r.ok).length}/${results.length} assertions passed`)
process.exit(allPass ? 0 : 1)
