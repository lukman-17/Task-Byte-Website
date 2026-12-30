import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'

/** Netlify sets URL to your primary domain at build time (custom domain once connected). Override locally with SITE_URL. */
const SITE = (process.env.SITE_URL || process.env.URL || 'https://taskbyteservices.netlify.app').replace(/\/$/, '')

const routes = [
  ['/', '1.0', 'weekly'],
  ['/pricing/', '0.8', 'monthly'],
  ['/faq/', '0.7', 'monthly'],
  ['/contact/', '0.9', 'monthly'],
  ['/blog/', '0.7', 'weekly'],
  ['/blog/manage-assignment-deadlines/', '0.6', 'monthly'],
  ['/blog/structure-masters-report/', '0.6', 'monthly'],
  ['/blog/presentation-that-impresses/', '0.6', 'monthly'],
  ['/services/assignment-guidance/', '0.8', 'monthly'],
  ['/services/project-support/', '0.8', 'monthly'],
  ['/services/report-writing/', '0.8', 'monthly'],
  ['/services/presentation-design/', '0.8', 'monthly'],
  ['/services/quiz-preparation/', '0.8', 'monthly'],
  ['/countries/uk/', '0.8', 'monthly'],
  ['/countries/usa/', '0.8', 'monthly'],
  ['/countries/canada/', '0.8', 'monthly'],
  ['/countries/australia/', '0.8', 'monthly'],
  ['/countries/ireland/', '0.8', 'monthly'],
  ['/legal/terms/', '0.3', 'yearly'],
  ['/legal/privacy/', '0.3', 'yearly'],
  ['/legal/academic-integrity/', '0.5', 'yearly'],
  ['/sitemap/', '0.3', 'monthly'],
]

function collectHtml(dir, files = []) {
  for (const name of fs.readdirSync(dir)) {
    if (['node_modules', 'dist', 'src', 'public', 'docs', '.git'].includes(name) || name.startsWith('.')) continue
    const full = path.join(dir, name)
    if (fs.statSync(full).isDirectory()) collectHtml(full, files)
    else if (name.endsWith('.html')) files.push(full)
  }
  return files
}

function expandHtml(html) {
  const pattern = /@@include\("([^"]+)"\)/g
  let out = html
  for (let i = 0; i < 8 && out.includes('@@include('); i += 1) {
    out = out.replace(pattern, (_, rel) => fs.readFileSync(path.resolve('src/partials', rel), 'utf8'))
  }
  return out.replaceAll('@@site', SITE)
}

function writeSeoFiles() {
  const today = new Date().toISOString().slice(0, 10)
  const urls = routes
    .map(([loc, priority, freq]) => `  <url><loc>${SITE}${loc}</loc><lastmod>${today}</lastmod><changefreq>${freq}</changefreq><priority>${priority}</priority></url>`)
    .join('\n')
  fs.mkdirSync('public', { recursive: true })
  fs.writeFileSync(
    'public/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )
  fs.writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nDisallow: /dashboard/\n\nSitemap: ${SITE}/sitemap.xml\n`)
}

function htmlPipeline() {
  return {
    name: 'task-byte-html',
    buildStart() {
      writeSeoFiles()
    },
    configureServer() {
      writeSeoFiles()
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return expandHtml(html)
      },
    },
  }
}

export default defineConfig({
  plugins: [htmlPipeline(), tailwindcss()],
  build: {
    rollupOptions: {
      input: collectHtml(process.cwd()),
    },
  },
})
