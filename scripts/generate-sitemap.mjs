import fs from 'node:fs'
import path from 'node:path'

const SITE_URL = 'https://aphorms.casa'
const DIST_DIR = path.resolve(process.cwd(), 'dist')
const OUT_FILE = path.join(DIST_DIR, 'sitemap.xml')

const ROUTES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
]

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

const lastmod = new Date().toISOString().slice(0, 10)

const urls = ROUTES.map(({ path: routePath, changefreq, priority }) => {
  const loc = `${SITE_URL}${routePath.startsWith('/') ? routePath : `/${routePath}`}`
  return [
    '  <url>',
    `    <loc>${escapeXml(loc)}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    '  </url>',
  ].join('\n')
}).join('\n')

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  urls,
  '</urlset>',
  '',
].join('\n')

if (!fs.existsSync(DIST_DIR)) {
  console.error(`ERR: dist directory not found at ${DIST_DIR}. Run vite build first.`)
  process.exit(1)
}

fs.writeFileSync(OUT_FILE, xml, 'utf8')
console.log(`Generated ${path.relative(process.cwd(), OUT_FILE)} (${ROUTES.length} route(s), lastmod ${lastmod})`)
