# Progress — El-Peak Studio Website & Demos

Last updated: 2027-01-01

> Picking this project up in a new chat/session? Start with `hand-off.md` (rules, state, selectors, QA baseline, work log). This file is the status summary.

## Status at a glance

| Area | State |
|------|-------|
| Main site (EN + AR, legal pages, 404) | Complete, QA passing |
| Five interactive demos | Complete, QA passing |
| Halal / Islamic content-compliance pass | Complete |
| Portfolio demo (index + 4 case studies) full audit & bug fixes | Complete |
| Launch fixes: el-peak.cloud canonicals, clean URLs, font preloads, demo/case meta, WebP images, legal factual edits, OG crops, licence file | Complete |
| Docs, licences, sources, manifest, sitemap | Up to date |
| Git / deploy | Not a git repo in this folder; deploys are made by Cloudflare Pages from the connected GitHub repo (the assistant never commits, pushes or deploys) |

Tech constraints kept throughout: plain HTML, CSS and vanilla JavaScript. No frameworks, build step, npm dependencies, backend, database, paid APIs or CDNs.

## Project snapshot

- **Hosting**: Cloudflare Pages on the custom domain **`https://el-peak.cloud/`** (GitHub repo connected to the Pages project; repo root = published directory; `_redirects` and `404.html` are honoured). Pages serves clean URLs (`/privacy`, `/demos/restaurant/`, `/demos/portfolio/work/riwaq`), which are the canonical forms; in-page links stay relative `*.html` so local previews keep working.
- **Main site**: `index.html`, `privacy.html`, `terms.html`, `404.html` and Arabic counterparts under `ar/`. Light / Dark / System appearance toggle stored in `localStorage` (`elpeak-theme`). Contact via WhatsApp and email only.
- **Demos** (English only, each with its own art direction and self-hosted fonts):
  - `demos/restaurant/` — Al-Noor Kitchen (preview order drawer, cart in `localStorage` key `alnoor-cart`)
  - `demos/portfolio/` — Omar Haddad (fictional designer; index + `work/riwaq.html`, `lumen.html`, `qamar.html`, `tidal.html`; page-memory only)
  - `demos/clinic/` — Noor Dental Clinic (two-step appointment request preview; page-memory only)
  - `demos/real-estate/` — Madaar Properties (fictional listings, gallery dialog, enquiry preview; page-memory only)
  - `demos/electronics/` — Nile Mobiles (search, sorting, preview cart in `localStorage` key `nile-cart`, demo checkout preview — never processes real payments)
- **Retired**: the contractor demo and the old portfolio case "Sawt Records" (`work/sawt.html`) are gone; `/demos/contractor/*` redirects to the real-estate demo via `_redirects`.

## Completed — compliance & content pass

- **Portfolio rebrand**: persona is the fictional **Omar Haddad** (`hello@omarhaddad.example`). Case 01 is **Riwaq Atelier** (architecture / interiors, `data-cats="brand digital"`), followed by Lumen, Qamar Editions and Tidal Ceramics. Chain: riwaq → lumen → qamar → tidal → riwaq.
- **Imagery**: all people shown are men (or no people); no women appear anywhere, including decorative images and thumbnails. Unused real-estate images removed. Portfolio final image set is 9 files (`oh-portrait`, `oh-workshop-table`, `oh-studio-desk`, `riwaq-cover`, `riwaq-model`, `riwaq-facade`, `qamar-book`, `tidal-pots`, `tidal-vase`); `oh-desk-sketch.webp` retired. Real-estate demo photos: 16; total demo photos: 59 (restaurant 15, portfolio 9, clinic 8, real-estate 16, electronics 11).
- **Content**: no alcohol, pork, gambling, tobacco/vapes, pornography, dating, riba/interest lending, or music promotion; no Quranic/sacred text or religious symbols as decoration; no fabricated halal certifications, awards, clients, metrics, credentials, testimonials or guarantees.
  - Restaurant: smoking/charcoal wording cleaned up (charcoal cooking method only; no smoking hookah section).
  - Electronics: search keyword `music` removed.
  - Clinic: placeholder name changed to "e.g. Omar Hassan".
  - Homepage EN/AR and Terms (EN/AR): persona names updated to Omar Haddad.
- **Legal**: EN and AR Privacy Policy and Terms kept equivalent and describe actual storage (`localStorage` keys `elpeak-theme`, `alnoor-cart`, `nile-cart`; page-memory demos store nothing).
- **Docs**: `README.md`, `assets/img/SOURCES.txt` (Sections 4–7), `THIRD_PARTY_LICENSES.txt` (59 files), `site.webmanifest` (references `icon-192.png` / `icon-512.png`), `sitemap.xml` reviewed (lists portfolio index; no dead links).

