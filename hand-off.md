# Hand-off — El-Peak Studio Website & Demos

> **Read this first if you are a new AI/session picking up this project.**
> Keep this file updated at the end of every task (see "How to update this file" at the bottom).
> Companions: `README.md` (project documentation), `progress.md` (human-readable status summary).

Last updated: 2027-01-01

---

## 1. What this project is

Static marketing website + five interactive demo templates for **El-Peak Studio**, an independent web-dev studio in Alexandria, Egypt.

- **Working directory**: `F:\new design\El-peak-web-service-main`
- **Not a git repository** — there is no diff, history, undo, or remote. Do not assume `git` works; do not run commit/push.
- **Stack**: plain HTML, CSS, vanilla JS. No frameworks, no build step, no npm, no backend, no database, no paid APIs, no CDNs.
- **Hosting**: Cloudflare Pages on the custom domain **`https://el-peak.cloud/`** (GitHub repo connected to the Pages project; repo root is the published directory). Cloudflare Pages serves **clean URLs** (`/privacy`, `/ar/terms`, `/demos/restaurant/`, `/demos/portfolio/work/riwaq`) and redirects `.html` requests to them; canonicals, `hreflang`, `og:url`, `sitemap.xml` and `robots.txt` use the clean forms, while in-page links stay relative `*.html` so local previews keep working. `_redirects` and `404.html` are honoured by Cloudflare Pages.
- **Main site**: English (`index.html`, `privacy.html`, `terms.html`, `404.html`) and Arabic RTL (`ar/index.html`, `ar/privacy.html`, `ar/terms.html`), shared `assets/css/main.css`, `assets/js/boot.js`, `assets/js/main.js`. Has a Light/Dark/System theme toggle (`localStorage` key `elpeak-theme`).
- **Demos** (English only, each with its own art direction and self-hosted fonts under `demos/<name>/assets/fonts/`):

| Demo | Folder | Brand | Persistent state |
|------|--------|-------|------------------|
| Restaurant | `demos/restaurant/` | Al-Noor Kitchen | `localStorage` key `alnoor-cart` |
| Portfolio | `demos/portfolio/` | Omar Haddad (fictional designer) | page memory only |
| Clinic | `demos/clinic/` | Noor Dental Clinic | page memory only |
| Real estate | `demos/real-estate/` | Madaar Properties | page memory only |
| Electronics | `demos/electronics/` | Nile Mobiles | `localStorage` key `nile-cart` |

- **Retired / do not resurrect**: the contractor demo (`/demos/contractor/*` is 301-redirected to real-estate in `_redirects`) and the old portfolio case "Sawt Records" (`work/sawt.html` deleted, replaced by Riwaq Atelier).

---

## 2. Hard rules (from the user — non-negotiable)

1. **Not a rebuild.** Preserve the five demos, their art direction, the design system, and vanilla HTML/CSS/JS. Fix bugs; don't redesign.
2. **No commit, push or deploy.** Folder is not a git repo. Never run deployment steps.
3. **No new dependencies**: no frameworks, npm packages, backend, DB, paid APIs or CDNs. Everything self-hosted.
4. **No pricing or contractual-policy changes** on the main site without an explicit request.
5. **Halal / Islamic content compliance** (apply to every page, image, string, comment and doc):
   - **Women must not appear anywhere** — images, decorative art, thumbnails, avatars, illustrations. Men-only imagery (or no people) is allowed. Preserve composition/quality when swapping photos (Pexels sources, see `assets/img/SOURCES.txt`).
   - No alcohol, pork, gambling, tobacco/vapes, pornography, dating, riba/interest lending, music streaming/labels/instruments/promotion, or immodest imagery.
   - No Quranic/sacred text or religious symbols used as decoration.
   - No fabricated halal certifications.
6. **Honesty constraints**:
   - Legal EN/AR must stay equivalent and describe *actual* storage.
   - Portfolio must not claim fabricated awards, clients or metrics.
   - Clinic: no fabricated credentials, testimonials or guarantees.
   - Real estate: no financing/mortgage claims; listings must read as fictional.
   - Electronics: never processes real payments (demo checkout preview only).
   - Demos are previews only: nothing sends, books, orders or charges.
