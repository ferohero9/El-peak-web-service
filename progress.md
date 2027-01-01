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
| Homepage editorial rebuild v4 (final): brand warm editorial system, light + dark themes, dark ink cover hero with one real screenshot, text demo index, ruled lists, original quotation + estimator, shared header/footer, no glass/glow/grain/ticker/italic serif/auto-motion | Complete, QA passing |
| Motion, smooth scroll, scrollbar, font & responsive pass v5 (final): Unicode-subset fonts (696 -> 289 KB), responsive 640/1080 screenshots, purposeful animation system, Lenis 1.3.32 smooth scrolling (studio pages only; native touch; off for reduced motion), custom themed scrollbar, header CTA overlap fix (940-1099 px) | Complete, QA passing |
| Docs, licences, sources, manifest, sitemap | Up to date |
| Git / deploy | Not a git repo in this folder; deploys are made by Cloudflare Pages from the connected GitHub repo (the assistant never commits, pushes or deploys) |

Tech constraints kept throughout: plain HTML, CSS and vanilla JavaScript, plus one vendored MIT library explicitly requested by the owner (Lenis 1.3.32, `assets/js/vendor/lenis.min.js`, studio pages only). No frameworks, build step, npm dependencies, backend, database, paid APIs or CDNs.

## Project snapshot

- **Hosting**: Cloudflare Pages on the custom domain **`https://el-peak.cloud/`** (GitHub repo connected to the Pages project; repo root = published directory; `_redirects` and `404.html` are honoured). Pages serves clean URLs (`/privacy`, `/demos/restaurant/`, `/demos/portfolio/work/riwaq`), which are the canonical forms; in-page links stay relative `*.html` so local previews keep working.
- **Main site**: `index.html`, `privacy.html`, `terms.html`, `404.html` and Arabic counterparts under `ar/`. All studio pages share the Light / Dark / System appearance toggle stored in `localStorage` (`elpeak-theme`). Contact via WhatsApp and email only. The homepage uses the shared warm editorial design system (`assets/css/main.css`: cream/ink/clay in light, warm charcoal in dark) plus a small editorial layout layer (`assets/css/home.css`). Studio pages (not the demos) also get Lenis smooth scrolling for wheel/programmatic scroll (native touch, off under reduced motion), a custom 12 px brand scrollbar with light/dark tokens, and the purposeful motion system (one-time hero/doc entrance, short tab entry, 340 ms theme cross-fade, clay reading-progress hairline).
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

## Completed — motion, smooth scroll, scrollbar, font & responsive pass v5 (latest)

Follow-up to the v4 gap list, on the owner's request ("fix those problems", improve animations with research, custom scrollbar, Lenis-style smooth scrolling). No pricing, copy facts, demos or legal wording changed.

