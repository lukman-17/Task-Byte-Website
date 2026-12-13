// Run: npm run check  - confirms every route has a page and flags risky wording.
import fs from 'node:fs'
import path from 'node:path'
const root = path.resolve(import.meta.dirname, '..')
const config = fs.readFileSync(path.join(root, 'vite.config.js'), 'utf8')
const routes = [...config.matchAll(/\['(\/[^']*)',/g)].map((m) => m[1])
let problems = 0
for (const route of routes) {
  const file = path.join(root, route === '/' ? '' : route.slice(1), 'index.html')
  if (!fs.existsSync(file)) { console.error(`MISSING  ${route}`); problems++; continue }
  const html = fs.readFileSync(file, 'utf8')
  if (!/<h1[\s>]/.test(html)) { console.error(`NO H1    ${route}`); problems++ }
  if (/lorem ipsum|guaranteed (grade|pass)|100% success/i.test(html)) { console.error(`WORDING  ${route}`); problems++ }
}
console.log(problems ? `${problems} problem(s)` : `OK: ${routes.length} routes checked`)
process.exit(problems ? 1 : 0)