7. **Windows environment notes**:
   - Console is cp1252. Don't print Arabic or special glyphs through PowerShell here-strings; write scripts as UTF-8 files (`Set-Content -Encoding utf8`), run Python with `$env:PYTHONIOENCODING="utf-8"`, and write report files in UTF-8.
   - Repo files are UTF-8 **without BOM**, **LF** line endings. Keep it that way (check with a small Python byte check if unsure).

---

## 3. Current state — what is done

### Compliance & content pass (completed)
- Portfolio persona renamed to fictional **Omar Haddad** (`hello@omarhaddad.example`); case 01 is **Riwaq Atelier** (architecture/interiors, `data-cats="brand digital"`).
- Case chain: **riwaq → lumen → qamar → tidal → riwaq** (`work/{riwaq,lumen,qamar,tidal}.html`).
- Portfolio images (9): `oh-portrait.webp`, `oh-workshop-table.webp`, `oh-studio-desk.webp`, `riwaq-cover.webp`, `riwaq-model.webp`, `riwaq-facade.webp`, `qamar-book.webp`, `tidal-pots.webp`, `tidal-vase.webp`. Retired: `oh-desk-sketch.webp`, all `sawt-*` images. Homepage preview uses `assets/img/demo-portfolio-800.webp` (documented as a crop of Pexels 196644; converted from JPG to WebP on 2027-01-01).
- Real-estate unused images deleted (`re-mosque-sky.webp`, `re-plans-desk.webp`, `re-skyline-cranes.webp`). Final demo photo counts: restaurant 15, portfolio 9, clinic 8, real-estate 16, electronics 11 = 59.
- Content edits: homepage EN/AR + Terms EN/AR persona names; restaurant smoking/charcoal wording; electronics `music` keyword removed from search; clinic placeholder name → "e.g. Omar Hassan".
- Docs updated: `README.md`, `assets/img/SOURCES.txt` (Sections 4–7), `THIRD_PARTY_LICENSES.txt` (59 files), `site.webmanifest` (references `icon-192.png` / `icon-512.png`), `sitemap.xml` reviewed (only lists portfolio index, no dead links).

### Portfolio QA & bug-fix round (completed)
All fixes in `demos/portfolio/css/portfolio.css`:
1. **Process section (`.pstep`)**: was auto-placed grid → paragraph fell into 64px number column and tags stretched tall. Now explicit placement: `.pstep { grid-template-columns: 64px minmax(0,1fr); column-gap:20px; row-gap:0; align-items:start }`, `.pstep__n` col 1 rows 1–3, `h3` col 2 row 1, `p` col 2 row 2 (`max-width:58ch`), `.pstep__tags` col 2 row 3; ≤880px number column 40px. Section height 1440px: 3215px → 1355px.
2. **Riwaq wordmark cover** (`.cover--riwaq .cover__big`): viewport-based `font-size` overflowed its box on narrow/2-column layouts. Fixed with container query units inside `@supports (container-type: inline-size)` (`.cover--riwaq { container-type: inline-size }`, `17.5cqw`, case cover `16.2cqw`); old clamp values remain as fallback. Now flush right 320–1920.
3. **Hero status kicker** (`.hero__status`): specificity clash with `.hero__aside p` (15px beat 10px) made it wrap two lines with a detached dot. Now `.hero__aside p.hero__status` with `align-items:flex-start`, dot `margin-top:0.35em`. One line, aligned, 320–1920.

Full audit found no other defects (see section 5 for verified results).

### Launch fixes round (completed 2027-01-01)

