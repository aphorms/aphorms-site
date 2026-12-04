// scripts/check-scroll-unroll.mjs
//
// Static check for the Royal Scroll "scroll-unroll" reveal (task 11.3).
// Parses src/styles/global.css (no browser, no DOM, no network) and asserts
// the reveal behaves as one orchestrated unroll: hairline draws first, then
// content rises after the hairline completes, with consistent timing down the
// page, fully static under prefers-reduced-motion: reduce, and no parallax
// leftovers from phase 10.
//
// Run: node scripts/check-scroll-unroll.mjs   (exit 0 = all pass, 1 = any fail)

import { readFileSync, readdirSync, statSync } from 'node:fs';

const ROOT = new URL('.', import.meta.url).pathname;
const CSS_PATH = `${ROOT}/../src/styles/global.css`;
const SRC_DIR = `${ROOT}/../src`;

const css = readFileSync(CSS_PATH, 'utf8');

/* ------------------------------------------------------------------ */
/* Tiny CSS block splitter                                            */
/* Returns top-level blocks: { media: string|null, text: string }     */
/* ------------------------------------------------------------------ */
function topLevelBlocks(source) {
  const blocks = [];
  let depth = 0;
  let blockStart = -1;
  let media = null;
  let i = 0;

  while (i < source.length) {
    const ch = source[i];
    const next = source[i + 1];

    if (ch === '/' && next === '/') {
      // line comment
      const end = source.indexOf('\n', i);
      i = end === -1 ? source.length : end + 1;
      continue;
    }
    if (ch === '/' && next === '*') {
      // block comment
      const end = source.indexOf('*/', i + 2);
      i = end === -1 ? source.length : end + 2;
      continue;
    }
    if (ch === '{') {
      if (depth === 0) {
        // capture any @media that precedes this block (look back on the line)
        const lineStart = source.lastIndexOf('\n', blockStart === -1 ? i : blockStart);
        const seg = source.slice(Math.max(0, i - 200), i);
        const m = seg.match(/@media\s*\(([^)]*)\)/);
        media = m ? m[1] : null;
        blockStart = i;
      }
      depth++;
    } else if (ch === '}') {
      depth--;
      if (depth === 0 && blockStart !== -1) {
        blocks.push({ media, text: source.slice(blockStart, i + 1) });
        media = null;
        blockStart = -1;
      }
    }
    i++;
  }
  return blocks;
}

const blocks = topLevelBlocks(css);
const blockFor = (kw) =>
  blocks.find((b) => b.media && b.media.includes(kw))?.text ?? '';
const npBlock = blockFor('prefers-reduced-motion: no-preference');
const reduceBlock = blockFor('prefers-reduced-motion: reduce');

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */
// Inner declaration list of the first rule whose selector contains `sel`.
function ruleInner(source, sel) {
  const idx = source.indexOf(sel);
  if (idx === -1) return null;
  const brace = source.indexOf('{', idx);
  if (brace === -1) return null;
  let depth = 1;
  let j = brace + 1;
  while (j < source.length && depth > 0) {
    if (source[j] === '{') depth++;
    else if (source[j] === '}') depth--;
    j++;
  }
  return source.slice(brace + 1, j - 1);
}

function decl(inner, prop) {
  if (!inner) return null;
  const m = inner.match(new RegExp(`${prop}\\s*:\\s*([^;!]+)`, 'i'));
  return m ? m[1].trim() : null;
}

const TIME_RE = /(\d+(?:\.\d+)?)(ms|s)/g;
function timeValues(str) {
  const vals = [];
  let m;
  while ((m = TIME_RE.exec(str))) vals.push(Number(m[1]) * (m[2] === 's' ? 1000 : 1));
  return vals;
}

// All time literals in a transition shorthand value (e.g. "opacity 650ms ease 150ms")
// -> [duration, delay] when delay present, else [duration].
function transitionParts(transitionValue) {
  if (!transitionValue) return [];
  return transitionValue.split(',').map((part) => timeValues(part));
}

const results = [];
function assert(name, ok, detail) {
  results.push({ name, ok, detail: detail ?? '' });
}

/* -------- 1. Hairline draws first: no delay -------- */
const hairlineRule = ruleInner(npBlock, '[data-reveal] {');
const hairlineTransition = decl(hairlineRule, 'transition');
const hairlineTimes = timeValues(hairlineTransition ?? '');
const hairlineDelayDecl = decl(hairlineRule, 'transition-delay');
const hairlineDelay = hairlineDelayDecl ? timeValues(hairlineDelayDecl)[0] : 0;
const hairlineDuration = hairlineTimes[0] ?? 0;
// A delay would appear as a second time literal in the shorthand (e.g.
// "background-size 600ms ease 150ms") or as a transition-delay declaration.
const hairlineHasDelay =
  hairlineTimes.length > 1 || (hairlineDelayDecl && hairlineDelay > 0);

assert(
  '1. Hairline transition has NO delay (draws first)',
  !hairlineHasDelay && hairlineDuration > 0,
  `hairline transition="${hairlineTransition ?? 'MISSING'}" ` +
    `durations=${hairlineTimes.join(', ')}ms delayDecl="${hairlineDelayDecl ?? 'none'}"`
);

/* -------- 2. Container starts AFTER hairline completes -------- */
const containerRule = ruleInner(npBlock, '[data-reveal] > .container {');
const containerTransition = decl(containerRule, 'transition');
const parts = transitionParts(containerTransition);
// container delay = second time literal of each part (0 if absent)
const containerDelays = parts.map((p) => (p.length > 1 ? p[1] : 0));
const containerMaxDelay = Math.max(...containerDelays, 0);

