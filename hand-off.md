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
- **Stack**: plain HTML, CSS, vanilla JS plus one vendored MIT library (`assets/js/vendor/lenis.min.js`, Lenis 1.3.32 for smooth scrolling, added on the owner's request). No frameworks, no build step, no npm, no backend, no database, no paid APIs, no CDNs.
- **Hosting**: Cloudflare Pages on the custom domain **`https://el-peak.cloud/`** (GitHub repo connected to the Pages project; repo root is the published directory). Cloudflare Pages serves **clean URLs** (`/privacy`, `/ar/terms`, `/demos/restaurant/`, `/demos/portfolio/work/riwaq`) and redirects `.html` requests to them; canonicals, `hreflang`, `og:url`, `sitemap.xml` and `robots.txt` use the clean forms, while in-page links stay relative `*.html` so local previews keep working. `_redirects` and `404.html` are honoured by Cloudflare Pages.
- **Main site**: English (`index.html`, `privacy.html`, `terms.html`, `404.html`) and Arabic RTL (`ar/index.html`, `ar/privacy.html`, `ar/terms.html`), shared `assets/css/main.css`, `assets/js/boot.js`, `assets/js/main.js`, and the vendored `assets/js/vendor/lenis.min.js` (studio pages only, never the demos). Has a Light/Dark/System theme toggle (`localStorage` key `elpeak-theme`), Lenis wheel/programmatic smooth scrolling, a custom brand scrollbar, and the purposeful motion system described in section 3 / v5 below.
- **Homepage (editorial rebuild v4 + motion/asset polish v5, 2027-01-01)**: `index.html` + `ar/index.html` use the shared `main.css` system (light cream/ink/clay, dark warm charcoal; header, theme control, buttons, quotation, estimator, FAQ, contact, form, footer, sticky bar) plus a small `assets/css/home.css` layout layer: dark ink cover hero (`--dk` tokens, one real demo screenshot in a hairline frame), numbered text demo index + screenshot panels, eye-level "What you get" ruled list, a three-step hairline row, the printed quotation + estimator, FAQ and contact grids. Both themes are first-class and the Light/Dark/System control is on every studio page. No glass, glow, grain, ticker, italic serif accent, scroll-reveal or auto-advancing content. v5 adds Unicode-subset fonts, responsive 640/1080 screenshots, a one-time hero entrance, animated tab switches, Lenis smooth scroll, a custom scrollbar and the header CTA breakpoint fix.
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
3. **No new dependencies**: no frameworks, npm packages, backend, DB, paid APIs or CDNs. Everything self-hosted. One exception, requested by the owner: Lenis 1.3.32 (MIT) is vendored at `assets/js/vendor/lenis.min.js` (+ `assets/licenses/MIT-lenis.txt`) for smooth scrolling. Keep it self-hosted, keep it out of the demos, and keep its reduced-motion / touch guards.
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
- Portfolio images (9): `oh-portrait.webp`, `oh-workshop-table.webp`, `oh-studio-desk.webp`, `riwaq-cover.webp`, `riwaq-model.webp`, `riwaq-facade.webp`, `qamar-book.webp`, `tidal-pots.webp`, `tidal-vase.webp`. Retired: `oh-desk-sketch.webp`, all `sawt-*` images. The old homepage preview crops (`assets/img/demo-*.webp`, documented as crops of the demo photos) were deleted on 2027-01-01 when the homepage redesign switched to real demo screenshots (`assets/img/shots/`); their provenance stays in `SOURCES.txt` §6.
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

### Homepage - editorial rebuild v4 (final; replaced v1-v3 the same day)

History, so nobody resurrects it: v1 rebuilt the homepage as a showcase-led page (kept), v3 made it a dark-only obsidian/amber glass-and-glow page with an italic serif accent, ticker, sheen buttons and auto-advancing tabs. An anti-AI design audit (owner-supplied brief + Scalr "20 signs", QuickOnlineTips "15 signs", NN/g) flagged v3 as a cluster of AI tells and a brand split from the legal pages. v4 replaces it and is the state to maintain.

**Rules for any future homepage change**
- One brand system: `main.css` tokens only. Light = paper `#F7F4EE` / ink / clay; dark = warm charcoal `#141210` layers / `#F2ECE1` ink / lifted clay. No new palette, no `--h-*` colour tokens, no re-mapped shared variables, no `color-scheme: dark` forcing.
- The hero is a dark ink cover band (`--dk` tokens) in both themes: dark-ink `--dk-ink` headline, `--dk-body` text, `--dk-muted` secondary, brand `--amber` primary button and an ivory-fill outline button. Everything below the hero follows the theme.
- No italic display serif (Instrument Serif and its licence entry were deleted), no gradient text, no glass/translucent panels, no glow/blur halos, no grain overlay, no marquee ticker, no sheen sweep / lift-glow buttons, no scroll-reveal system, no auto-advancing or auto-playing content, no `aria-live` on the demo stage.
- Typography: Archivo (400-800, normal width) for headings, IBM Plex Sans 400/500/600, IBM Plex Sans Arabic 400/500/700, JetBrains Mono only for functional labels. No uppercase tracking labels above every section; no numbered chips above headings (the 01-05 numbers exist only in the demo index and the "What you get" list).
- Shapes: cards and frames use the existing `--r-s / --r-m` small radii; buttons stay pills (existing brand button shape); no pill tags/badges beyond the existing `.badge` in the quotation and form chips.
- Motion is purposeful, never ambient (current rule after v5): one short top-of-page entrance (homepage hero; legal `.doc-head`; 404 `.nf-card`), a 260-420 ms entry when the visitor switches a demo tab, the 340 ms theme colour cross-fade, the clay reading-progress hairline, and feedback transitions on buttons/tabs/accordion/mobile sheet/sticky bar. No scroll-triggered reveals, tickers, parallax, auto-advance or looping motion. `prefers-reduced-motion` disables Lenis entirely and shortens every transition/animation.

**Section map (EN + AR mirrors)**
1. Header: shared `main.css` header on every page - brand, primary nav (Home, Demos, Services, Pricing, Contact; legal/404 link back to `index.html#...` or `/#...`), theme control, language switch, CTA "Chat on WhatsApp" / "تحدث على واتساب", menu button. Legal pages and 404 got the same nav (they had none) and the same CTA label.
2. Hero `.hero.hp-hero`: eyebrow line (studio, service, city), H1 with three `<br>` lines "Custom websites, / built once, / owned outright." sized `clamp(2rem, 4.95vw - 2px, 3.7rem)` so line 1 never wraps from 320 px up; concrete lede (EGP 1,500, half to start, half before handover, source comes to you); amber primary "See the five live demos" + outline "Message me on WhatsApp"; `.hp-facts` plain text line; right: `.hp-cover-shot` = `.hp-frame` (bar with `demos/restaurant/` + 1080x675 screenshot, links to the demo) + figcaption "Shown: Al-Noor Kitchen, the restaurant demo. Open the live page".
3. Demos `#demos`: `.sec-head--split`, `#showcase` = `.hp-tabs` (five `.hp-tab` buttons, role=tab, 01-05 + name + meta; desktop vertical bordered rows, active = sand tint + 3px clay bar at inline start + clay number; <=959 px horizontal scrolling row with a clay bottom underline) and `.hp-stage` (five `.hp-panel` tabpanels: `.hp-frame` screenshot 1080x675, four `.hp-feats` lines with clay check icons, ink `.btn--primary` "Open live demo" + `.hp-link` to pricing). `.hp-note` fictional-brands note + "The demo pages are in English."
4. What you get `#services`: `.hp-split` sticky heading (`.sec-title` + `.sec-lede`) + `.hp-list` five ruled rows (01-05, h3 + paragraph) + `.hp-footnote#hosting` with the hosting/domain line and a clay link to pricing.
5. How it works `#process`: three `.hp-steps` columns with hairline top rule, clay step numbers, h3 + p.
6. Pricing `#pricing`: `.sec-head--split`, original `.quote` component (quote-head, q-item main + custom, addons x3, fine) with all original prices/terms/links, then the original `#estimator` section (ids unchanged: estHosting, estDomain, estMinus, estPlus, estCount, estNow, estYear, estMonth, estUpd, estSend; button class `btn btn--primary est-cta`).
7. FAQ `#faq`: `.hp-faq-grid` sticky `.hp-faq-head` + `.faq.hp-faq-list` with the six `details.faq-item` (main.css styles).
8. Contact `#contact`: `.hp-contact-grid` = `.hp-contact-side` (`.contact-list` rows with copy buttons + `.contact-hours`) + `.form-card` (`#briefForm` untouched).
9. Footer `.site-footer` + `#ctabar`: shared main.css styles only.
10. `#services .hp-footnote` carries id `hosting` (mobile panel + footer "Hosting" links).

**JS / CSS changes in v4**
- `assets/css/main.css`: deleted all legacy homepage blocks (old hero, ledger, services rows, showcase mockup, demo cards/filter, skeletons, hosting band/steps, reveal system, `[data-reveal]` reduced-motion rules). 78.8 KB -> 53.0 KB. Kept: tokens, fonts, reset, layout primitives, buttons, chips/inputs/fields, header, appearance control, mobile sheet, quotation, estimator, FAQ, contact, form, footer, sticky bar, doc/404 styles, no-JS hardening, reduced motion.
- `assets/css/home.css`: rewritten as a 13 KB editorial layout layer (`.hp-*` only). No colours beyond `--dk/--amber/--clay/--line/--muted/--ink` references and two rgba washes in the hero.
- `assets/js/main.js`: `initShowcase()` is now selection only (click, Arrow keys, Home/End, roving tabindex, aria-selected, hidden); no timers, no hover/focus pause, no IntersectionObserver. `initReveal` removed and dropped from the boot list. Everything else unchanged.
- `assets/js/boot.js`: reverted to updating `meta[name=theme-color]` on every studio page (homepage has the control again).
- Homepage head: `theme-color #F7F4EE id=themeColor`, `color-scheme light dark`, preloads Archivo + IBM Plex Sans 400 + `restaurant-1080.webp`. AR head preloads IBM Plex Sans Arabic 400/700 + `restaurant-1080.webp`.
- Removed files: `assets/fonts/instrument-serif-italic-latin.woff2`, `assets/licenses/OFL-instrumentserif.txt`, `assets/img/shots/*-720.webp` (3) and `clinic-390.webp`; `assets/img/shots/` is now `{restaurant,portfolio,clinic,real-estate,electronics}-1080.webp` (208 KB).
- `privacy.html` / `ar/privacy.html` section 6: appearance-control wording reverted to "(home, legal and 404 pages)" / "(الصفحات الرئيسية والقانونية وصفحة 404)" since the homepage has the control again.
- `README.md`, `THIRD_PARTY_LICENSES.txt`, `SOURCES.txt` section 8, `progress.md`: fonts back to 9, licence notes without Instrument, shots list of 5.

### Studio motion, smooth-scroll, scrollbar, font & responsive pass v5 (2027-01-01, after owner review of v4 gaps)

The owner asked to fix the v4 gaps (font payload, responsive screenshots, header/scroll issues), improve the animations using real UX-animation research, add a site-fitting custom scrollbar, and add Lenis-style smooth scrolling. Nothing about pricing, copy facts, demos or legal wording changed.

**Research basis (NN/g + Lenis docs)**
- NN/g "Executing UX Animations" / "Role of Animation and Motion in UX": most UI motion 100-500 ms; simple feedback ~100 ms; larger screen changes 200-300 ms; entrances slightly longer than exits; ease-out for most motion; motion must give feedback/orientation, not make people wait; respect reduced motion.
- Applied as: 4 durations (`.12 / .24 / .36 / .56 s`), ease-out/enter families, one-time entrance only, no scroll reveals, short tab entry, theme cross-fade, header progress hairline, all motion off under reduced motion.
- Lenis 1.3.32 docs/source: `autoRaf: true`, `lerp: 0.1`, `smoothWheel: true`, `syncTouch: false` (native touch), `allowNestedScroll: true`, `anchors: false` (custom anchor handler), `stopInertiaOnNavigate: true`, `respectReducedMotion: true`. Lenis subtracts `html { scroll-padding-top }` itself; `#home` is the `<body>` id, so it scrolls to number `0`. Lenis's own scrollbar styling CSS is included (`html.lenis`, `lenis-smooth`, `lenis-stopped`, `[data-lenis-prevent]`).

**Fonts (fixed weight)**
- All 9 studio `.woff2` files were Unicode-subset with `fontTools` (`layout_features=["*"]`, `name_IDs=["*"]`, `notdef_outline=True`, Arabic block + presentation forms + Latin-1 + punctuation/arrows + all site characters). 696 KB -> 289 KB on disk; first load fonts 145 KB (EN) / 185 KB (AR). No Reserved Font Name is declared by these fonts, so names/licence stay. EN and AR `<h1>` screenshots with subset vs original fonts are pixel-identical (PIL diff bbox None).
- If new copy needs glyphs outside those ranges, re-subset or restore full fonts (backup of originals lived in temp QA, not shipped).

**Responsive screenshots (fixed)**
- `assets/img/shots/` now has 5 pairs: `{restaurant,portfolio,clinic,real-estate,electronics}-1080.webp` (1080x675) and `-640.webp` (640x400, Lanczos downscale, WebP q76) = 10 files, 313 KB.
- Both home pages use `srcset="...-640.webp 640w, ...-1080.webp 1080w"` + `sizes` on the hero (`(min-width:1000px) 46vw, 92vw`) and each panel (`(min-width:960px) 58vw, 92vw`); the hero preload carries `imagesrcset`/`imagesizes`. Verified: 390 px viewport requests `restaurant-640.webp` (29.8 KB); 1440 px requests `restaurant-1080.webp` (59.6 KB).

**Motion additions**
- `main.css` tokens: `--dur-3` now .36 s, new `--dur-4` .56 s and `--ease-enter: cubic-bezier(.16,1,.3,1)`.
- Hero entrance in `home.css`: `.hp-hero-eyebrow/title/lede/actions/facts` rise 12 px over .46 s staggered 45 ms; `.hp-cover-shot` rises 14 px + .985 scale over .54 s at 90 ms. Gated by `html.js` + `prefers-reduced-motion: no-preference`.
- Legal `.doc-head` and 404 `.nf-card` rise once (.56 s, `enterUp`, 60 ms delay on 404).
- Demo tabs: `initShowcase()` keeps `select(i, focus, animate)`; on change it cancels previous WAAPI animations then plays panel fade/rise 260 ms, `.hp-shot` 360 ms, and each `.hp-feats li` / `.hp-panel-cta` 240 ms staggered 30 ms from 60 ms (7 animations total). Skipped when reduced motion/no WAAPI.
- Header: `initHeader()` appends `.scroll-progress` (`aria-hidden`) and updates `scaleX(progress)` + `.is-on` in the existing rAF scroll handler; `.site-header.is-stuck` gains a restrained shadow; nav indicator uses `--ease-enter`.
- Theme: `initTheme().paint()` adds `html.theme-fade` for 340 ms on a user change; CSS transitions background/color/border/fill/stroke/box-shadow across all elements during that window; never added under reduced motion.
- Screenshot hover: `.hp-frame-link img` scales 1.02 over .55 s only under `(hover:hover) and (pointer:fine)` and no-preference; focus ring for the framed link is inset (`outline-offset:-3px`) so it is not clipped by `.hp-frame`.
- Custom scrollbar: 12 px webkit pill (track `--sb-track`, thumb `--sb-thumb` with 3px track-coloured border, hover/active clay), Firefox `@supports not selector(::-webkit-scrollbar)` thin `scrollbar-color` fallback. Tokens in light, dark and no-JS OS blocks (`#F1ECE2/#C6B69E/#A84B26/#96431F` light; `#141210/#4A3F35/#DD8659/#EFA87D` dark). Must be driven by CSS variables: attribute-scoped webkit selectors computed correctly but did not repaint the viewport scrollbar in Edge.

**Lenis smooth scrolling**
- `assets/js/vendor/lenis.min.js`: Lenis 1.3.32 UMD/min build (24.1 KB raw, 6.8 KB gzip) with a licence banner; `sourceMappingURL` removed; `assets/licenses/MIT-lenis.txt` added. Loaded with `defer` before `main.js` on the 7 studio pages only (not demos).
- `initSmoothScroll()` in `main.js`: starts Lenis unless reduced motion; same-page `#hash` clicks are intercepted (left/right/middle/modifier clicks excluded), hash pushed, skip link focuses `#main` (temporary `tabindex=-1`), `#home`/body scrolls to 0, other targets let Lenis use `scroll-padding-top` (100 px = 84 header + 16); cross-page links untouched. On `prefers-reduced-motion` change Lenis is destroyed/started live.
- Panel integration: `initPanel()` sets `data-lenis-prevent` on `#navPanel`, calls `smoothStop()` on open and `smoothStart()` on close; `smoothCenter()` replaces native `scrollIntoView` for form field focus (compensates scroll-padding so field ends at viewport centre).
- Select menu does NOT carry `data-lenis-prevent`; `allowNestedScroll: true` lets a scrollable menu scroll natively and Lenis handles the rest.

**Header overlap bug found and fixed during v5 headed QA**
- With classic (non-overlay) scrollbars, the desktop header overlapped at ~940-1080 px (nav ended past `header-end`; at 1000 px the nav's Contact link covered `#themeToggle`). Fix: `.header-cta` is shown 640-939 px (mobile/tablet header with sheet) and >=1100 px (wide desktop), hidden 940-1099 px where the five-link nav needs the room. Verified EN + AR at 16 widths 640-1280 with a 12 px classic scrollbar: 0 overlaps, 0 horizontal overflow.

**Docs**: README (Design System, Appearance, new "Motion, smooth scrolling & scrollbar", Homepage, Folder tree, Fonts, Customization, Deployment, Gaps), THIRD_PARTY_LICENSES (fonts subset note, Lenis licence section, 10 shots), SOURCES section 8 (10 files), progress, this file.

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
- **Licences**: `assets/licenses/OFL-1.1.txt` (studio-level fonts, subset), `assets/licenses/MIT-lenis.txt` (Lenis), demo OFL texts under `demos/*/assets/fonts/OFL-*.txt`, master notes in `THIRD_PARTY_LICENSES.txt`.
- **URLs**: canonical base `https://el-peak.cloud/` with clean URLs (no `.html`; directory indexes keep the trailing slash). In-page links remain relative `*.html`.
- **`404.html`**: all assets and links are root-absolute (`/assets/...`, `/`, `/ar/`, `/#services`, `/privacy`, `/terms`, `/ar/privacy`, `/ar/terms`); the old inline `<base>` script was removed because Chrome preloaded assets against the URL before the base applied (unstyled 404 at deep paths) and it broke the `#main` skip link. This assumes the site is served from a **domain root** (true for `https://el-peak.cloud/`); do not host under a subpath.
- **Motion / smooth scroll / scrollbar (v5)** - see section 3 v5 for the full rationale:
  - Motion tokens: `--dur-1..4` (.12/.24/.36/.56 s), `--ease-out`, `--ease-io`, `--ease-enter`, `--ease-drop`, `--ease-pop`. Hero entrance keyframes `hpRise`/`hpCover` in `home.css`; `enterUp` for `.doc-head`/`.nf-card` in `main.css`; `.theme-fade` class for 340 ms after a theme change; `.scroll-progress` + `is-on` inside `#siteHeader`.
  - Lenis: `assets/js/vendor/lenis.min.js` + `initSmoothScroll()` in `main.js`; options `lerp .1`, `autoRaf`, `smoothWheel`, `syncTouch:false`, `allowNestedScroll:true`, `stopInertiaOnNavigate:true`, `respectReducedMotion:true`; anchor offset comes from `html { scroll-padding-top: calc(var(--head-h) + 16px) }` (never pass a negative offset on top of it); `#home` is `<body id="home">`, so scroll it to 0; skip link focus `#main`; `#navPanel[data-lenis-prevent]` + `smoothStop()/smoothStart()`; `smoothCenter()` for form focus; Lenis CSS in `main.css` (`html.lenis`, `.lenis-smooth`, `.lenis-stopped`, `[data-lenis-prevent]`).
  - Scrollbar: tokens `--sb-track`, `--sb-thumb`, `--sb-thumb-hover`, `--sb-thumb-active` in light/dark/no-JS token blocks; `::-webkit-scrollbar*` 12 px rules + `@supports not selector(::-webkit-scrollbar){ html{scrollbar-width:thin;scrollbar-color:...} }`. Use variables (not `:root[data-theme]::-webkit...` selectors, which did not repaint live in Edge).
  - Header CTA: `.header-cta` display none by default, flex 640-939 px and >=1100 px; hidden 940-1099 px on purpose.
- **Homepage (`index.html`, `ar/index.html`) - v4 + v5 polish**:
  - Sections/ids: `.hero.hp-hero` (the `hero` class is required by the scrollspy and cta bar), `#demos` -> `#showcase` (`.hp-tabs [role=tab]#sc-tab-<name>.hp-tab`, `.hp-stage .hp-panel#sc-panel-<name>`, `.hp-frame`, `.hp-shot-img`, `.hp-feats`, `.hp-panel-cta`, `.hp-link`, `.hp-note`), `#services` (`.hp-split`, `.hp-split-head`, `.hp-list`, `.hp-footnote#hosting`), `#process` (`.hp-steps`), `#pricing` (`.quote` original + `#estimator` original), `#faq` (`.hp-faq-grid`, `.hp-faq-head`, `.faq.hp-faq-list`), `#contact` (`.hp-contact-grid`, `.hp-contact-side`, `.contact-list`, `.contact-hours`, `.form-card#briefForm`), `.site-footer`, `#ctabar`.
  - Header: identical markup on home, legal and 404 (nav, theme control, lang switch, CTA, menu). Home nav hrefs are `#home/#demos/#services/#pricing/#contact`; EN legal + 404 use `index.html#...` / `/#...`; AR legal use `../index.html#...`. Scrollspy only activates on the homepage (other pages have no matching hash targets, which is expected).
  - JS: `initShowcase()` (selection + short WAAPI entry, no timers). `initReveal` no longer exists; nothing uses `data-reveal`. `initHeader` adds `.scroll-progress`; `initTheme` adds `.theme-fade`; `initSmoothScroll` (new, called after `initHeader`) runs Lenis; `initPanel` toggles `smoothStop/smoothStart`; `initForm` focus uses `smoothCenter`. `.hero` (hero section), `.form-card`, `.site-footer`, `.doc-head`/`.nf-card` classes are still required by scrollspy/ctabar/entrance animation.
  - CSS: homepage-specific classes are all `hp-*` in `home.css` (14.3 KB raw); `main.css` is 55.5 KB raw after adding motion/Lenis/scrollbar rules; colours/typography come from `main.css` tokens. Primary buttons: ink on content sections (main.css default); inside `.hp-hero` the primary is `var(--amber)` with dark text and the ghost button fills with `var(--dk-ink)`. Hero/panel screenshots now use `srcset` 640/1080 pairs and `sizes`; hero preload uses `imagesrcset`/`imagesizes`.
  - Section separation: `body#home main > section + section{border-top:1px solid var(--line)}`; sections use the shared `.section` padding.
  - Do not reintroduce: `.h-*` v3 classes, `.btn--amber/.btn--clay/.btn--ghost-lt`, ticker, reveal system, auto-advance, Instrument Serif, `Archivo Display` @font-face. Do not remove Lenis's reduced-motion guard, `syncTouch:false`, `#home -> 0` handling or `data-lenis-prevent` on the mobile sheet; do not set `.header-cta` visible between 940-1099 px without re-checking the header at classic scrollbar widths.

---

## 5. QA baseline (last verified 2027-01-01, after the v5 motion / smooth-scroll / font / header pass)

*v5 numbers (final): EN/AR home pages at 12 widths (320-1920) -> overflow 0, 0 page errors; h1 three lines (one phrase per line) at every width (EN 32-59.2 px, AR 30.4-53.6 px); EN desktop 7,703 px / mobile 10,402 px, AR 6,980 / 9,037 px; first load 406 KB raw EN desktop / 376 KB raw EN mobile / 449 KB raw AR (13-14 reqs; ~254 / ~224 / ~293 KB over the wire). Fonts 289 KB on disk (was 696 KB; EN loads 145 KB, AR 185 KB); 10 screenshot files (313 KB); 16 actual HTML pages 0 errors/0 failed requests/0 broken images. Lenis + custom scrollbar + motion verified in Edge/Chromium headed and headless; Firefox/WebKit not available. The v4 and earlier numbers below are historical and superseded where they differ (weight, font sizes, header CTA at 940-1099 px, motion).*

**v5 results (final) - fonts, screenshots, motion, Lenis, scrollbar, header:**
- Fonts: all 9 woff2 subset (total 696 KB -> 289 KB; EN first load 145 KB, AR 185 KB); subset vs original `<h1>` screenshots pixel-identical for EN (499x182) and AR (347x210), diff bbox None; all 16 pages 0 font errors.
- First-load weight (Python http.server, content-length / file sizes): EN desktop 406 KB raw / 14 reqs (fonts 145, shot 59.6, HTML/CSS/JS/Lenis 201) = ~254 KB wire at gzip-9 text sizes; EN mobile 376 KB raw / 14 reqs (hero requests `restaurant-640.webp`, 29.8 KB) = ~224 KB wire; AR desktop 449 KB raw / 13 reqs = ~293 KB wire. main.css 55.5 KB raw / 13.0 gzip; home.css 14.3 KB / 3.8; main.js 49.4 KB / 14.2; lenis.min.js 24.1 KB / 6.8; boot.js 1.4 KB / 0.8; index.html 56.3 KB / 10.1.
- Lenis: `html.lenis` present on the 7 studio pages, absent on all 9 demo pages; wheel delta 900 -> y 354 at 60 ms, 678 at 200 ms, settled 900 (smooth, not a jump). Anchor `#pricing`: scrollY 3104, section top 100 px under an 85 px header, hash `#pricing`, scrollspy `aria-current` on the link, progress bar `scaleX(0.442)` + `is-on`; brand/`#home` -> y 0 (EN) and 0 (AR); AR `#pricing` top 100 with progress transform-origin at the right edge (`1440px 1px`); skip link focuses `#main` (tabindex -1) at y 0.
- Panel & form integration: mobile landscape (740x420) sheet is scrollable with Lenis stopped (`html.lenis-stopped.is-locked`), wheel scrolls the sheet (scrollTop 116), a sheet link closes it (`html.js.lenis`) and lands `#contact` at top 100; form field focus glides the field to viewport centre (rect 423-476 in 900 px viewport, centre 450); select menu wheel scrolls the menu natively and the page stays smooth.
- Reduced motion: fresh context -> `html.js` only, `window.lenis` undefined, hero/doc animation-duration `1e-06s`, `scroll-behavior:auto`; wheel 900 is immediate within 120 ms; anchor jumps instantly (y 3079 after 150 ms); toggling reduced motion live destroys Lenis (`html` -> `js`) and re-creating restores `js lenis` with no errors.
- Tabs: no auto-advance after 3 s (restaurant stays selected), no `aria-live` on the stage; click clinic -> 7 running WAAPI animations at 40 ms, 0 after 700 ms, only `sc-panel-clinic` visible; ArrowDown -> real-estate, End -> store, Home -> restaurant.
- Theme: dark switch sets mode/theme dark, meta `#141210`, bg rgb(20,18,16), ink rgb(242,236,225), `theme-fade` present at 60 ms and removed by 560 ms, localStorage `elpeak-theme=dark`; light restores meta `#F7F4EE`, bg rgb(247,244,238). Legal/404 pages: Lenis, nav, progress bar, doc/nf entrance (`enterUp 0.56s`) and theme toggle all present and error-free (EN + AR + 404).
- Custom scrollbar (headed Edge, classic scrollbars, `innerWidth - clientWidth = 12`): light track rgb(241,236,226), thumb rgb(198,182,158), 60 px tall pill at top; live dark switch repaints track rgb(20,18,16) and thumb rgb(74,63,53); dark switch was verified after scrolling. In headless Edge scrollbars are overlay (sbw 0), so the bar is not visible there; computed pseudo styles still report the dark tokens.
- Header overlap sweep (headed Edge with 12 px scrollbar, EN + AR, widths 640/700/768/900/939/940/980/1000/1024/1040/1080/1099/1100/1120/1200/1280): before the fix nav overlapped `header-end` at 940-1080 (at 1000 the Contact link intercepted clicks on `#themeToggle`); after the `.header-cta` breakpoint fix: 0 overlaps, `scrollWidth - clientWidth = 0` at every width. 640-939 shows theme/lang/CTA/menu; 940-1099 shows nav/theme/lang (no CTA); >=1100 shows theme/lang/CTA + nav.
- Overflow sweep (headless, 12 widths x EN/AR): `scrollWidth - clientWidth = 0`, 0 errors, h1 = 3 lines at 320-1920. The only elements outside the viewport are the off-canvas `.nav-panel` and its links below 940 px (hidden by transform by design).
- All 16 actual HTML files (7 studio + 5 demo indexes + 4 portfolio case pages): 0 console errors, 0 responses >= 400, 0 broken images after opening every demo tab and scrolling to the bottom.
- Regression: estimator (+2 updates, hosting on -> EGP 500, EGP 400, wa.me href updates), FAQ opens, form preview "Hi, I'm Ahmed. / Business: Clinic / ...", send label "Opened in WhatsApp", copy button `is-copied`, scrollspy after anchor click, footer year etc. all still pass.
- Not verified: Firefox and WebKit engines (not installed in the Playwright environment), real phones/tablets (touch scrolling is native by `syncTouch:false`), screen-reader walkthrough.

**Homepage v4 results (historical; superseded by the v5 pass above where numbers differ):**

**Homepage v4 results (final):**
- Overflow sweep 12 widths (320, 360, 390, 480, 600, 768, 900, 1024, 1100, 1280, 1440, 1920) x EN + AR: `scrollWidth - clientWidth = 0`, no page errors, no element outside the viewport. H1 height = 3 lines at every width (single line per phrase, 320-1920).
- All 16 pages at the root (reduced motion where relevant): 0 console errors, 0 responses >= 400, 0 broken images after switching every demo tab and scrolling to the bottom. Legal/404 unaffected by the main.css cleanup.
- Tabs: no auto-advance after 7.5 s (selected stays 0); click clinic shows only `sc-panel-clinic`; ArrowDown from clinic -> real-estate, End -> store, Home -> restaurant; stage has no `aria-live`. All five panel screenshots load on switch.
- Theme: toggling to dark sets mode/theme dark, meta `#141210`, body bg `rgb(20,18,16)`, ink `rgb(211,202,189)`, localStorage `elpeak-theme=dark`; back to light gives meta `#F7F4EE`. The same toggle works on privacy.html (nav visible, links `index.html#...`). AR legal nav links `../index.html#...`.
- Estimator (+2 updates, hosting on -> count 2, year EGP 500, per-batch EGP 400, estSend href updated); FAQ opens; copy email -> clipboard + is-copied; form preview "Hi, I'm Ahmed. / Business: Clinic / ..."; empty submit flags fieldName + fieldMsg; scrollspy marks #demos, #services, #pricing, #contact; mobile ctabar hidden at top and shown past the hero; mobile menu opens, Escape closes and returns focus; mobile tab switch works; 0 errors.
- No-JS: all five panels visible, tab row hidden. Reduced motion: no animations (there are none by default); transitions shortened by main.css.
- Contrast (WCAG 2.x relative luminance, computed on rendered colours): homepage light - ink on paper 15.9, body 8.3, muted 5.4, clay links 6.1, hero ink on --dk ~17.4, hero body 11.4, hero muted 6.7; dark - ink 15.9, body 11.5, muted 7.2, clay 9.4; legal pages light/dark all sampled selectors >= 4.5. No text below 4.5:1 at its rendered size.
- Static (7 studio pages): 0 HTML nesting issues, 0 duplicate IDs, 0 missing aria/for targets, all anchors exist, 1 h1 per page, no heading skips, all imgs have alt + width/height (404 root-absolute links verified in the browser).
- Weight: EN 711 KB raw / 13 reqs (fonts 486 KB, first screenshot 59 KB, text 164 KB raw ~38 KB gzip -> est. 584 KB over the wire), AR 514 KB raw / 12 reqs. main.css 53.0 KB (was 78.8), home.css 13.0 KB (was 49), main.js 43.8 KB. Screenshot set 5 files / 208 KB.


QA was run with Python + Playwright (`channel="msedge", headless=True`) in three modes: (a) `python -m http.server` from the repo root, (b) the same served from a parent folder (subpath `/El-peak-web-service-main/`), and (c) an in-process Cloudflare-Pages-style server (`.html` → 308 clean URL, `/x` → `x.html`, `/dir/` → `dir/index.html`, missing → `404.html` with status 404). Temp QA files live outside the repo (not shipped).

**Homepage redesign round results (v1/v2 — structure & behaviour; sizes superseded by v3):**
- **Overflow sweep** (12 widths 320–1920 × EN + AR home pages): `scrollWidth − clientWidth = 0` everywhere, no page errors, no element sticking outside its column. EN h1 wraps "Custom / websites," only at 320 and 360; one line per phrase from 390 up. AR h1 lines stay single-line 320–1920. Page heights: EN 8,405 px desktop / 12,420 px mobile (was 10,049 / 12,494), AR 8,254 / 11,889.
- **All 16 pages at the root**: 0 console errors, 0 responses ≥ 400, 0 broken images (after switching every showcase tab and scrolling to the bottom), 0 horizontal overflow on the 14 non-home pages. Legal pages + 404 still pass (they do not load `home.css`).
- **Showcase tabs**: click selects the right panel (`aria-selected`, roving `tabindex`, only one `hidden=false`); ArrowDown / End / Home move focus and selection; all five panel screenshots load on switch; auto-advance fires at ~6.5 s (0 → 1), does not fire under `prefers-reduced-motion`, pauses while hovered and resumes after the pointer leaves; with JS disabled all five panels are visible and the tab row is hidden.
- **Other interactions**: estimator +2 updates → count 2 and `estSend` href updates; hosting switch → "EGP 500"; theme menu → `data-mode=dark`, `data-theme=dark`, `localStorage elpeak-theme=dark`, home tokens switch (bg `rgb(20,17,14)`, card `rgb(32,28,23)`), light restores; copy email → clipboard `el-peak@el-peak.cloud` + `is-copied`; quick chip + select + name → preview "Hi, I'm Ahmed. / Business: Clinic / …"; empty submit flags `fieldName` + `fieldMsg` and focuses `fName`; FAQ opens; scrollspy marks `#pricing`; mobile: ctabar hidden at top and shown past the hero, nav panel opens, Escape closes and returns focus to `#navToggle`, mobile tab pill switches panel — 0 console/page errors throughout.
- **Clean-URL emulation**: `/` and `/ar/` return 200 with canonical equal to `https://el-peak.cloud/` (or `/ar/`), 0 redirects on load, 0 errors; clicking a showcase "Open live demo" lands on `/demos/restaurant/` (200).
- **Static (both home pages)**: 0 HTML nesting issues, 0 duplicate IDs, 0 missing `aria-*`/`for` targets, all `href="#..."` anchors exist, all local files exist, 1 `h1`, no heading skips, all 9 `<img>` have `alt` + width/height.
- **Weight (uncompressed, first load, mobile viewport)**: EN 903 KB / 18 requests (AR 873 KB / 17). Breakdown: fonts 508 KB, screenshots 167 KB (hero collage 720/390 shots + first showcase panel), text 227 KB (HTML 62, main.css 76, home.css 39, main.js 45, boot, favicon) which Cloudflare serves compressed (≈50 KB gzipped → estimated ≈727 KB over the wire). The remaining four showcase panels load lazily on tab switch (+152 KB total). Screenshot set: 9 WebP files, 319 KB total.
- **Visual review**: full-page screenshots at 1440 (EN light, EN dark `data-theme=dark`, AR light) and 390 (EN, AR) — hero collage, showcase, cards, process band, pricing cards, estimator, FAQ, contact card, footer all reviewed.
- **Repo hygiene**: text files UTF-8 no BOM, LF only; `assets/img/shots/` has no unused files (unused 390px captures deleted).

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
- **Homepage screenshots are real captures (responsive pairs)**: `assets/img/shots/{restaurant,portfolio,clinic,real-estate,electronics}-{1080,640}.webp` (1080x675 + 640x400, WebP q76, 10 files / 313 KB). Restaurant is shared by hero + tab 01. If a demo's first screen changes, re-capture at 1440x900 with Playwright, resize to 1080x675, derive 640x400 (PIL Lanczos), q76; update `SOURCES.txt` section 8.
- **Fonts are Unicode-subsets**: 9 files / 289 KB on disk; EN loads 145 KB, AR 185 KB. Coverage: all site characters + Basic Latin/Latin-1/punctuation/arrows + Arabic block U+0600-06FF + presentation forms. Subset titles are pixel-identical to the originals. Re-subset with fontTools if new glyphs/scripts are added; none of the fonts declares a Reserved Font Name.
- **Homepage weight is now ~406 KB raw EN desktop / 376 KB mobile / 449 KB AR** (~254 / ~224 / ~293 KB over the wire at gzip-9 text sizes; 14/14/13 reqs). Fonts are 145 KB EN / 185 KB AR loaded; first screenshot 60 KB (30 KB on phones); text raw ~201 KB -> ~49 KB gzip. Do not add fonts back.
- **Homepage theme**: light + dark both supported through the shared `main.css` tokens; the hero is a dark ink band in both themes by design. The appearance control is back on the homepage and primary in `privacy.html` / `ar/privacy.html` section 6 again includes home pages.
- **Homepage buttons**: content sections use the shared ink `.btn--primary` + outline `.btn--ghost`; only inside `.hp-hero` is the primary amber. Do not add `.btn--amber`, `.btn--clay` or `.btn--ghost-lt`.
- **Motion / scroll / scrollbar**: motion tokens `--dur-1..4`, `--ease-enter`; one-time hero/doc/404 entrance; WAAPI tab switch; 340 ms `.theme-fade`; clay `.scroll-progress` hairline; Lenis 1.3.32 vendored (7 studio pages only) with reduced-motion teardown and native touch; custom 12 px webkit scrollbar via `--sb-*` tokens + Firefox thin `scrollbar-color` fallback. Header CTA hidden 940-1099 px to keep the nav from colliding with it.
- **Optional / not done**: `_headers` caching or security rules for Cloudflare Pages; full Arabic translations of the demos; Firefox/WebKit + real-device testing; `<picture>` art direction (the 640/1080 `srcset` exists); hero H1 wraps by design into three fixed lines (one phrase per line at 320-1920).

---

## 7. Work log

| Date | Work | Files touched |
|------|------|---------------|
| 2027-01-01 | Compliance & content pass (portfolio persona + Riwaq Atelier, imagery, EN/AR copy, restaurant/clinic/electronics edits, docs/manifest/sources) | main site, portfolio demo, docs/assets (see `progress.md`) |
| 2027-01-01 | Portfolio QA: process-grid fix, Riwaq wordmark container sizing, hero status specificity fix; full index + 4 case audits and sweep | `demos/portfolio/css/portfolio.css` |
| 2027-01-01 | Added `progress.md` and `hand-off.md` | `progress.md`, `hand-off.md` |
| 2027-01-01 | Launch-fixes round: `https://el-peak.cloud/` clean-URL canonicals + sitemap/robots; font preload fix; demo/case meta + 5 OG crops; all demo photos → WebP (8.48 → 4.30 MB / 4,513,364 bytes) + 6 home previews; privacy policy factual sync to Cloudflare Pages (EN+AR); AR demos-language note; `assets/licenses/OFL-1.1.txt`; `404.html` root-absolute rewrite (base script removed); docs/QA | see `progress.md` → Files changed |
| 2027-01-01 | Homepage redesign "The Showroom" (user request): new `assets/css/home.css`; `index.html` + `ar/index.html` rewritten (dark hero + screenshot collage, tabbed demo showcase, merged why cards + hosting strip, process band, pricing cards + estimator, two-column FAQ, dark contact card + form, dark footer); `initShowcase()` replaces `initDemos`/`initImageSkeletons`/`initSteps` in `main.js`; 9 demo screenshots in `assets/img/shots/`; Instrument Serif italic added for accent; SOURCES §8, licences, README, progress, hand-off updated | `index.html`, `ar/index.html`, `assets/css/home.css` (new), `assets/js/main.js`, `assets/fonts/instrument-serif-italic-latin.woff2` (new), `assets/licenses/OFL-instrumentserif.txt` (new), `assets/img/shots/*` (new), `assets/img/demo-*.webp` (6 retired files removed), docs (`SOURCES.txt` §6 note + §8, licences, README, progress, this file) |
| 2027-01-01 | Homepage premium pass v3 (owner: colours/sections inconsistent, buttons need motion): `home.css` rewritten to one dark-only system (glass panels, single amber accent, amber gradient buttons with sheen + lift, ticker, amber eyebrows, unified FAQ/pricing/contact/footer); appearance control removed from both home headers; `boot.js` meta guard; privacy §6 EN/AR appearance-control wording; docs/QA | `assets/css/home.css`, `index.html`, `ar/index.html`, `assets/js/boot.js`, `privacy.html`, `ar/privacy.html`, `README.md`, `hand-off.md`, `progress.md` |
| 2027-01-01 | Homepage editorial rebuild v4 (anti-AI audit brief): homepage returned to the shared warm editorial system with light+dark and the appearance control back; new hero cover with one real screenshot, text demo index, ruled lists, original quotation+estimator reused, shared footer; removed glass/glow/grain/ticker/italic serif/auto-advance/scroll-reveal; main.css legacy blocks and reveal system deleted (78.8 -> 53 KB); legal pages + 404 given the shared nav and CTA label; privacy section 6 wording restored; Instrument Serif + 4 screenshots removed; docs updated | `index.html`, `ar/index.html`, `assets/css/home.css`, `assets/css/main.css`, `assets/js/main.js`, `assets/js/boot.js`, `privacy.html`, `ar/privacy.html`, `terms.html`, `ar/terms.html`, `404.html`, `assets/img/shots/*`, `README.md`, `hand-off.md`, `progress.md`, `THIRD_PARTY_LICENSES.txt`, `assets/img/SOURCES.txt` |
| 2027-01-01 | v5 motion / scroll / font / responsive pass (owner asked to fix v4 gaps, improve animations with research, add custom scrollbar and Lenis-style smooth scroll): fonts Unicode-subset (696 -> 289 KB, pixel-identical titles); 640x400 screenshot variants + `srcset`/`sizes`/`imagesrcset`; hero + doc/404 one-time entrance, WAAPI tab entry, 340 ms theme cross-fade, clay reading-progress hairline, screenshot hover zoom; Lenis 1.3.32 vendored (MIT) + `initSmoothScroll` (anchors, skip link, panel stop/start, form centring, live reduced-motion teardown); custom 12 px pill scrollbar driven by `--sb-*` tokens (+ Firefox fallback); header CTA breakpoint fix for 940-1099 px overlap found in headed QA; docs updated | `index.html`, `ar/index.html`, `privacy.html`, `terms.html`, `ar/privacy.html`, `ar/terms.html`, `404.html`, `assets/js/vendor/lenis.min.js` (new), `assets/licenses/MIT-lenis.txt` (new), `assets/fonts/*` (9 subset), `assets/css/main.css`, `assets/css/home.css`, `assets/js/main.js`, `assets/img/shots/*` (5 new 640 variants), `README.md`, `hand-off.md`, `progress.md`, `THIRD_PARTY_LICENSES.txt`, `assets/img/SOURCES.txt` |

---

## 8. How to update this file

At the end of **every task** (even small ones):

1. Update **Last updated** at the top.
2. Add a row to the **Work log** table: date, one-line summary, files touched.
3. If something changed in the codebase, update **Current state**, **Key files & selectors**, **QA baseline** or **Open items** so they match reality.
4. Update `progress.md` too if the user-visible status or completed milestones changed.
5. Keep both files accurate — a new session trusts them as the source of truth.