1. **Canonical host → `https://el-peak.cloud/`** everywhere (canonical, hreflang, `og:url`, `og:image`, `twitter:image`, JSON-LD, `robots.txt`, `sitemap.xml`, docs). Legal canonicals use clean URLs (`/privacy`, `/terms`, `/ar/...`). Sitemap/robots rewritten as LF; sitemap now also lists the 4 portfolio case pages and demo indexes with clean URLs + `lastmod`.
2. **Font preloads fixed** in `demos/real-estate/index.html` and `demos/electronics/index.html` (`../../../assets/fonts/...` → `../../assets/fonts/...`). They 404'd when served from any subpath (e.g. GitHub Pages project URL); fine at a domain root.
3. **Demo + case meta**: canonical, `og:*`, `twitter:*` on the 5 demo indexes and 4 case pages; new `assets/img/og-{restaurant,portfolio,clinic,real-estate,electronics}.jpg` (1200×630 crops from existing demo hero photos; case pages reuse `og-portfolio.jpg`). Legal pages gained `twitter:*`, `og:image:alt`, `rel="manifest"`.
4. **Images → WebP, lighter**: all 59 demo photos are now WebP. Restaurant (15), clinic (8), electronics (11) JPGs converted (q70–80; square 1024² cards resized to 800²; `r-hero.webp` 1200×686; `r-interior.webp` 1024×768). Real-estate 16 WebPs re-encoded (q70–78); `re-townhouses.webp` regenerated from Pexels 2119713 at 1000×1334, `re-garden-villa.webp` from Pexels 14036439 at 1024×768. Home previews `assets/img/demo-*.jpg` → `.webp`. Demo photos 8.48 MB → 4.30 MB (4,513,364 bytes). All references, `width`/`height` attrs, `SOURCES.txt` (Sections 1–7) and `THIRD_PARTY_LICENSES.txt` updated.
5. **Privacy policy factual sync (EN + AR)**: §3/§11/§12/notice/meta description now say Cloudflare Pages (Cloudflare, Inc., San Francisco; Cloudflare Privacy Policy link) instead of GitHub Pages; §6 "Cloudflare CDNs" → "third-party CDN-hosted scripts or libraries"; §5 no-JS fallback now says only `text` reaches `wa.me` (name/type dropped); §16 lists WhatsApp + regulatory sites (pdpc.gov.eg), no Google Maps/GitHub. Terms untouched (still awaiting lawyer review).
6. **Arabic home page**: demos note now says the five interactive demos are currently English-only.
7. **Licence**: new `assets/licenses/OFL-1.1.txt` (OFL 1.1 text + copyright notices read from the woff2 name tables: Archivo 2020, IBM Plex Sans / Arabic 2019, JetBrains Mono 2020). `THIRD_PARTY_LICENSES.txt` TODOs resolved; WhatsApp/Meta line is now an explicit owner checklist item.
8. **Other small fixes**: `site.webmanifest` `start_url` `./index.html` → `./` (Cloudflare redirects `.html`); manifest description typo "business" → "businesses"; **`404.html` rewritten to root-absolute URLs** (`/assets/...`, `/`, `/ar/`, `/#services`, `/privacy`, `/terms`, `/ar/privacy`, `/ar/terms`) and its inline `<base>` script removed — in a Cloudflare-Pages-style test the preload scanner fetched `assets/...` against the nested missing path before the script ran, leaving the 404 unstyled at deep paths, and the base also broke the `#main` skip link. `assets/css/main.css` stray CRLF normalised to LF.

---

## 4. Key files & selectors

- `demos/portfolio/index.html` sections: hero (L50), manifesto (L93), work rows + chapters (L104–279), process (L282–318), about + capabilities (L321–404), trail (`section.trail`, L405), contact (`#contact`, L434), footer (`footer.pf-footer`, L452).
  - Filter chips: `.fchip[data-filter="all|brand|digital|product|art-direction"]`; `[data-work]` is on both `.work-row` and `.chapter` (2 elements per project); `#workStatus`, `#workEmpty`.
  - `.work-row` hover preview: `.work-peek` (308×235 box, cover fills it).
  - Case-next link: `.case-next a`; label `.case-next__label`.
- `demos/portfolio/work/{riwaq,lumen,qamar,tidal}.html`: `<body data-page="case" data-project="<name>">` drives `--accent` (riwaq ultra, lumen `#2c7a1f`, qamar verm, tidal ultra). Each has `.case-hero`, `.case-cover-wrap .cover--<name>.cover--case`, `.case-main`, `.boards` / `.board--7|5|6|12`, `.case-gallery` / `.g-span-*`, `.case-list`, `.case-next`, `.pf-footer`.
- `demos/portfolio/js/portfolio.js`: year fill, mobile menu (`#pfMenuBtn`, `#pfMobileNav`, Escape closes + focus return), IntersectionObserver reveals (`[data-reveal]`; all shown when reduced motion), filters, fine-pointer hover previews, capabilities accordion (`details.cap`, one open at a time), copy email (`[data-copy-email]`, `#copyStatus`, `#pfToast`).
- Storage keys in use: `elpeak-theme` (main site), `alnoor-cart` (restaurant), `nile-cart` (electronics). Portfolio, clinic and real-estate store nothing.
- **Social preview images**: `assets/img/og-image.png` (home + 4 legal pages); `assets/img/og-restaurant.jpg`, `og-portfolio.jpg`, `og-clinic.jpg`, `og-real-estate.jpg`, `og-electronics.jpg` (demo pages; case pages use `og-portfolio.jpg`).
- **Licences**: `assets/licenses/OFL-1.1.txt` (studio-level fonts), demo OFL texts under `demos/*/assets/fonts/OFL-*.txt`, master notes in `THIRD_PARTY_LICENSES.txt`.
- **URLs**: canonical base `https://el-peak.cloud/` with clean URLs (no `.html`; directory indexes keep the trailing slash). In-page links remain relative `*.html`.
- **`404.html`**: all assets and links are root-absolute (`/assets/...`, `/`, `/ar/`, `/#services`, `/privacy`, `/terms`, `/ar/privacy`, `/ar/terms`); the old inline `<base>` script was removed because Chrome preloaded assets against the nested URL before the base applied (unstyled 404 at deep paths) and it broke the `#main` skip link. This assumes the site is served from a **domain root** (true for `https://el-peak.cloud/`); do not host under a subpath.

