import { readFile, stat } from 'node:fs/promises'
import { resolve } from 'node:path'

const distDir = resolve('dist')
const html = await readFile(resolve(distDir, 'index.html'), 'utf8')
const failures = []
const check = (condition, message) => {
  if (!condition) failures.push(message)
}

check(!html.includes('<div id="root"></div>'), 'index.html was not prerendered.')
check((html.match(/<h1\b/g) ?? []).length === 1, 'Prerendered HTML must contain exactly one h1.')
check(html.includes('id="hero-title"'), 'Hero title element is missing.')
check(html.includes('<link rel="canonical" href="https://kankala.net/"'), 'Canonical URL is missing or incorrect.')
check(html.includes('<title>Kankala Tech | 서버 운영·인프라 관리</title>'), 'Search title is missing or incorrect.')
check(html.includes('name="description"'), 'Meta description is missing.')
check(html.includes('<meta property="og:title" content="Kankala Tech | 서버 운영·인프라 관리"'), 'Open Graph title is inconsistent.')
check(html.includes('<meta property="og:url" content="https://kankala.net/"'), 'Open Graph URL is inconsistent.')
check(html.includes('<meta property="og:image:alt"'), 'Open Graph image alt is missing.')
check(html.includes('<meta name="twitter:image:alt"'), 'Twitter image alt is missing.')
check(html.includes('id="approach"'), 'Approach section is missing.')
check(html.includes('id="services"'), 'Services section is missing.')
check(html.includes('id="contact"'), 'Contact section is missing.')

const structuredData = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
check(structuredData.length === 1, 'Prerendered HTML must contain exactly one structured-data block.')
for (const match of structuredData) {
  try {
    const schema = JSON.parse(match[1])
    check(schema['@type'] === 'Organization', 'Structured data must describe an Organization.')
    check(schema.url === 'https://kankala.net/', 'Structured-data URL must match the canonical URL.')
    check(schema.name === 'Kankala Tech', 'Structured-data name must match.')
  } catch {
    failures.push('Structured data is not valid JSON.')
  }
}

const localPaths = new Set()
for (const match of html.matchAll(/(?:src|href)="(\/[^"]+)"/g)) {
  if (!match[1].startsWith('/#') && match[1] !== '/') localPaths.add(match[1].split('#')[0].split('?')[0])
}

for (const localPath of localPaths) {
  try {
    await stat(resolve(distDir, localPath.slice(1)))
  } catch {
    failures.push(`Referenced asset is missing: ${localPath}`)
  }
}

const requiredAssets = ['favicon.svg', 'og-image.svg', 'robots.txt', 'sitemap.xml']
for (const asset of requiredAssets) {
  try {
    const metadata = await stat(resolve(distDir, asset))
    check(metadata.size > 0, `Asset is empty: ${asset}`)
  } catch {
    failures.push(`Required asset is missing: ${asset}`)
  }
}

const robots = await readFile(resolve(distDir, 'robots.txt'), 'utf8')
const sitemap = await readFile(resolve(distDir, 'sitemap.xml'), 'utf8')
check(robots.includes('Sitemap: https://kankala.net/sitemap.xml'), 'robots.txt must declare the sitemap.')
check(sitemap.includes('<loc>https://kankala.net/</loc>'), 'sitemap.xml must contain the canonical home URL.')
check(sitemap.includes('<lastmod>'), 'sitemap.xml must include a lastmod value.')

const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1])
check(new Set(ids).size === ids.length, 'Prerendered HTML contains duplicate IDs.')

if (failures.length) throw new Error(`Build validation failed:\n- ${failures.join('\n- ')}`)
console.log(`Validated prerendered content, ${localPaths.size} referenced assets, metadata, structured data, and crawler files.`)
