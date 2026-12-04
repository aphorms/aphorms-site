// scripts/check-scroll-edge-motifs.mjs
//
// Static check for Royal Scroll plan task 11.4 — section edge motifs.
//
// Asserts, purely by parsing src/styles (no browser, no DOM, no network):
//  1. Hairline rule present: an imperial-plum hairline (var(--primary) /
//     #26042f) sits at each section's top edge — a border-top or a
//     background-image drawn at top — OR the shared reveal hairline (--rule)
//     is imperial plum.
//  2. Wax-seal / thread motif: each section CSS file or a shared CSS block
//     has a motif element / pseudo-element (::before / ::after or a
//     seal | thread | motif | wax class) that is flat — no box-shadow, no
//     filter blur, no gradient background-image.
//  3. No external parchment / grain / paper texture assets: background-image
//     url() references to parchment/grain/paper textures return nothing.
//  4. All 7 sections have the motif: motif occurrences across the 7 section
//     CSS files >= 7, or one shared rule covering every section.
//  5. Build clean: `npm run build` exits 0.
//
// Run: node scripts/check-scroll-edge-motifs.mjs   (exit 0 = all pass)
//
// Intended to fail against current code (no imperial-plum hairline, no
// motifs at all) and pass once 11.4 is implemented.

import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

const ROOT = new URL('.', import.meta.url).pathname;
const SRC = `${ROOT}/../src`;
const GLOBAL_CSS = `${SRC}/styles/global.css`;
const SECTION_CSS = [
  'Hero', 'Tenets', 'Pillars', 'Anatomy', 'DualRitual', 'Sandbox', 'Invitation',
].map((name) => `${SRC}/sections/${name}.css`);

// Section class names as written in the .tsx files (DualRitual -> .ritual,
// Invitation -> .invite).
const SECTION_CLASS = {
  Hero: 'hero',
  Tenets: 'tenets',
  Pillars: 'pillars',
  Anatomy: 'anatomy',
  DualRitual: 'ritual',
  Sandbox: 'sandbox',
  Invitation: 'invite',
};

const results = [];
function assert(name, ok, detail) {
  results.push({ name, ok: !!ok, detail: detail ?? '' });
}

function stripComments(source) {
  return source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
}

function collapse(source) {
  return stripComments(source).replace(/\s+/g, ' ').trim();
}

function readText(p) {
  try {
    return readFileSync(p, 'utf8');
  } catch (_) {
    return '';
  }
}

/* ------------------------------------------------------------------ */
/* Motif detection                                                    */
/* A motif rule = selector uses ::before / ::after OR a seal/thread/
   motif/wax class. A flat motif has no box-shadow, no filter, and no
   linear/radial-gradient background-image. The universal * reset
   (*, *::before, *::after) is explicitly excluded.                       */
/* ------------------------------------------------------------------ */
// Selector portion cannot cross { or }, and must not be the universal *.
const MOTIF_RULE_RE = /([^{}]*?(?:::(?:before|after)|\.[A-Za-z]*(?:seal|thread|motif|wax)[A-Za-z]*))\s*\{([^}]*)\}/gi;