---

## 5. QA baseline (last verified 2027-01-01, after the launch-fixes round)

QA was run with Python + Playwright (`channel="msedge", headless=True`) in three modes: (a) `python -m http.server` from the repo root, (b) the same served from a parent folder (subpath `/El-peak-web-service-main/`), and (c) an in-process Cloudflare-Pages-style server (`.html` → 308 clean URL, `/x` → `x.html`, `/dir/` → `dir/index.html`, missing → `404.html` with status 404). Temp QA files live outside the repo (not shipped).

**Launch-fixes round results:**
- **All 16 pages at the root**: 0 console errors, 0 responses ≥ 400, 0 broken images (every `<img>` loaded, lazy ones after full scroll), no horizontal overflow. Same result when served from a subpath (the old `../../../assets/fonts/...` preload 404 is gone).
- **Clean-URL emulation**: all 15 URLs in `sitemap.xml` return 200 with `link[rel=canonical]` exactly equal to the sitemap `<loc>`, 0 console errors, 0 redirects; `/privacy.html`, `/demos/restaurant/index.html`, `/demos/portfolio/work/riwaq.html`, `/index.html`, `/demos/real-estate` all 308 to the clean URL and end 200.
- **404 at depth** (`/no-such-page/deep/link`, `/missing`, `/demos/missing/x/`, `/missing.html`): status 404, `404.html` content, CSS + JS + theme toggle loaded, 0 failed sub-resources after the fix; skip link moves focus to `#main` without leaving the page.
- **Interactions re-checked with the new WebP assets**: electronics quick view (`#qvImg` → `assets/e-phone-aurora.webp`, naturalWidth 800), add-to-cart and cart drawer item image load; restaurant 17/17 images loaded after scroll; all demo/case/home images loaded.
- **Static checks (16 pages)**: 0 HTML nesting issues, 0 duplicate IDs, 0 missing `aria-*`/`for` targets, every page has canonical + `og:*` + full `twitter:*` (404 is `noindex` and intentionally has none), every `<img>` has `alt`, all internal `href`/`src` targets exist.
- **Weight (mobile viewport, uncached, first load)**: home 839 → 778 KB; restaurant demo 1228 → 792 KB; electronics demo 2000 → 918 KB desktop / 709 → 491 KB mobile; clinic 1056 → 600 KB; real-estate 674 → 652 KB; portfolio 676 → 678 KB (unchanged). Demo photo library 8.48 MB → 4.30 MB (4,513,364 bytes) across 59 WebP files.
- **Repo hygiene**: text files UTF-8 no BOM, LF only (a stray CRLF in `assets/css/main.css` was normalised); `sitemap.xml` and `robots.txt` rewritten with LF.

**Earlier rounds (still valid):**
- **All 16 pages**: 0 errors, 0 broken images or links, interactions OK, reduced motion OK, storage keys OK.
- **Portfolio layout sweep** (5 pages × 320, 360, 375, 390, 414, 600, 768, 880, 1024, 1280, 1440, 1920): no overflow, no clipped/off-screen content, 0 bad images, 0 console/page errors.
- **Portfolio behaviour**: filters Brand 2 / Digital 3 / Product 1 / Art direction 2 / All 4 (rows and chapters match); peeks 308×235 on all rows; mobile menu OK at 390 & 320; accordion one-at-a-time; copy email → "Email copied — hello@omarhaddad.example" + toast; chain riwaq→lumen→qamar→tidal→riwaq; reduced motion: 26/26 reveals visible, no errors.
- **Electronics search status** (`#shopStatus`, NOT `#resultStatus`): `music` → 0, `audio` → 2, `speaker` → 1, `earbuds` → 1, `watch` → 1, empty → 10.
- **Playwright selector gotchas**: electronics product-card selector `.product-card:visible` returned 0 — use status text; restaurant `.dish-card .btn-add` does not exist — use quick-view/drawer flow.