## Completed — launch fixes round (latest)

- **Hosting URL**: `https://el-peak.cloud/` is now the canonical base in every canonical tag, `hreflang`, `og:url`, `og:image`, `twitter:image`, JSON-LD, `robots.txt`, `sitemap.xml` and the docs. Canonicals and sitemap use Cloudflare Pages clean URLs; the 4 missing portfolio case pages were added to the sitemap. `sitemap.xml` and `robots.txt` rewritten with LF line endings. `site.webmanifest` `start_url` → `./` (was `./index.html`, which Cloudflare redirects) and description typo fixed.
- **Two broken font preloads fixed** (`demos/real-estate/index.html`, `demos/electronics/index.html`: `../../../assets/...` → `../../assets/...`; the old path 404'd on any subpath deployment — verified over HTTP before/after).
- **Social meta**: the 5 demo pages and 4 portfolio case pages now have `canonical`, `og:*` and `twitter:*`; five new 1200×630 OG crops `assets/img/og-<demo>.jpg`; the four legal pages gained `twitter:*`, `og:image:alt` and `rel="manifest"`.
- **Privacy policy brought in line with reality (EN + AR, factual only)**: §3, §11, §12, opening notice and meta description now describe Cloudflare Pages hosting (was GitHub Pages); §6 no longer says "Cloudflare CDNs" (now "third-party CDN-hosted scripts or libraries"); §5 no-JS fallback now states accurately that only `text` reaches `wa.me` (name and business type are dropped); §16 no longer mentions Google Maps/GitHub (now WhatsApp and regulatory sites such as pdpc.gov.eg). Terms untouched.
- **Images**: all 59 demo photos are now WebP; restaurant/electronics/clinic JPEGs converted (square cards resized 1024→800), heavy real-estate WebPs re-encoded, `re-townhouses.webp` regenerated from Pexels 2119713 at 1000×1334 and `re-garden-villa.webp` from Pexels 14036439 at 1024×768. Six home previews converted to WebP. Demo photos 8.48 MB → 4.30 MB (4,513,364 bytes). All JS/HTML references, width/height attributes, `SOURCES.txt` and `THIRD_PARTY_LICENSES.txt` updated.
- **Arabic home page**: note next to the demos that the interactive demos are currently English-only.
- **Licences**: new `assets/licenses/OFL-1.1.txt` (OFL 1.1 text + copyright notices read from the font files' name tables); `THIRD_PARTY_LICENSES.txt` TODOs resolved except the WhatsApp/Meta brand-guideline check, which is reworded as an owner checklist item.

## Completed — portfolio QA & bug fixes

All changes are in `demos/portfolio/css/portfolio.css`.

1. **"A process built for clarity" section (`.pstep`) — root cause fix**
   - Problem: the steps grid auto-placed children, so the paragraph fell into the 64px number column and the tag list stretched down row 1, making columns look broken and rows enormous.
   - Fix: explicit placement — number in column 1 spanning rows 1–3; heading (row 1), paragraph (row 2, `max-width: 58ch`) and tags (row 3) all in column 2. Number column becomes 40px below 880px.
   - Result: section height at 1440px 3215px → 1355px; paragraphs now 522–714px wide; verified at 1440 / 1024 / 880 / 768 / 600 / 390 / 320.
2. **Riwaq wordmark cover overflow**
   - Problem: the big "Riwaq" lettering used a viewport-based `font-size`, so in two-column chapter covers and the case cover it was wider than its box (at 1440 the "R" was clipped, at 390 it read "IWAQ", at 320 the wordmark was 407px inside a 284px cover).
   - Fix: size the wordmark against the cover itself with container query units inside `@supports (container-type: inline-size)` (old clamp rule kept as fallback). Now flush right at 320–1920, including hover previews.
3. **Hero availability kicker (`.hero__status`)**
   - Problem: CSS specificity clash — `.hero__aside p` (15px) beat `.hero__status` (10px), so the mono kicker wrapped onto two lines at every width with the green dot floating between lines.
   - Fix: `.hero__aside p.hero__status` out-ranks the paragraph rule; the dot is pinned to the first line (`align-items: flex-start` + `margin-top: 0.35em`). Now one aligned line at 320–1920.

### Audit coverage (no further defects found)

- **Visual**: every index section (hero, manifesto, work rows, editorial chapters, process, about, capabilities accordion, trail, contact, footer) and all four case pages at 1440, 1024, 768, 390 and 320 — covers, meta, boards, galleries, stats, next-project, footer.
- **Layout sweep** (5 pages × 12 widths: 320, 360, 375, 390, 414, 600, 768, 880, 1024, 1280, 1440, 1920): no horizontal overflow, no clipped or off-screen content.
- **Assets & console**: 0 broken images, 0 page errors, 0 console errors.
- **Behaviour**:
  - Filters: Brand 2, Digital 3, Product 1, Art direction 2, All 4 — rows and chapters match, status text updates, empty state never wrongly shown.
  - Hover previews: all four rows equal peek box 308×235 with cover filling it.
  - Mobile menu (390 / 320): opens, closes on link click, Escape closes and returns focus to the toggle; closed nav is `display: none`.
  - Capabilities accordion: only one open at a time.
  - Copy email: status line + toast show "Email copied — hello@omarhaddad.example".
  - Next-case chain: riwaq → lumen → qamar → tidal → riwaq, labels correct.
  - `prefers-reduced-motion`: all 26 reveals visible immediately, no errors.
- **Broader regression baseline** (from the prior compliance round): 16 pages, 0 errors, 0 broken images or links, interactions, reduced motion and storage keys all pass.

## Files changed in the latest rounds

| Round | Files |
|-------|-------|
| Launch fixes (2027-01-01) | `index.html`, `ar/index.html`, `privacy.html`, `ar/privacy.html`, `terms.html`, `ar/terms.html`, `404.html`, `sitemap.xml`, `robots.txt`, `site.webmanifest`, `README.md`, `hand-off.md`, `progress.md`, `THIRD_PARTY_LICENSES.txt`, `assets/img/SOURCES.txt`, `assets/licenses/OFL-1.1.txt` (new), `assets/img/og-{restaurant,portfolio,clinic,real-estate,electronics}.jpg` (new), `assets/img/demo-*.webp` (replaced 6 JPGs), `demos/{restaurant,clinic,electronics}/index.html` + `demos/{restaurant,electronics}/js/*.js` (WebP refs, dims, meta), `demos/{restaurant,electronics}/assets/*.webp`, `demos/clinic/assets/*.webp`, `demos/real-estate/index.html` (meta + preload) and `demos/real-estate/assets/*.webp` (re-encoded), `demos/portfolio/{index.html,work/*.html}` (meta) |
| Portfolio QA & fixes | `demos/portfolio/css/portfolio.css` only |
| Compliance & content pass | `index.html`, `ar/index.html`, `terms.html`, `ar/terms.html`, `README.md`, `site.webmanifest`, `THIRD_PARTY_LICENSES.txt`, `assets/img/SOURCES.txt`, `demos/portfolio/index.html`, `demos/portfolio/work/{riwaq,lumen,qamar,tidal}.html` (`sawt.html` deleted), `demos/portfolio/css/portfolio.css`, `demos/portfolio/js/portfolio.js`, `demos/portfolio/assets/*.webp`, `demos/restaurant/index.html`, `demos/clinic/index.html`, `demos/electronics/js/electronics.js`, `demos/real-estate/assets/*` (3 unused images removed) |

## How to check locally

```powershell
# from the repo root
python -m http.server 8765 --bind 127.0.0.1
# then open:
#   http://127.0.0.1:8765/                              (main site, EN)
#   http://127.0.0.1:8765/ar/                           (main site, AR)
#   http://127.0.0.1:8765/demos/portfolio/index.html    (portfolio)
#   http://127.0.0.1:8765/demos/portfolio/work/riwaq.html
```

Everything is static, so any local static server or direct file opening works.

## Open items / notes

- **Not a git repo**: there is no diff/undo history; keep backups before large edits.
- **Pre-launch items** (see `README.md` → Known Pre-Launch Gaps):
  - Legal pages should be reviewed by a qualified Egyptian lawyer before paid contracts, especially the 50/50 payment and cancellation clauses in Terms Sections 7, 8 and 14.
  - Confirm privacy retention periods (Section 10) and PDPC wording with a data-protection adviser.
  - Demos are English-only (the Arabic home page now says so); `404.html` is English with a short Arabic notice.
  - Owner checklist: review current WhatsApp/Meta brand guidelines for the CTA wording (licence file notes this).
- **Live URL**: `https://el-peak.cloud/` (Cloudflare Pages + custom domain). If the domain ever changes, update canonicals, hreflang, `og:url`/`og:image`, JSON-LD, `robots.txt`, `sitemap.xml`, `_redirects` comment, `README.md`, `hand-off.md`.
- **Optional polish**: `_headers` caching/security rules for Cloudflare Pages (not added); full Arabic demo translations (not requested).