- **Fonts subset (fixed weight)**: all 9 studio `.woff2` files Unicode-subset with fontTools (all site characters + Basic Latin/Latin-1/punctuation/arrows + Arabic block + presentation forms; layout features kept; no Reserved Font Name declared). 696 KB -> 289 KB on disk; EN first load 145 KB, AR 185 KB. Subset vs original EN/AR `<h1>` renders are pixel-identical.
- **Responsive screenshots (fixed)**: 5 new 640x400 variants (`-640.webp`) beside the 1080x675 files (10 files, 313 KB); both home pages use `srcset` + `sizes` on hero and panels; hero preload uses `imagesrcset`/`imagesizes` and carries the 640 candidate. Verified 390 px requests the 640 shot (29.8 KB), 1440 px the 1080 shot (59.6 KB).
- **Motion (research-based, NN/g)**: tokens `--dur-1..4` (.12/.24/.36/.56 s) + `--ease-enter`; one-time hero rise (45 ms stagger, 0.46-0.54 s), one-time legal `.doc-head` / 404 `.nf-card` rise; showcase tab switch plays a 260-420 ms WAAPI panel/screenshot/facts entry (cancels on rapid clicks); 340 ms `html.theme-fade` colour cross-fade; header gets a clay reading-progress hairline + subtle stuck shadow; screenshot hover push-in on fine pointers only; inset focus ring on framed links. No scroll reveals, tickers, parallax or auto-advance.
- **Lenis smooth scrolling**: Lenis 1.3.32 (MIT) vendored at `assets/js/vendor/lenis.min.js` + `assets/licenses/MIT-lenis.txt`, loaded on the 7 studio pages only. `initSmoothScroll()`: lerp 0.1, autoRaf, smoothWheel, `syncTouch:false` (native touch), allowNestedScroll, stopInertiaOnNavigate, respectReducedMotion; custom same-page anchor handler (hash update, skip-link focus, `#home` -> 0, CSS scroll-padding offset); live teardown/re-init when `prefers-reduced-motion` flips. Mobile sheet calls `lenis.stop()/start()` and is `data-lenis-prevent`; form field focus uses Lenis-centred scrolling. 24.1 KB raw / 6.8 KB gzip.
- **Custom scrollbar**: 12 px brand pill (sand track, inset thumb, clay hover/active) via `::-webkit-scrollbar` driven by `--sb-*` theme tokens; Firefox fallback `scrollbar-width:thin` + `scrollbar-color` via `@supports not selector(::-webkit-scrollbar)`. Verified in headed Edge: light track rgb(241,236,226)/thumb rgb(198,182,158); live dark switch repaints to track rgb(20,18,16)/thumb rgb(74,63,53).
- **Header overlap fix**: classic scrollbars exposed a 940-1080 px header collision (nav overlapped theme/lang; at 1000 px Contact intercepted the theme toggle). `.header-cta` now shows 640-939 px (mobile header with sheet) and >=1100 px (wide desktop), hidden 940-1099 px. EN + AR headed sweep 640-1280 px: 0 overlaps, 0 overflow.
- **Weight**: EN desktop 406 KB raw / 14 reqs (~254 KB wire), EN mobile 376 KB raw (~224 KB wire), AR desktop 449 KB raw / 13 reqs (~293 KB wire); was 711 / 514 KB raw. CommonJS sizes: main.css 55.5 KB raw (13.0 gzip), home.css 14.3 KB (3.8), main.js 49.4 KB (14.2), lenis 24.1 KB (6.8).
- **Checked**: 12 widths x EN/AR overflow 0, 0 errors, h1 3 lines at 320-1920; all 16 actual HTML pages 0 console errors / 0 failed requests / 0 broken images; Lenis wheel smoothness (y 354/678/900 at 60/200/1800 ms), anchors EN+AR (section top 100 px under 85 px header, hash + scrollspy), brand -> top 0, skip link focus; mobile landscape sheet scroll + link click; form centre (450 in 900); reduced motion immediate + live toggle; tabs WAAPI 7 anims + keyboard; theme fade + localStorage + meta; legal/404 regression; header overlap sweep headed; custom scrollbar light/dark headed. Firefox/WebKit and real devices not available.

## Completed — homepage editorial rebuild v4 (earlier same day; v5 above supersedes its weight/motion/header numbers)

Owner-supplied anti-AI design audit brief (Scalr "20 signs", QuickOnlineTips "15 signs", NN/g). v3 (dark-only obsidian/amber glass page) was replaced; the homepage is back inside the brand's warm editorial system and shares its tokens/components with the legal pages again.