### How to run a local check

```powershell
# from the repo root
python -m http.server 8765 --bind 127.0.0.1
# http://127.0.0.1:8765/                               main EN
# http://127.0.0.1:8765/ar/                            main AR
# http://127.0.0.1:8765/demos/portfolio/index.html
# http://127.0.0.1:8765/demos/portfolio/work/riwaq.html
```

Stop the server when finished and confirm port 8765 is closed. Before wrapping up, check the repo for stray files (only intended edits should have new timestamps).

---

## 6. Open items / known gaps

- **Legal review before launch (still open)**: Terms Sections 7, 8, 14 (50/50 payment, refund/retention) need a qualified Egyptian lawyer; Terms §15/§17 and privacy retention (Section 10) + PDPC wording need a data-protection adviser. The launch-fixes round only corrected factual statements about hosting and form behaviour (privacy §3/§5/§6/§11/§12/§16/notice + meta, EN + AR); Terms were not edited. See `README.md` → Known Pre-Launch Gaps.
- **Owner checklist**: review current WhatsApp/Meta brand guidelines for the CTA wording (noted in `THIRD_PARTY_LICENSES.txt`).
- **Language coverage**: demos are English-only (stated on the Arabic home page); `404.html` is English with a short Arabic notice. `og-image.png` is used by home + legal pages; each demo page has its own `og-<name>.jpg` (case pages reuse `og-portfolio.jpg`).
- **Hosting / URL**: live on **Cloudflare Pages, `https://el-peak.cloud/`** (GitHub repo connected; deploys happen from the repo, never from here). If the domain or host ever changes, update canonicals, `hreflang`, `og:url`/`og:image`, JSON-LD, `robots.txt`, `sitemap.xml`, README + this file together. The 404 page assumes a domain root.
- **Internal links keep `.html`** (`privacy.html`, `../index.html`, …) on purpose so local `python -m http.server` previews work; Cloudflare Pages 308-redirects them to the clean URLs. Canonicals/sitemap use clean URLs.
- **No git in this folder**: keep changes small and verified; no undo. Deploying = whatever the owner does with the connected repo (do not commit, push or deploy from here).
- **Optional / not done**: `_headers` caching or security rules for Cloudflare Pages; full Arabic translations of the demos; `srcset`/`<picture>` responsive variants.

---

## 7. Work log

| Date | Work | Files touched |
|------|------|---------------|
| 2027-01-01 | Compliance & content pass (portfolio persona + Riwaq Atelier, imagery, EN/AR copy, restaurant/clinic/electronics edits, docs/manifest/sources) | main site, portfolio demo, docs/assets (see `progress.md`) |
| 2027-01-01 | Portfolio QA: process-grid fix, Riwaq wordmark container sizing, hero status specificity fix; full index + 4 case audits and sweep | `demos/portfolio/css/portfolio.css` |
| 2027-01-01 | Added `progress.md` and `hand-off.md` | `progress.md`, `hand-off.md` |
| 2027-01-01 | Launch-fixes round: `https://el-peak.cloud/` clean-URL canonicals + sitemap/robots; font preload fix; demo/case meta + 5 OG crops; all demo photos → WebP (8.48 → 4.30 MB / 4,513,364 bytes) + 6 home previews; privacy policy factual sync to Cloudflare Pages (EN+AR); AR demos-language note; `assets/licenses/OFL-1.1.txt`; `404.html` root-absolute rewrite (base script removed); docs/QA | see `progress.md` → Files changed |

---

## 8. How to update this file

At the end of **every task** (even small ones):

1. Update **Last updated** at the top.
2. Add a row to the **Work log** table: date, one-line summary, files touched.
3. If something changed in the codebase, update **Current state**, **Key files & selectors**, **QA baseline** or **Open items** so they match reality.
4. Update `progress.md` too if the user-visible status or completed milestones changed.
5. Keep both files accurate — a new session trusts them as the source of truth.
