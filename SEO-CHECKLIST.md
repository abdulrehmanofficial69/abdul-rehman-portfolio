# 20-Item Technical SEO, Crawling & AI-Readiness Checklist

Verified locally 3 Dec 2026: `npm run build` succeeds, `npm run check` = **60/60 PASS**, sitemap is valid XML, all JSON-LD parses, heading order is clean on all 6 pages, and there is **no `gradient(` anywhere in `dist/`**.

Canonical base used everywhere (placeholder — replace after deploy, see README):
`https://abdul-rehman-portfolio-blush.vercel.app`

## Done in code

| # | Item | Where / how | Status |
| --- | --- | --- | --- |
| 1 | `sitemap.xml` | `public/sitemap.xml` — 6 clean URLs, `lastmod 2026-12-03`. Vite copies `public/` to `dist/`, so it serves at `/sitemap.xml`. Valid XML, verified with Python `xml.etree`. | ✅ Done |
| 2 | `robots.txt` | `public/robots.txt` — `User-agent: * / Allow: /`, plus explicit `Allow` for GPTBot, ClaudeBot, PerplexityBot, and `Sitemap: https://abdul-rehman-portfolio-blush.vercel.app/sitemap.xml`. | ✅ Done |
| 3 | No `noindex` | No `noindex` meta tag and no `X-Robots-Tag: noindex` header anywhere. `vercel.json` sets only security headers (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) — no robots header. Every page has `<meta name="robots" content="index, follow">`. `npm run check` greps for it. | ✅ Done |
| 4 | Canonical tags | Every page has its own `<link rel="canonical">`: `/`, `/about`, `/services`, `/projects`, `/experience`, `/contact`. All HTTPS, no trailing slash except home. | ✅ Done |
| 5 | Meta titles | Unique per page, e.g. home “Abdul Rehman — Accountant, Digital Marketer & Safety Supervisor \| Abbottabad, Pakistan”, About/Services/Projects/Experience/Contact each different. | ✅ Done |
| 6 | Meta descriptions | Unique, 120–160 chars, per page, in every `<head>`. | ✅ Done |
| 7 | One `<h1>` per page | Exactly one `<h1>` on each of the 6 pages — checked by `npm run check` (1 found on each). | ✅ Done |
| 8 | Heading order | `h1 → h2 → h3`, no skipped levels, verified by script on all pages (e.g. home `[1,2,2,3…]`, contact `[1,2,3,2,2,2]`). Footer headings are `h2`, never above the page `h1`. | ✅ Done |
| 9 | Alt text | Every `<img>` has meaningful `alt` + explicit `width`/`height` (portrait, 3 project images, OG via `og:image:alt`). Decorative items (favicon, CSS rules) use no `<img>`, so no fake `alt` is needed. | ✅ Done |
| 10 | Schema markup | Home: `Person` + `ProfilePage` + `WebSite` in one `@graph` (verified facts only). About: `ProfilePage`/`Person`. Services/Experience: `WebPage`/`Person`. Projects: `ItemList` of 3 `CreativeWork`s. Contact: `ContactPage`. All JSON-LD parses. | ✅ Done |
| 11 | Internal links | Header nav (6 links) + footer nav (6 links incl. `/sitemap.xml`) on every page, plus contextual links: home → About/Services/Projects/Experience/Contact, About → Experience/Contact, Services → Contact, Projects → Contact, Experience → About/Contact. | ✅ Done |
| 12 | Broken links | Every link in `dist/` was listed and checked: internal links are the 6 clean slugs + `/sitemap.xml`; external links are only the 3 verified ones — `abdulrehman-hub.lovable.app`, LinkedIn, FormSubmit. **No project live URLs are linked** because none were published — see “Missing data”. | ✅ Done in code |
| 13 | Compress images | Portrait 2.0 MB PNG → 37 KB WebP (800w) + 13 KB (400w) with `srcset`/`sizes`; OG 1200×630 JPEG 68 KB; project cards 19–23 KB JPEG. All `<img>` have explicit dimensions + `loading="lazy"` except the hero portrait (`fetchpriority="high"`). | ✅ Done |
| 14 | Core Web Vitals | No framework, no webfonts, no analytics: home is 12 KB HTML + 7.4 KB CSS + 1.4 KB JS (gzipped ~3.4 + 2.3 + 0.7 KB). **LCP:** hero image is preloaded by priority + explicit size. **CLS:** every image has width/height; no late-injected content. **INP:** ~30 lines of JS, no long tasks. Measure for real after deploy with PageSpeed Insights (see “Needs live verification”). | ✅ Done in code |
| 15 | Mobile layout | Mobile-first CSS, `overflow-x: hidden`, single-column grids ≤820px, fluid type with `clamp()`, nav collapses to a 44px Menu button, buttons/links ≥44–48px touch targets. | ✅ Done in code |
| 16 | HTTPS | Every canonical, OG URL, `og:image`, JSON-LD URL and external link uses `https://`. Vercel serves HTTPS + valid SSL automatically — verify the padlock after deploy. | ✅ Done in code |
| 17 | Clean URL slugs | `/`, `/about`, `/services`, `/projects`, `/experience`, `/contact` — lowercase, hyphen-free (single words), no query strings or IDs. `vercel.json`: `cleanUrls: true` + permanent redirects from `/about.html` → `/about` (etc.) and `/home` → `/`. | ✅ Done |
| 18 | `og:image` | Every page: `og:type`, `og:title`, `og:description`, `og:url`, `og:image` (1200×630, `og:image:width/height/alt`) + `twitter:card: summary_large_image` with matching title/description/image. Image is a real file at `/images/og-image.jpg` (solid navy, no gradient). | ✅ Done |
| 19 | Search Console | **Cannot be done in code** — needs your Google account + the live domain. Steps below. | ⏳ Needs you |
| 20 | `llms.txt` | `public/llms.txt` — who Abdul Rehman is, services, projects, experience, certifications, key URLs, and a source note stating facts come from the reference site and missing items are marked, not guessed. Serves at `/llms.txt`. | ✅ Done |