- **One brand system, both themes**: light cream/ink/clay or warm charcoal, both first-class; Light/Dark/System control restored on the homepage (`boot.js` updates `theme-color` on every studio page again). Hero is a dark ink cover band (`--dk` tokens) in both themes, with a restrained amber wash.
- **Hero**: solid Archivo headline (no italic serif, no stretched/expanded font), one concrete paragraph (EGP 1,500, half to start, half before handover, source files yours), amber primary + outline button, one plain facts line, and one real 1080x675 demo screenshot in a hairline browser frame with caption linking to the live demo.
- **Demos**: numbered text index (01-05, vertical rows with hairline rules; horizontal scrolling tabs on phones) beside a 1080x675 screenshot, four factual lines, ink "Open live demo" button and a link to pricing. No auto-advance, no `aria-live`, no timers, no pills, no glass, no glow. Without JS all five panels stack and the tabs hide.
- **What you get**: sticky heading left + ruled five-item list right + hosting/domain footnote (`#hosting`). **How it works**: three steps on one hairline row. **Pricing**: original printed-quotation component (`.quote`, `.addons`, `.fine`) + original estimator (`#estimator`) reused from `main.css`. **FAQ**: sticky heading + original `details.faq-item` accordion. **Contact**: original contact rows + hours + form card. **Footer/sticky bar**: shared main.css styles only.
- **Copy rewritten (EN + AR)**: concrete sentences, no em dashes, no paired rhetorical headings, no repeated claims; every price, payment term, disclaimer, working-hours and contact fact kept exact; natural Arabic mirror.
- **Removed**: Instrument Serif font + licence, 4 unused screenshots (720px variants, clinic-390), glass/glow/grain/ticker/sheen/scroll-reveal system, `initReveal`, showcase timers, 95 dead legacy classes in `main.css` (78.8 -> 53.0 KB), `home.css` rewritten 49 -> 13 KB, screenshots resized to 5 x 1080x675 (208 KB).
- **Header/footer/legal**: legal pages and 404 gained the primary nav and the same "Chat on WhatsApp" CTA label (Arabic equivalent too); Privacy section 6 factual wording restored to "(home, legal and 404 pages)" and its Arabic equivalent. No other legal text touched.
- **Checked**: 12 widths x EN/AR overflow 0, no page errors; h1 one line per phrase 320-1920; 16 pages 0 console errors / 0 failed requests / 0 broken images; tabs (click + keys, no auto-advance), theme toggle + meta, estimator, form preview + validation, copy, FAQ, scrollspy, mobile menu, ctabar, no-JS, legal nav + theme; contrast sampled (all normal text >= 4.5:1; muted 5.4 light / 7.2 dark; hero muted 6.7). First load 711 KB raw EN (13 reqs, ~584 KB wire) / 514 KB AR (12 reqs).

## Completed — homepage premium pass v3 (superseded by v4)

The owner liked the v1 hero but said colours did not match, sections looked unrelated and the buttons needed animation. v3 rebuilds the homepage look as one system (rules written at the top of `home.css`):

- **One dark surface everywhere**: obsidian `#0B0A08` base from header to footer; every section is a transparent layer with a hairline top rule and a faint amber/ember glow. The old paper/sand/dark alternation is gone.
- **One accent**: amber `#F3B254` for eyebrow numbers + rules, italic accent phrases, ticker dots, active tab, icons, checks, links and focus rings. Ember `#E0714A` appears only inside background glows.
- **One card language**: glass panels (faint ivory gradient + hairline + inset light + deep shadow) on every card, the pricing cards, estimator, FAQ rows, contact card and form; hover lifts 5px with an amber border and glow.
- **Animated buttons**: all CTAs now use `.btn--primary` (amber gradient pill with sheen sweep on hover/focus, 2px lift, arrow nudge, warm glow, press scale) or `.btn--ghost` (outline pill that fills amber on hover). Old `btn--amber` / `btn--clay` / `btn--ghost-lt` removed. Motion disabled under reduced motion.
- **New**: hairline ticker marquee under the hero (services + sectors, pauses on hover, static under reduced motion); trust facts as amber-dot chips; transparent header turning frosted glass when scrolled; breathing glow behind the hero; FAQ glass rows with amber chevron circle; stretched pricing card with the CTA pinned to the bottom; grain overlay at 5%.
- **Appearance toggle removed from the homepage** (both languages): home pages are dark-only with `color-scheme: dark` and static `theme-color #0B0A08`; legal pages and 404 keep Light/Dark/System. `boot.js` now updates `theme-color` only on pages that have the control. Privacy Policy §6 EN/AR updated to say the appearance control is on "the legal pages and the 404 page".
- **Checked**: EN + AR overflow sweep 320–1920 (0 overflow, 0 errors), ticker/buttons/tabs/auto-advance/reduced motion/no-JS, estimator, form preview + validation, copy, FAQ, scrollspy, mobile menu + ctabar, legal + 404 theme toggle and meta, desktop + mobile screenshots reviewed. First load 911 KB raw EN / 880 KB AR (≈728 KB wire). Desktop height 8,958 px EN / 8,780 px AR.

