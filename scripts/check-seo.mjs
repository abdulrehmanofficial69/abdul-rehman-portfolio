// Local SEO smoke check. Run: npm run check  (after npm run build)
// Checks the built dist/ output, not the source.
import { readFileSync, readdirSync, existsSync } from 'node:fs'
const dist = new URL('../dist/', import.meta.url).pathname
let fail = 0
const check = (name, ok, detail='') => { console.log((ok?'PASS':'FAIL')+'  '+name+(detail?' — '+detail:'')); if(!ok) fail++ }
const pages = ['index.html','about.html','services.html','projects.html','experience.html','contact.html']
for (const p of pages) {
  const html = readFileSync(dist+p, 'utf8')
  const h1 = (html.match(/<h1[\s>]/g)||[]).length
  check(p+': exactly one <h1>', h1===1, h1+' found')
  check(p+': no noindex', !/noindex/i.test(html))
  check(p+': canonical present', /rel="canonical" href="https:\/\/[^"]+"/.test(html))
  check(p+': title present', /<title>[^<]{10,}<\/title>/.test(html))
  check(p+': meta description present', /<meta name="description" content="[^"]{30,}"/.test(html))
  check(p+': og:image present', /property="og:image" content="https:\/\/[^"]+"/.test(html))
  check(p+': JSON-LD present', /application\/ld\+json/.test(html))
  const imgs = [...html.matchAll(/<img[^>]*>/g)].map(m=>m[0])
  check(p+': every <img> has alt + width/height', imgs.every(i=>/alt="/.test(i)&&/width="/.test(i)&&/height="/.test(i)), imgs.length+' imgs')
  check(p+': no linear/radial-gradient in inline HTML', !/gradient\(/i.test(html))
}
const css = readFileSync(dist+'assets/'+readdirSync(dist+'assets').find(f=>f.endsWith('.css')), 'utf8')
check('CSS: no gradients', !/gradient\(/i.test(css))
check('sitemap.xml exists + valid XML shape', existsSync(dist+'sitemap.xml') && readFileSync(dist+'sitemap.xml','utf8').includes('<urlset'))
check('robots.txt exists + Sitemap line', existsSync(dist+'robots.txt') && readFileSync(dist+'robots.txt','utf8').includes('Sitemap: https://'))
check('llms.txt exists', existsSync(dist+'llms.txt'))
check('og-image exists', existsSync(dist+'images/og-image.jpg'))
check('portrait WebP exists', existsSync(dist+'images/abdul-rehman-portrait.webp'))
console.log(fail===0 ? '\nAll checks passed.' : `\n${fail} check(s) FAILED.`)
process.exit(fail===0?0:1)