assert(
  '2. Container transition starts after hairline completes (delay >= hairline duration)',
  containerMaxDelay >= hairlineDuration && hairlineDuration > 0,
  `hairline duration=${hairlineDuration}ms ` +
    `container delays=${containerDelays.join(', ')}ms max=${containerMaxDelay}ms ` +
    `transition="${containerTransition ?? 'MISSING'}"`
);

/* -------- 3. Consistent timing, not staggered per-section -------- */
// Exactly one container reveal rule; no nth-child/nth-of-type stagger selectors;
// no calc()-based delays.
const containerRuleCount = (npBlock.match(/\[data-reveal\]\s*>\s*\.container\s*\{/g) || [])
  .length;
const staggerSelectors = npBlock.match(
  /(nth-child|nth-of-type|nth-last-child)[^{]*\{/g
);
const calcDelays = (npBlock.match(/transition[^;]*delay[^;]*calc\(/gi) || []).length;

assert(
  '3. Consistent timing across all sections (single rule, no per-section stagger)',
  containerRuleCount === 1 &&
    !staggerSelectors &&
    calcDelays === 0,
  `container rules=${containerRuleCount} ` +
    `stagger selectors=${staggerSelectors ? staggerSelectors.length : 0} ` +
    `calc delays=${calcDelays}`
);

/* -------- 4. Reduced motion: no trapped opacity:0 on containers -------- */
// The hide (opacity: 0 / translateY) must only live inside no-preference.
// Under reduce, no rule may keep reveal containers at opacity: 0.


// The hide (opacity: 0 / translateY) must only live inside no-preference.
// Under reduce, no rule may keep reveal containers at opacity: 0.
// Check each top-level block: only the no-preference block may hide reveal
// containers; global and reduce blocks must not.
const globalBlock = blocks.find((b) => b.media === null)?.text ?? '';

function hidesRevealContainers(blockText) {
  const rule = ruleInner(blockText, '[data-reveal] > .container {');
  if (!rule) return false;
  const opacity = decl(rule, 'opacity');
  const visibility = decl(rule, 'visibility');
  return opacity === '0' || visibility === 'hidden' || opacity === 'hidden';
}

const reduceHidesContainers = hidesRevealContainers(reduceBlock);
const globalHidesContainers = hidesRevealContainers(globalBlock);

assert(
  '4a. opacity:0 hide is scoped to prefers-reduced-motion: no-preference (not reduce/global)',
  !reduceHidesContainers && !globalHidesContainers,
  `reduce hides containers=${reduceHidesContainers} global hides containers=${globalHidesContainers}`
);

// Under reduce, containers should be fully visible (natural opacity), i.e. the
// no-preference hide rule must not leak into reduce. Also confirm reduce block
// does not re-impose a reveal transition that could trap state.
const reduceReveals = reduceBlock.includes('transition') && reduceBlock.includes('[data-reveal]');
assert(
  '4b. No reveal transition/opacity trap inside prefers-reduced-motion: reduce',
  !reduceReveals,
  `reduce block contains reveal transition=${reduceReveals}`
);

/* -------- 5. No parallax references remain (task 11.2 done) -------- */
const PARALLAX_RE = /data-parallax|useParallax|parallax/i;
let parallaxFiles = [];
try {
  function collect(dir) {
    let found = [];
    for (const name of readdirSync(dir)) {
      const full = `${dir}/${name}`;
      const st = statSync(full);
      if (st.isDirectory()) found = found.concat(collect(full));
      else if (/\.(ts|tsx|js|mjs|css)$/.test(name)) {
        const content = readFileSync(full, 'utf8');
        if (PARALLAX_RE.test(content)) found.push(full);
      }
    }
    return found;
  }
  parallaxFiles = collect(SRC_DIR);
} catch (e) {
  parallaxFiles = [`ERROR walking ${SRC_DIR}: ${e.message}`];
}

assert(
  '5. No parallax references remain in src/',
  parallaxFiles.length === 0,
  `files with parallax refs: ${parallaxFiles.length} ` +
    (parallaxFiles.length ? parallaxFiles.join(', ') : 'none')
);

/* ------------------------------------------------------------------ */
/* Report                                                             */
/* ------------------------------------------------------------------ */
const allPass = results.every((r) => r.ok);
const w = 62;
console.log('\nScroll-unroll reveal check (task 11.3) — static parse of src/styles/global.css\n');
console.log('─'.repeat(w + 14));
console.log(` # │ ${'Assertion'.padEnd(w)} │ status`);
console.log('─'.repeat(w + 14));
let n = 0;
for (const r of results) {
  n++;
  console.log(
    ` ${String(n).padStart(2)} │ ${r.name.padEnd(w)} │ ${r.ok ? 'PASS' : 'FAIL'}`
  );
  if (r.detail) console.log(`     └─ ${r.detail}`);
}
console.log('─'.repeat(w + 14));
console.log(`\n${results.filter((r) => r.ok).length}/${results.length} assertions passed`);
if (!allPass) {
  console.log('\nRED phase: at least one assertion failed for the right reason —');
  console.log('the reveal is not yet a sequential unroll (container delay < hairline duration).');
  process.exitCode = 1;
} else {
  console.log('\nGREEN: the reveal is an orchestrated unroll (hairline first, then content).');
}