## Completed — homepage redesign "The Showroom"

Requested by the owner ("the homepage looks worse than the demos"). Demos, legal pages and 404 were not touched. Details and QA numbers are in `hand-off.md` §3 (Homepage redesign) and §5.

- **New look**: espresso/terracotta/amber palette on warm paper, Archivo at weight 900 / slightly expanded for headlines with an amber Instrument Serif italic accent (Latin) or IBM Plex Sans Arabic 700 (Arabic). New `assets/css/home.css` scoped to `body#home`, loaded only by `index.html` and `ar/index.html`; `main.css` header/theme/forms reused with homepage overrides (dark header, amber CTA).
- **Hero**: dark, with a collage built from real screenshots of the demo sites (`assets/img/shots/`): Al-Noor Kitchen in a browser frame, portfolio and real-estate cards behind, clinic in a phone frame, "5 live demos" pill. Headline "Custom websites, built once, *owned outright.*", one-line subcopy, amber "See the five live demos" + ghost "WhatsApp me", trust row (EGP 1,500 one-time · source files handed over · ordinary cPanel hosting).
- **Showcase `#demos` first**: five accessible tabs (Al-Noor Kitchen, Omar Haddad, Noor Dental Clinic, Madaar Properties, Nile Mobiles) with a large real screenshot per demo, four feature bullets, "Open live demo" and "See what a site like this costs". Keyboard (Arrows/Home/End), mobile pill row, gentle desktop auto-advance that stops on first interaction, off under reduced motion; all panels visible without JS. Fictional-brands note kept; "Like one of these?" WhatsApp strip under it.
- **Merged sections**: old "What gets built" text rows and "The working terms" ledger were removed; "Why it works" has six cards (WhatsApp orders, speed, plain files on cPanel, mobile-first, full source handover, updates) plus the `#hosting` cPanel hosting/domain strip. **Process** is a dark three-step band.
- **Pricing**: dark featured card (Website development EGP 1,500, same six inclusions, "Order this build" → same WhatsApp link, "EGP 750 to start · EGP 750 after you preview the finished page"), Custom web apps EGP 5,000 card, add-on card (Hosting 500/yr, Domain 200/mo, Updates 400/batch — same wording), "All prices are in Egyptian Pounds." The estimator keeps its markup, ids and logic, re-skinned.
- **FAQ / contact / footer**: two-column FAQ with the six original answers; dark contact card (WhatsApp button, copy rows, working hours) beside the original brief form; dark footer; sticky mobile CTA bar unchanged.
- **JS**: `initShowcase()` added to `assets/js/main.js`; `initDemos`, `initImageSkeletons`, `initSteps` removed with their boot calls. Everything else (theme, header, scrollspy, panel, reveal, estimator, form, copy, ctabar, year) untouched.
- **Assets/docs**: `assets/img/shots/` nine WebP captures (319 KB: 720×450 hero shots, 390×844 phone, 1080×675 panels); the six old `assets/img/demo-*.webp` preview crops were retired and deleted (provenance kept in `SOURCES.txt` §6); `assets/fonts/instrument-serif-italic-latin.woff2` + `assets/licenses/OFL-instrumentserif.txt` copied unmodified from the portfolio demo; `SOURCES.txt` §8, `THIRD_PARTY_LICENSES.txt`, `README.md`, `hand-off.md` updated.
- **Checked**: 12 widths × EN/AR no overflow or errors; all 16 pages still 0 console errors / 0 broken images; showcase tabs, auto-advance, estimator, form preview/validation, copy, theme, scrollspy, mobile menu, ctabar, no-JS fallback and Cloudflare clean-URL behaviour all pass; light + dark + mobile screenshots reviewed. Page height EN desktop 10,049 → 8,405 px; first load 778 → 903 KB raw (≈727 KB over the wire with compression; +22 KB font, +39 KB CSS, +~167 KB screenshots).

