# Abdul Rehman — Portfolio

Personal portfolio for **Abdul Rehman — Accountant, Digital Marketer & Safety Supervisor** (Abbottabad, Pakistan).

Rebuilt from the verified reference site **https://abdulrehman-hub.lovable.app/** (checked 3 Dec 2026) as a clean, production-grade static site — no framework, no gradients, no tracking, no invented facts.

- **Live (after deploy):** https://abdul-rehman-portfolio-blush.vercel.app/ — *placeholder domain, see “Set your real domain” below*
- **Previous version:** https://abdulrehman-hub.lovable.app/
- **Contact:** janirehman3@gmail.com · +92 345 0690344 · [LinkedIn](https://www.linkedin.com/in/abdul-rehman-559a7025b/)

## What is in here

| Page | Slug | Purpose |
| --- | --- | --- |
| Home | `/` | Hero, services preview, projects preview, experience preview |
| About | `/about` | Bio, languages, full education timeline |
| Services | `/services` | All 7 services with deliverables |
| Projects | `/projects` | Noor Perfumes, ASRA Rent A Car, Echelon |
| Experience | `/experience` | Full timeline + certifications |
| Contact | `/contact` | Contact details + FormSubmit form to janirehman3@gmail.com |

## Tech — deliberately boring, on purpose

- **Vite 6, vanilla HTML + CSS + ~30 lines of JS.** No React, no webfonts, no analytics. The whole home page is ~12 KB HTML, 7.4 KB CSS, 1.4 KB JS.
- **Design:** solid navy `#142a3f`, solid teal `#0e7c6b`, paper `#f6f4ef`, 1px borders. **Zero gradients** — no `linear-gradient`, `radial-gradient`, mesh or glow anywhere. Verified by `npm run check`.
- **Images:** portrait optimised from 2.0 MB PNG to 37 KB WebP (800w) + 13 KB (400w), `srcset` + explicit `width`/`height`; OG image 1200×630 solid navy, 68 KB; project images are solid-colour title cards (19–23 KB), not fake screenshots.

## Folder structure

```
.
├── index.html  about.html  services.html  projects.html  experience.html  contact.html
├── src/
│   ├── styles.css        # single stylesheet, mobile-first, no gradients
│   └── main.js           # nav toggle, active link, footer year only
├── public/
│   ├── sitemap.xml       # served at /sitemap.xml
│   ├── robots.txt        # served at /robots.txt, points at the sitemap
│   ├── llms.txt          # served at /llms.txt, for AI crawlers
│   ├── favicon.svg
│   └── images/           # portrait WebP, og-image.jpg, 3 project images
├── scripts/check-seo.mjs # local SEO smoke check (see below)
├── vite.config.js        # multi-page build, public/ copied to dist/
├── vercel.json           # Vite build, cleanUrls, .html → clean slug redirects, security headers
├── .gitignore  .env.example
└── SEO-CHECKLIST.md      # the 20 items: what is done in code vs. what needs you
```

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173 — note: /about works as /about.html in dev; Vercel serves the clean slug
npm run build    # outputs to dist/
npm run preview  # serves dist/ locally
npm run check    # SEO smoke check on dist/ — 60 checks, must all pass
```

## Set your real domain (do this first after deploy)

The placeholder `https://abdul-rehman-portfolio-blush.vercel.app` is used in **canonicals, Open Graph, JSON-LD, `public/sitemap.xml`, `public/robots.txt`, `public/llms.txt`, `.env.example` and the contact-form `_next` URL**. After Vercel gives you the real URL (or you add a custom domain), replace it everywhere:

```bash
# from the project root — replace with your real URL, no trailing slash
grep -rl "abdulrehman-portfolio.vercel.app" --include="*.html" --include="*.xml" --include="*.txt" --include="*.md" . | grep -v node_modules | grep -v dist
# then edit those files (or: sed -i 's|https://abdul-rehman-portfolio-blush.vercel.app|https://YOUR-REAL-DOMAIN|g' <each file>)
npm run build && npm run check
```

Also update `lastmod` in `public/sitemap.xml` to the deploy date when you change content.

## GitHub — push

```bash
git init
git add .
git commit -m "Rebuild portfolio: Vite multi-page site, 20 SEO items, no gradients"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/abdul-rehman-portfolio.git
git push -u origin main
```

Replace `<YOUR-USERNAME>` with your GitHub username. If the repo already exists on GitHub, skip `git init` and clone it first, then copy these files in.

## Vercel — deploy

1. Go to **vercel.com → Add New → Project → Import** the GitHub repo above.
2. Vercel auto-detects **Vite**. Confirm: **Framework Preset: Vite · Build Command: `npm run build` · Output Directory: `dist` · Install Command: `npm install`**. These are also pinned in `vercel.json`, so the defaults are enough.
3. **Environment variables:** none required. Optionally set `SITE_URL` to your live URL — it is documentation only; canonicals are hard-coded in the HTML (see above).
4. Click **Deploy**. Vercel gives you `https://<project>.vercel.app` over HTTPS automatically.
5. Verify (see checklist): open `https://<your-url>/`, `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/about` — all must return **200**, no redirect loop.
6. Live URL is now `https://abdul-rehman-portfolio-blush.vercel.app` (set 3 Dec 2026). If the URL ever changes, repeat the domain replacement above, commit, push — Vercel redeploys automatically.
7. **Custom domain (optional):** Vercel Dashboard → Project → Settings → Domains → add your domain, follow the DNS steps, wait for SSL to show “Valid”. Then repeat the domain replacement with the custom domain as canonical.

## Search Console — after deploy

Full steps are in `SEO-CHECKLIST.md` item 19. Short version: Google Search Console → Add property (URL prefix, your exact live HTTPS URL) → verify by **HTML tag** (add the tag to every page `<head>`) or **DNS TXT** (for a custom domain) → submit `https://<your-url>/sitemap.xml` under Sitemaps → request indexing for `/`.

## Missing data — what was NOT invented

See `SEO-CHECKLIST.md` → “Missing data from abdulrehman-hub.lovable.app”. In short:

- **Project live URLs** (Noor Perfumes, ASRA Rent A Car, Echelon) — not published on the reference site, so no links are claimed. The Projects page says so plainly.
- **Real Vercel/custom domain + Search Console verification code** — only you can supply these after deploy.
- **Any other social handle** — only LinkedIn is verified. No GitHub, Instagram or X handle is claimed.