function isFlat(inner) {
  return !/box-shadow/i.test(inner) && !/filter\s*:/i.test(inner) &&
    !/(?:linear|radial)-gradient\s*\(/i.test(inner);
}

function motifRules(css) {
  const out = [];
  let m;
  while ((m = MOTIF_RULE_RE.exec(css)) !== null) {
    const selector = m[1].trim();
    // Skip the universal reset and any selector that only targets *.
    if (/\*\s*(,|$)/.test(selector) || /^\s*\*(\s*,\s*\*)*\s*$/.test(selector)) continue;
    out.push({ selector, inner: m[2].trim() });
  }
  return out;
}

function flatMotifs(css) {
  return motifRules(css).filter((r) => isFlat(r.inner));
}

function matchesSelector(selector, sectionClass) {
  const s = selector.toLowerCase();
  if (s.includes(`.${sectionClass}`)) return true;
  // [data-reveal] covers every section except Hero (Hero has no data-reveal)
  if (s.includes('[data-reveal]') && sectionClass !== 'hero') return true;
  return false;
}

/* ------------------------------------------------------------------ */
/* Assertion 1 — imperial-plum hairline at section top edges           */
/* A hairline is border-top in plum, or a background(-image) drawn as a
   linear-gradient in plum, or the shared reveal hairline token --rule
   set to imperial plum. Solid background: fills (section / card grounds)
   do NOT count as a hairline.                                          */
/* ------------------------------------------------------------------ */
const HAIRLINE_RE = /(?:border-top|background(?:-image)?)\s*:[^;]*linear-gradient\s*\([^;]*(?:var\(--primary\)|#26042f|26042f)|border-top\s*:[^;]*(?:var\(--primary\)|#26042f|26042f)/gi;
const RULE_TOKEN_RE = /--rule\s*:[^;]*(?:var\(--primary\)|#26042f|26042f)/gi;

const allCss = [GLOBAL_CSS, ...SECTION_CSS].map((p) => ({ path: p, css: collapse(readText(p)) }));

let hairlineMatches = 0;
const hairlineDetail = [];
for (const { path, css } of allCss) {
  const rel = path.replace(`${ROOT}/`, '');
  let m;
  while ((m = HAIRLINE_RE.exec(css)) !== null) {
    hairlineMatches += 1;
    hairlineDetail.push(`${rel}: ${m[0]}`);
  }
  while ((m = RULE_TOKEN_RE.exec(css)) !== null) {
    hairlineMatches += 1;
    hairlineDetail.push(`${rel}: ${m[0]}`);
  }
}

assert(
  '1. Imperial-plum hairline at section top edges (var(--primary)/#26042f, or --rule is plum)',
  hairlineMatches > 0,
  `matches=${hairlineMatches}\n     ${hairlineDetail.length ? hairlineDetail.join('\n     ') : 'none — reveal hairline --rule = rgb(117 107 116 / 35%) (muted gray, not imperial plum)'}`
);

/* ------------------------------------------------------------------ */
/* Assertion 2 — flat wax-seal / thread motif exists                   */
/* ------------------------------------------------------------------ */
let flatMotifTotal = 0;
const flatMotifDetail = [];
for (const { path, css } of allCss) {
  const rel = path.replace(`${ROOT}/`, '');
  for (const r of flatMotifs(css)) {
    flatMotifTotal += 1;
    flatMotifDetail.push(`${rel}: ${r.selector} { ... }`);
  }
}

assert(
  '2. Flat wax-seal / thread motif present (no box-shadow / filter blur / gradient)',
  flatMotifTotal > 0,
  `flat motifs=${flatMotifTotal}\n     ${flatMotifDetail.length ? flatMotifDetail.join('\n     ') : 'none — no ::before/::after or seal/thread/motif/wax rules in any section CSS or global.css'}`
);

/* ------------------------------------------------------------------ */
/* Assertion 3 — no external parchment / grain / paper textures        */
/* ------------------------------------------------------------------ */
const TEXTURE_URL_RE = /background(?:-image)?\s*:[^;]*url\s*\(\s*([^)]*)\s*\)/gi;
let textureFlags = 0;
for (const { path, css } of allCss) {
  const rel = path.replace(`${ROOT}/`, '');
  let m;
  while ((m = TEXTURE_URL_RE.exec(css)) !== null) {
    const url = m[1].replace(/^['"]|['"]$/g, '');
    if (/parchment|grain|paper|texture/i.test(url) || /^https?:\/\//i.test(url)) {
      textureFlags += 1;
    }
  }
}

assert(
  '3. No external parchment / grain / paper texture background-image urls',
  textureFlags === 0,
  `flagged=${textureFlags}`
);

/* ------------------------------------------------------------------ */
/* Assertion 4 — all 7 sections covered by the motif                   */
/* ------------------------------------------------------------------ */
const covered = new Set();
for (const { path, css } of allCss) {
  const isGlobal = path === GLOBAL_CSS;
  for (const r of flatMotifs(css)) {
    if (isGlobal) {
      // A shared rule covers any section whose class appears in its selector,
      // plus all [data-reveal] sections.
      for (const [name, cls] of Object.entries(SECTION_CLASS)) {
        if (matchesSelector(r.selector, cls)) covered.add(name);
      }
    } else {
      // The section's own CSS file: infer section from the file name.
      const name = Object.keys(SECTION_CLASS).find((n) => path.includes(`${n}.css`));
      if (name) covered.add(name);
    }
  }
}

assert(
  '4. All 7 sections have the motif (>= 7 occurrences, or one shared rule covering every section)',
  covered.size === 7 || flatMotifTotal >= 7,
  `covered=${Array.from(covered).sort().join(', ')} (${covered.size}/7) flat motifs=${flatMotifTotal}`
);

/* ------------------------------------------------------------------ */
/* Assertion 5 — build clean                                           */
/* ------------------------------------------------------------------ */
let buildOk = false;
let buildDetail = '';
try {
  execSync('npm run build', { cwd: ROOT, encoding: 'utf8', maxBuffer: 12 * 1024 * 1024, timeout: 180000 });
  buildOk = true;
  buildDetail = 'exit 0';
} catch (e) {
  buildOk = false;
  const tail = (s) => (s ? String(s).trim().slice(-600) : '');
  buildDetail = `exit ${e.status}\n${tail(e.stdout)}${tail(e.stderr)}`;
}

assert('5. Build clean: npm run build exits 0', buildOk, buildDetail);

/* ------------------------------------------------------------------ */
/* Report                                                             */
/* ------------------------------------------------------------------ */
const allPass = results.every((r) => r.ok);
const w = 64;
console.log('\nScroll edge motifs check (task 11.4) — static parse of src/styles\n');
console.log('─'.repeat(w + 14));
console.log(` # │ ${'Assertion'.padEnd(w)} │ status`);
console.log('─'.repeat(w + 14));
let n = 0;
for (const r of results) {
  n += 1;
  console.log(` ${String(n).padStart(2)} │ ${r.name.padEnd(w)} │ ${r.ok ? 'PASS' : 'FAIL'}`);
  if (r.detail) console.log(`     └─ ${r.detail}`);
}
console.log('─'.repeat(w + 14));
console.log(`\n${results.filter((r) => r.ok).length}/${results.length} assertions passed`);

if (!allPass) {
  console.log('\nRED phase: at least one assertion failed for the right reason —');
  console.log('no imperial-plum hairline and no wax-seal/thread motifs exist yet.');
  process.exitCode = 1;
} else {
  console.log('\nGREEN: imperial-plum hairline + flat motifs cover all 7 sections; build clean.');
}
process.exit(allPass ? 0 : 1);