## Needs live verification (after Vercel deploy)

1. **HTTPS + 200s:** open `/`, `/about`, `/services`, `/projects`, `/experience`, `/contact`, `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/images/og-image.jpg` — all 200, all HTTPS, no redirect loop.
2. **PageSpeed Insights:** run https://pagespeed.web.dev/ on the live home URL (mobile + desktop). Target: LCP < 2.5s, INP < 200ms, CLS < 0.1. If LCP is slow, it will be the portrait — it is already 37 KB WebP, so investigate hosting, not the image.
3. **Rich Results Test:** https://search.google.com/test/rich-results — paste the live home URL, confirm the `Person` / `ProfilePage` schema is detected with no errors.
4. **OG preview:** share the live URL on LinkedIn/WhatsApp once — confirm the OG image and title render. (LinkedIn caches aggressively; use the LinkedIn Post Inspector to refresh if you change the image.)
5. **Contact form:** submit one test message from `/contact` and confirm it arrives at janirehman3@gmail.com. FormSubmit was already active on the Lovable site for this address; if it asks for activation, click the activation email once.
6. **Sitemap fetch:** in Search Console, Sitemaps → enter `sitemap.xml` → status should become “Success” (6 URLs discovered).

## 19 — Google Search Console, step by step

1. Go to https://search.google.com/search-console/ and sign in with the Google account you want to own the property (use the account that owns the site, not a throwaway).
2. Top-left property selector → **Add property** → choose **URL prefix** (not Domain, unless you own the DNS for a custom domain).
3. Enter the **exact live URL with no trailing slash**, e.g. `https://abdul-rehman-portfolio-blush.vercel.app` (or your custom domain `https://www.yourdomain.com`). Click Continue.
4. Verify ownership — pick **one**:
   - **HTML tag (easiest on Vercel):** copy the `<meta name="google-site-verification" content="…">` tag, paste it into the `<head>` of **all 6 HTML files** (right after the `description` meta), commit, push, wait for Vercel to redeploy, then click Verify. *Do not commit the tag here — only you have it.*
   - **DNS TXT (custom domain only):** add the TXT record at your DNS provider, wait for propagation, then Verify.
5. In the left menu: **Sitemaps** → enter `sitemap.xml` → Submit. Wait up to a few days for “Success / 6 discovered”.
6. **Pages → Request indexing** for `/` first, then the other 5 URLs over the next days. Indexing is Google’s decision; a clean sitemap + no `noindex` is what you control.
7. After a week, check **Pages** (why pages aren’t indexed) and **Core Web Vitals** in Search Console — fix anything it flags, starting with the largest group.

## Missing data from abdulrehman-hub.lovable.app

Everything below was **checked on the live reference site on 3 Dec 2026** and is either verified or explicitly missing. Nothing was invented to fill a gap.

### Verified — used as-is (source: live site + your own records)

- Name, roles, bio, email `janirehman3@gmail.com`, phone `+92 345 0690344`, location Abbottabad/Pakistan, LinkedIn URL, languages (Urdu Native, English Fluent), 24-hour reply promise.
- Education: BS Commerce AUST 2023 (CGPA 2.94/4.0), DIT 2021 Grade A 1007/1400, FSc 2019 GPGC No. 1, Matric 2017 Al-Rehman Academy.
- All 7 services and their bullet lists; all 3 projects with roles and tech stacks; all 5 experience entries with dates; both certifications.
- Portrait photo: your supplied file `Confident_Portrait_in_a_Navy_Three-Piece_Suit.png` (2.0 MB) — optimised, not replaced.

### Missing — fill in before (or just after) you push

| # | Missing value | Where it goes | How to fill it |
| --- | --- | --- | --- |
| 1 | **Real Vercel URL / custom domain** | Canonicals, OG, JSON-LD, `sitemap.xml`, `robots.txt`, `llms.txt`, `.env.example`, contact `_next` | Deploy, copy the URL, find-replace `https://abdul-rehman-portfolio-blush.vercel.app` everywhere (see README), rebuild + `npm run check` |
| 2 | **Project live URLs** — Noor Perfumes, ASRA Rent A Car, Echelon | `projects.html` + `llms.txt` + JSON-LD `CreativeWork.url` | Give me the 3 URLs (or “not live / client-confidential”) — I will add real links, or keep the current honest “no link claimed” note |
| 3 | **Google Search Console verification code** | `<head>` of all 6 pages | Follow item 19 above; send me the tag and I will add it, or paste it yourself |
| 4 | **Any other social profile** (GitHub, Instagram, X, YouTube) | Footer / JSON-LD `sameAs` / `llms.txt` | Only LinkedIn is verified. Send a URL only if it is yours and public |
| 5 | **CV / resume file (optional)** | A “Download CV” link on `/about` or `/contact` | Send the PDF and I will add it to `public/` with a link; do not link a CV that is not yours |
| 6 | **Sitemap `lastmod` after edits** | `public/sitemap.xml` | Update the date on any URL you change, on the day you change it |

### Deliberately NOT included

- No Google Analytics / tracking, no cookies, no newsletter, no fake testimonials, no “clients” section — none of these exist on the reference site.
- No project screenshots — the reference site has none, so solid-colour title cards are used instead of invented mockups.
- No pricing — none is published on the reference site.
