import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DIST = path.join(ROOT, 'dist')
const errors = []

function fail(message) {
  errors.push(message)
}

function assertFile(relPath) {
  const fullPath = path.join(DIST, relPath)
  if (!fs.existsSync(fullPath)) {
    fail(`Missing built file: dist/${relPath}`)
    return null
  }
  const stat = fs.statSync(fullPath)
  if (stat.size === 0) {
    fail(`Empty built file: dist/${relPath}`)
    return null
  }
  return fullPath
}

// 1. Required built files
const indexHtmlPath = assertFile('index.html')
const robotsPath = assertFile('robots.txt')
const sitemapPath = assertFile('sitemap.xml')
assertFile('og-image.png')
assertFile('favicon.svg')
assertFile('favicon.ico')
assertFile('apple-touch-icon.png')

// 2. robots.txt checks
if (robotsPath) {
  const robots = fs.readFileSync(robotsPath, 'utf8')
  if (!/User-agent:\s*\*/i.test(robots) || !/Allow:\s*\//i.test(robots)) {
    fail('dist/robots.txt must allow crawling (User-agent: * / Allow: /)')
  }
  if (!/Sitemap:\s*https:\/\/aphorms\.casa\/sitemap\.xml/i.test(robots)) {
    fail('dist/robots.txt must reference Sitemap: https://aphorms.casa/sitemap.xml')
  }
}

// 3. sitemap.xml checks
if (sitemapPath) {
  const sitemap = fs.readFileSync(sitemapPath, 'utf8').trim()
  if (!sitemap.startsWith('<?xml') || !sitemap.includes('<urlset') || !sitemap.endsWith('</urlset>')) {
    fail('dist/sitemap.xml is not a valid XML urlset document')
  }
  if (!sitemap.includes('<loc>https://aphorms.casa/</loc>')) {
    fail('dist/sitemap.xml must contain <loc>https://aphorms.casa/</loc>')
  }
  if (!/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(sitemap)) {
    fail('dist/sitemap.xml must contain a valid YYYY-MM-DD <lastmod>')
  }
}

// 4. dist/index.html metadata, JSON-LD, and H1 checks
if (indexHtmlPath) {
  const html = fs.readFileSync(indexHtmlPath, 'utf8')

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i)
  if (!titleMatch || !titleMatch[1].trim()) {
    fail('dist/index.html is missing a non-empty <title>')
  }

  const requiredPatterns = [
    ['meta description', /<meta\s+[^>]*name="description"\s+[^>]*content="[^"]+"/i],
    ['canonical link', /<link\s+[^>]*rel="canonical"\s+[^>]*href="https:\/\/aphorms\.casa\/"/i],
    ['og:title', /<meta\s+[^>]*property="og:title"\s+[^>]*content="[^"]+"/i],
    ['og:image', /<meta\s+[^>]*property="og:image"\s+[^>]*content="https:\/\/aphorms\.casa\/og-image\.png"/i],
    ['twitter:card', /<meta\s+[^>]*name="twitter:card"\s+[^>]*content="summary_large_image"/i],
    ['favicon.svg', /<link\s+[^>]*rel="icon"[^>]*href="\/favicon\.svg"/i],
    ['favicon.ico', /<link\s+[^>]*rel="icon"[^>]*href="\/favicon\.ico"/i],
    ['apple-touch-icon', /<link\s+[^>]*rel="apple-touch-icon"[^>]*href="\/apple-touch-icon\.png"/i],
    ['<h1> fallback', /<h1[\s>]/i],
  ]

  for (const [label, regex] of requiredPatterns) {
    if (!regex.test(html)) {
      fail(`dist/index.html is missing ${label}`)
    }
  }

  const ldMatch = html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i)
  if (!ldMatch) {
    fail('dist/index.html is missing application/ld+json script')
  } else {
    try {
      const schema = JSON.parse(ldMatch[1])
      if (schema['@type'] !== 'SoftwareApplication' || schema.name !== 'Aphorms') {
        fail('JSON-LD must define SoftwareApplication with name "Aphorms"')
      }
    } catch (err) {
      fail(`Invalid JSON-LD in dist/index.html: ${err.message}`)
    }
  }
}

// 5. Confirm Hero renders an <h1> in source
const heroPath = path.join(ROOT, 'src', 'sections', 'Hero.tsx')
if (!fs.existsSync(heroPath) || !/<h1[\s>]/.test(fs.readFileSync(heroPath, 'utf8'))) {
  fail('src/sections/Hero.tsx must render an <h1> element')
}

if (errors.length > 0) {
  console.error('SEO check failed:')
  for (const err of errors) {
    console.error(`  - ${err}`)
  }
  process.exit(1)
}

console.log('PASS: SEO guardrail verified dist/index.html, dist/robots.txt, dist/sitemap.xml, og-image.png, and favicons.')