## Completed — launch fixes round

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
| Motion / scroll / font / responsive pass v5 (2027-01-01) | `index.html`, `ar/index.html` (640/1080 `srcset` + preload `imagesrcset`, Lenis script tag), `privacy.html`, `terms.html`, `ar/privacy.html`, `ar/terms.html`, `404.html` (Lenis script tag), `assets/js/vendor/lenis.min.js` (new), `assets/licenses/MIT-lenis.txt` (new), `assets/fonts/*` (9 subset), `assets/css/main.css` (motion tokens, entrance, theme fade, Lenis CSS, custom scrollbar, Lenis + progress, header CTA breakpoint), `assets/css/home.css` (entrance, hero entrance, hover zoom, focus ring), `assets/js/main.js` (initSmoothScroll, progress hairline, theme fade, WAAPI tab entry, panel stop/start, smoothCenter), `assets/img/shots/*` (5 new 640 variants), `README.md`, `hand-off.md`, `progress.md`, `THIRD_PARTY_LICENSES.txt`, `assets/img/SOURCES.txt` |
| Homepage editorial rebuild v4 (2027-01-01) | `index.html`, `ar/index.html` (rewritten main + header with theme control), `assets/css/home.css` (rewritten), `assets/css/main.css` (legacy blocks + reveal removed), `assets/js/main.js` (`initShowcase` simplified, `initReveal` removed), `assets/js/boot.js` (meta restored), `privacy.html`, `ar/privacy.html` (section 6 wording), `terms.html`, `ar/terms.html`, `404.html` (nav + CTA label), `assets/img/shots/*` (4 removed), `assets/fonts/instrument-serif-italic-latin.woff2` + `assets/licenses/OFL-instrumentserif.txt` (removed), `README.md`, `hand-off.md`, `progress.md`, `THIRD_PARTY_LICENSES.txt`, `assets/img/SOURCES.txt` |
| Homepage premium pass v3 (2027-01-01) | `assets/css/home.css` (rewritten), `index.html`, `ar/index.html` (theme control removed, ticker added, button classes unified, meta), `assets/js/boot.js` (meta guard), `privacy.html`, `ar/privacy.html` (§6 wording), `README.md`, `hand-off.md`, `progress.md` |
| Homepage redesign (2027-01-01) | `index.html`, `ar/index.html` (rewritten main + head preloads/styles + nav order/CTA), `assets/css/home.css` (new), `assets/js/main.js` (`initShowcase` replaces `initDemos`/`initImageSkeletons`/`initSteps`), `assets/fonts/instrument-serif-italic-latin.woff2` (new), `assets/licenses/OFL-instrumentserif.txt` (new), `assets/img/shots/*` (9 new WebPs), `assets/img/demo-*.webp` (6 retired preview files removed), `assets/img/SOURCES.txt` (§6 note + new §8), `THIRD_PARTY_LICENSES.txt`, `README.md`, `hand-off.md`, `progress.md` |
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
- **Homepage screenshots**: `assets/img/shots/{restaurant,portfolio,clinic,real-estate,electronics}-{1080,640}.webp` (10 files, 313 KB); responsive pairs via `srcset`/`sizes`; re-capture both sizes if a demo's first screen changes (`SOURCES.txt` section 8).
- **Homepage theme + fonts + motion**: both themes on every studio page; fonts subset to 9 files / 289 KB (EN loads 145 KB, AR 185 KB; re-subset if new glyphs are added); Lenis 1.3.32 vendored, studio pages only, native touch, off under reduced motion; custom 12 px scrollbar via `--sb-*` tokens; header CTA hidden 940-1099 px. Primary buttons are ink on content and amber only inside the dark hero.
- **Optional polish**: `_headers` caching/security rules for Cloudflare Pages (not added); full Arabic demo translations (not requested); Firefox/WebKit + real-device testing; `<picture>` art direction (the 640/1080 `srcset` exists); first load is ~406 KB raw EN desktop / ~376 KB mobile / ~449 KB AR (~254 / ~224 / ~293 KB wire).
