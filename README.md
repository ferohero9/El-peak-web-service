# El-Peak Studio — Static Website

Static marketing site and five interactive demo templates for **El-Peak Studio**, an independent web-development studio in Alexandria, Egypt.

Built with plain HTML, CSS, and vanilla JavaScript plus one small vendored library (Lenis 1.3.32, MIT, for smooth scrolling). No frameworks, no build step, no database, and no npm dependencies.

## Design System

All studio pages share one warm, editorial design system defined in `assets/css/main.css` (light and dark themes, see below). The homepage adds its own editorial layout in `assets/css/home.css` (cover hero, demo index, ruled lists) on the same tokens and components; the five demos keep their own identities.

- **Palette**: paper (`#F7F4EE`), sand (`#EEE8DC`), surface (`#FFFEFA`), ink (`#141B1E`), muted ink (`#5B656E`), clay accent (`#A84B26` / `#96431F`), and a dark ink cover band (`#12181B`) with amber accents (`#DFA23C`) for the homepage hero. Dark mode uses a warm charcoal base (`#141210`, layered `#1A1714` / `#211D19` / `#29241F`), off-white ink (`#F2ECE1`), and lifted clay (`#DD8659` / `#EFA87D`).
- **Languages**: English LTR (`index.html`, `privacy.html`, `terms.html`) and Arabic RTL (`ar/index.html`, `ar/privacy.html`, `ar/terms.html`).
- **Typography**: Self-hosted, Unicode-subset web fonts (`Archivo`, `IBM Plex Sans`, `IBM Plex Sans Arabic`, `JetBrains Mono`) declared in `assets/css/main.css` and used the same way on every studio page: Archivo 600-800 for headings, IBM Plex Sans 400/500/600 for text, IBM Plex Sans Arabic for Arabic, JetBrains Mono only for small functional labels (prices, step numbers, form counters). No italic display serif.
- **Icons & Logo**: Original inline SVG brand mark and icons.

### Appearance (Light / Dark / System)

The studio pages (`index.html`, `404.html`, the legal pages, and their `/ar/` counterparts) include a three-way appearance control in the header:

- **Options**: Light, Dark, and System. System follows `prefers-color-scheme` and updates live when the OS switches while the page is open; explicit Light/Dark ignore OS changes.
- **Persistence**: the choice is stored in `localStorage` under `elpeak-theme` (`light`, `dark`, or `system`) and shared between English and Arabic pages. Nothing is sent to a server.
- **No flash / no-JS**: `assets/js/boot.js` runs in `<head>` before first paint, adds `html.js`, resolves System, and sets `data-mode` (the chosen option) and `data-theme` (the resolved `light` or `dark`) on `<html>`. Without JavaScript, the `@media (prefers-color-scheme: dark)` block in `main.css` supplies the dark tokens and the control is hidden.
- **Theming contract**: every surface, text, border, focus ring, shadow, control and scrollbar token is a CSS custom property in `:root` (light) and overridden in `:root[data-theme="dark"]` (mirrored in the no-JS media block). `color-scheme` and `<meta name="theme-color">` are kept in sync with the resolved theme so native controls, scrollbars, and browser chrome match. The homepage hero's browser frame uses fixed dark values because it always sits on the dark cover band.
- **Accessibility**: the control is a real button (`aria-expanded` / `aria-controls`) that discloses a three-option menu with `aria-pressed`, icons plus text labels, tick marker on the active option, arrow/Home/End/Escape keyboard support, outside-click/focus-out dismissal, focus return to the toggle, and a polite live-region announcement on change. Focus rings use `--focus-ring`, error states use `--danger` plus an icon and text (never colour alone), and border/control tokens meet 3:1 against their surfaces.
- **Demos**: the five mini-sites under `demos/` keep their own visual identities and do not use this toggle. The homepage hero is a dark ink cover band in both themes (using the `--dk` tokens); everything else on the page follows the chosen light or dark theme.
- **Switch feedback**: changing the option adds `html.theme-fade` for ~340 ms, a short colour cross-fade of the token-driven surfaces; it is skipped for `prefers-reduced-motion`.

### Motion, smooth scrolling & scrollbar

Motion is feedback first, following the NN/g guidance used for this round (most motion 100-500 ms, ease-out for entrances, exits slightly shorter, no motion that makes people wait, respect `prefers-reduced-motion`).

- **Tokens**: `--dur-1 .12s` (press/hover feedback), `--dur-2 .24s` (menus, state changes), `--dur-3 .36s` (sheet, sticky bar, accordion), `--dur-4 .56s` (one-time page entrance); `--ease-out`, `--ease-io`, `--ease-enter` (snappy decelerate), `--ease-drop`, `--ease-pop`. The theme cross-fade uses a fixed 300 ms colour transition (class removed at 340 ms). Only transform, opacity, colour and clip/height (FAQ) are animated.
- **Where motion lives**: a single top-of-page entrance (homepage hero copy + screenshot rise once, 45 ms apart; legal `.doc-head` and 404 `.nf-card` rise once); showcase switches play a 260-420 ms panel/screenshot/facts entry via the Web Animations API; interactive feedback on buttons, tabs, accordion, copy buttons, mobile sheet and sticky CTA bar; the header gains a clay reading-progress hairline while scrolling. There are no scroll-triggered reveals, tickers, parallax, auto-advance or looping animations.
- **Smooth scroll (Lenis)**: `assets/js/vendor/lenis.min.js` (Lenis 1.3.32, MIT; licence in `assets/licenses/MIT-lenis.txt`) is loaded on the seven studio pages only, never in the demos. `initSmoothScroll()` in `main.js` starts it with `lerp: 0.1`, `autoRaf: true`, `smoothWheel: true`, `syncTouch: false`, `allowNestedScroll: true`, `stopInertiaOnNavigate: true` and `respectReducedMotion: true`. Touch scrolling stays native; keyboard scrolling and focus behaviour are untouched. Same-page hash links (`#demos`, `#pricing`, skip link, brand) glide with Lenis and update the hash; target offset comes from `html { scroll-padding-top: calc(var(--head-h) + 16px) }`. The mobile sheet calls `lenis.stop()` while open and is marked `data-lenis-prevent` so its own scroll stays native; opening/closing keeps the scroll lock in sync. With `prefers-reduced-motion: reduce` Lenis is never created (and is destroyed if the preference flips live), so the browser's native instant scroll is used.
- **Custom scrollbar**: a 12 px pill scrollbar in the brand system. Chromium/Safari use the `::-webkit-scrollbar` rules in `main.css` (sand track, inset sand/clay thumb, clay on hover/active); Firefox gets the standard thin scrollbar in the same colours via `@supports not selector(::-webkit-scrollbar)`. Colours are theme tokens `--sb-track`, `--sb-thumb`, `--sb-thumb-hover`, `--sb-thumb-active` (light and dark + no-JS OS fallback), so the bar follows theme switches live. The horizontal demo tab row on phones keeps its scrollbar hidden by design.

### Homepage (`index.html`, `ar/index.html`)

The homepage follows the same warm editorial system as the legal pages (light cream/ink/clay, or the warm dark theme) and adds only an editorial layout layer in `assets/css/home.css`, scoped to `body#home`. Shared pieces come straight from `main.css`: header with the Light/Dark/System control, buttons, the printed quotation, estimator, FAQ, contact rows, brief form, footer and sticky bar. Both themes are first-class and the appearance control is on every page again.

- **Cover hero** (`.hp-hero`, keeps the `hero` class for the scrollspy/CTA bar): dark ink band in both themes (`--dk` tokens) with a restrained brand-amber wash; solid Archivo headline "Custom websites, built once, owned outright." (no italic accent), one concrete paragraph, an amber primary + outline button, three facts as one plain text line, and one real demo screenshot in a hairline browser frame with a caption link. The copy and screenshot play one short staggered rise on load (45 ms steps, 0.46-0.54 s, ease-out).
- **Demos** (`#demos` -> `#showcase`): a numbered text index (01-05, `.hp-tab` buttons, `role="tablist"`, no pills, no auto-advance, no live region) beside the matching 1080x675 screenshot (`.hp-frame`), four factual lines, an ink "Open live demo" button and a text link to pricing. Changing tab plays a short entry (panel, screenshot, staggered facts; 260-420 ms) and cancels cleanly on rapid switching. Mobile: the index becomes a horizontally scrolling tab row with a clay underline. Without JS all five panels stack and the tab row is hidden. The fictional-brands note stays.
- **What you get** (`#services`): sticky heading left, a ruled five-item list right (WhatsApp orders, phone-first, cPanel hosting, source handover, updates) and the hosting/domain footnote carrying the `#hosting` anchor.
- **How it works** (`#process`): three steps on one hairline row.
- **Pricing** (`#pricing`): the original printed quotation component (`.quote`, `.q-item`, `.addons`, `.fine`) with the estimator (`#estimator`) underneath - same ids, prices, payment line and behaviour as before.
- **FAQ** (`#faq`): sticky heading + the original `details.faq-item` accordion in `.faq`.
- **Contact** (`#contact`): the original contact rows + hours beside the form card.
- **Motion & scrolling**: see "Motion, smooth scrolling & scrollbar" above. Only one top-of-page entrance, visitor-triggered state changes and feedback; no scroll reveals, tickers, parallax or auto-advancing content.
- **JS**: `initShowcase()` handles the demo tabs only (click, Arrow keys, Home/End, roving tabindex, `aria-selected`, `[hidden]`, plus the short Web Animations API entry); `initHeader` adds the reading-progress hairline; `initSmoothScroll` runs Lenis; `initReveal` and the old filter/skeleton/process-line scripts are gone.
- **Screenshots**: `assets/img/shots/` holds five 1080x675 WebP captures plus five 640x400 variants of the demo pages (312 KB total). Markup uses `srcset` + `sizes`, and the hero image preload carries `imagesrcset`/`imagesizes`: phones take the 640 px file (~30 KB), wide screens take the 1080 px file (~60 KB), high-DPI phones may pick the 1080 px file. The restaurant shot is shared by the cover and the first tab (see `SOURCES.txt` §8).
- **Weight**: first load is ~406 KB uncompressed for the English desktop page (fonts 145 KB loaded from the 289 KB on-disk set, first screenshot 60 KB, HTML/CSS/JS/Lenis ~201 KB raw that Cloudflare compresses) = ~254 KB over the wire. English mobile: ~376 KB raw (~224 KB wire, 640 px hero shot). Arabic desktop: ~449 KB raw (~293 KB wire). The other four screenshots load lazily when their tab is opened.

### Five Interactive Demos (English Only)

All five demos are fictional sample brands created to demonstrate frontend layouts and flows (in showcase order):

| Demo | Path | Identity | Interactive Flow |
|------|------|----------|------------------|
| Al-Noor Kitchen (Restaurant) | `demos/restaurant/` | Espresso / cream / saffron magazine-cover editorial | 13 illustrative dishes with category tabs, dish quick view, preview order drawer, cart persisted in `localStorage` (`alnoor-cart`) |
| Omar Haddad (Creative Portfolio) | `demos/portfolio/` | Newsprint / ink / vermilion / ultramarine Swiss-brutalist editorial | Filterable selected work, four full fictional case-study pages (`work/riwaq.html`, `lumen.html`, `qamar.html`, `tidal.html`), process, timeline, copy-email preview; page-memory only |
| Noor Dental Clinic (Clinic) | `demos/clinic/` | Mist / pine / sage / peach medical-journal calm | Four treatments with filter chips, two-step appointment request with validation, review and preview confirmation, FAQ accordion; page-memory only |
| Madaar Properties (Real Estate) | `demos/real-estate/` | Limestone / ink navy / brass architectural editorial | Nine illustrative residences with filters and sorting, cover-residence gallery dialog with hash deep links, authored SVG coast map, viewing-enquiry form with preview receipt; page-memory only |
| Nile Mobiles (Electronics) | `demos/electronics/` | Cloud / graphite / lime product-first retail | Live search, category rail, sorting, product quick view, preview cart drawer persisted in `localStorage` (`nile-cart`), demo checkout with validation and order preview |

The former contractor demo was retired; `/demos/contractor` and `/demos/contractor/*` are redirected to the real-estate demo by the root `_redirects` file (Cloudflare Pages).

## WhatsApp Behavior

- **Main site (`index.html`, `ar/index.html`)**: Uses real WhatsApp links (`https://wa.me/201014034992?text=...`) on CTAs, the pricing estimator, and the brief contact form (`assets/js/main.js`). Nothing typed into the form is stored on the site; submitting encodes the message and opens WhatsApp. Contact happens through WhatsApp and email only; there is no calling feature. The studio's WhatsApp number is shown only on the main page (`index.html`, `ar/index.html`), and legal pages, the 404 page and demos show no personal phone number.
- **Demos (`demos/*`)**: **Local previews only.** Order, booking, enquiry, checkout and copy-email flows validate inputs and show a simulated preview inside the page. They never open WhatsApp, send email, or transmit anything. The restaurant and electronics demos remember their preview cart in `localStorage` (`alnoor-cart`, `nile-cart`); the portfolio, clinic and real-estate demos keep state in page memory only.

## Folder Structure

```text
El-peak-web-service-main/
├── index.html                  English landing page (LTR)
├── privacy.html                English Privacy Policy
├── terms.html                  English Terms of Service
├── 404.html                    English 404 page (includes an Arabic notice and link)
├── ar/
│   ├── index.html              Arabic landing page (RTL)
│   ├── privacy.html            Arabic Privacy Policy
│   └── terms.html              Arabic Terms of Service
├── assets/
│   ├── css/
│   │   ├── main.css            Shared design system: tokens, header, theme control, buttons, quotation, estimator, FAQ, forms, footer, legal/404 styles
│   │   └── home.css            Homepage editorial layer (cover hero, demo index, ruled lists; loaded by index.html and ar/index.html after main.css)
│   ├── js/
│   │   ├── boot.js             <head> script: adds html.js and applies the saved Light/Dark/System theme before first paint
│   │   ├── main.js             Main interactivity (theme menu, nav, smooth scroll + anchors, scrollspy, showcase tabs, estimator, form, copy, cta bar)
│   │   └── vendor/
│   │       └── lenis.min.js    Lenis 1.3.32 smooth scroll (MIT, vendored locally; not loaded by the demos)
│   ├── img/                    Favicon, app icons, og-image.svg / .png / .jpg, per-demo og-<name>.jpg, SOURCES.txt
│   │   └── shots/              Five 1080x675 + five 640x400 responsive WebP screenshots of the demo pages
│   ├── fonts/                  9 self-hosted Unicode-subset .woff2 web fonts (289 KB total; see below)
│   └── licenses/
│       ├── OFL-1.1.txt         SIL OFL 1.1 text + copyright notices for the four studio-level font families
│       └── MIT-lenis.txt       MIT licence for Lenis (darkroom.engineering)
├── demos/
│   ├── restaurant/             Al-Noor Kitchen (index.html, css/restaurant.css, js/restaurant.js, assets/ + assets/fonts/)
│   ├── portfolio/              Omar Haddad (index.html, work/*.html, css/portfolio.css, js/portfolio.js, assets/ + assets/fonts/)
│   ├── clinic/                 Noor Dental Clinic (index.html, css/clinic.css, js/clinic.js, assets/ + assets/fonts/)
│   ├── real-estate/            Madaar Properties (index.html, css/real-estate.css, js/real-estate.js, assets/ + assets/fonts/)
│   └── electronics/            Nile Mobiles (index.html, css/electronics.css, js/electronics.js, assets/ + assets/fonts/)
├── _redirects                  Cloudflare Pages redirects: retired /demos/contractor/* → /demos/real-estate/ (301)
├── robots.txt                  Crawler rules + sitemap reference (https://el-peak.cloud/sitemap.xml)
├── sitemap.xml                 XML sitemap with hreflang alternates (clean URLs, includes the four portfolio case pages)
├── site.webmanifest            Web app manifest
├── THIRD_PARTY_LICENSES.txt    Font, icon, code, and trademark licensing notes
├── hand-off.md                 AI/session hand-off (rules, state, QA baseline, work log)
├── progress.md                 Human-readable status summary
└── README.md                   This file
```

## Hosting (Cloudflare Pages)

The site is served from **Cloudflare Pages** on the custom domain **`https://el-peak.cloud/`** (the GitHub repository is connected to the Pages project, which deploys on push; there is no build step or output directory — the repository root is the published directory). `_redirects` is honoured by Cloudflare Pages, and the custom `404.html` is served for missing paths.

Cloudflare Pages serves **clean URLs**: `privacy.html` is served at `/privacy` (requests for `.html` are redirected), `demos/restaurant/index.html` at `/demos/restaurant/`, and `demos/portfolio/work/riwaq.html` at `/demos/portfolio/work/riwaq`. Canonical tags, `hreflang`, `og:url`, `sitemap.xml` and `robots.txt` use those clean forms; in-page links stay as relative `*.html` paths so the files keep working when previewed locally or from a subfolder (Cloudflare redirects them to the clean URL).

## Self-Hosted Fonts

All nine font files were **Unicode-subset** with `fontTools` (kept: every character used anywhere in the site's HTML/CSS/JS plus Basic Latin, Latin-1, general punctuation, arrows, the full Arabic block U+0600-06FF and Arabic presentation forms; layout features and Arabic joining tables retained). Total size dropped from 696 KB to 289 KB (EN first load loads 145 KB, AR loads 185 KB) and rendered titles are pixel-identical to the originals in Chromium. If new copy ever needs glyphs outside those ranges, re-subset with `fontTools.subset` (options used: `layout_features=["*"]`, `name_IDs=["*"]`, `notdef_outline=True`, `flavor="woff2"`) or restore the full upstream files. None of these fonts declares a Reserved Font Name, so subsetting keeps the family names.

`assets/css/main.css` references these 9 self-hosted `.woff2` files under `assets/fonts/` (all under SIL OFL 1.1; see `assets/licenses/OFL-1.1.txt` and `THIRD_PARTY_LICENSES.txt`):

- `assets/fonts/archivo-var-latin.woff2` (variable, weight 400-800)
- `assets/fonts/ibm-plex-sans-latin-400.woff2`
- `assets/fonts/ibm-plex-sans-latin-500.woff2`
- `assets/fonts/ibm-plex-sans-latin-600.woff2`
- `assets/fonts/jetbrains-mono-latin-400.woff2`
- `assets/fonts/jetbrains-mono-latin-500.woff2`
- `assets/fonts/ibm-plex-sans-arabic-400.woff2`
- `assets/fonts/ibm-plex-sans-arabic-500.woff2`
- `assets/fonts/ibm-plex-sans-arabic-700.woff2`

Preloads: `index.html` preloads Archivo and IBM Plex Sans 400 plus the hero screenshot (with `imagesrcset` for the 640/1080 pair); `ar/index.html` preloads IBM Plex Sans Arabic 400 and 700 plus the hero screenshot (same responsive preload).

## Pricing (Displayed on Main Site)

| Item | Price (EGP) | Notes |
|------|-------------|-------|
| Website development | **1,500** one-time | Active tier: single-page responsive build, WhatsApp ordering/enquiry, deployment to standard cPanel hosting, full source handover |
| Custom web apps | **from 5,000** | Starting price; the final price depends on requirements (e.g. an admin portal or backend) and is confirmed in a written quote |
| Hosting | **500 / year** | Keeps the website online; renewed yearly, billed separately from the build; no domain included |
| Domain | **200 / month** (2,400 / year) | El-Peak's monthly fee for handling domain registration via a third-party seller and connecting/configuring it with the website; billed monthly, separately from the build (does not imply registrars bill monthly) |
| Updates | **400 / batch** | A batch of requested changes to a website built by El-Peak: photo swaps, price/text updates, banner replacement, or adding/removing items. Significant new functionality may need a separate quote |

## Customization

| What | Where |
|------|-------|
| Prices (JS estimator) | `assets/js/main.js` → `PRICES` |
| WhatsApp number | `assets/js/main.js` → `WA_NUMBER` (`201014034992`), plus matching `wa.me/201014034992` links in `index.html`, `ar/index.html`, `404.html`, and the legal pages' header CTA buttons |
| Contact channels | WhatsApp (`+20 101 403 4992`) and email (`el-peak@el-peak.cloud`) only; both are shown on `index.html` and `ar/index.html`, and email appears in every page footer/legal page. There are no `tel:` links or calling buttons |
| UI copy (JS-generated) | `assets/js/main.js` → `STR` (`en` and `ar`) |
| Main colors & typography | `assets/css/main.css` → `:root`, `:root[data-theme="dark"]`, and the no-JS `prefers-color-scheme` block |
| Homepage look & copy | `assets/css/home.css` (`.hp-hero`, `.hp-show`, `.hp-split`, `.hp-steps`, `.hp-faq-grid`, `.hp-contact-grid`, hero entrance keyframes) and the `<main>` of `index.html` / `ar/index.html`; colours come from the `main.css` theme tokens |
| Homepage showcase | Tabs and panels in `#showcase` (`#sc-tab-<name>`, `#sc-panel-<name>`, `.hp-tab`, `.hp-panel`) + `initShowcase()` in `assets/js/main.js`; screenshots in `assets/img/shots/` (`-640.webp` + `-1080.webp` pairs, wired with `srcset`/`sizes` in both home pages) |
| Motion tokens & keyframes | `assets/css/main.css` → `--dur-1..4`, `--ease-*`, `enterUp`, theme fade, menu/sheet/accordion keyframes; `assets/css/home.css` → `hpRise`/`hpCover`; `initShowcase()` in `assets/js/main.js` → tab entry animations |
| Smooth scroll | `assets/js/vendor/lenis.min.js` + `initSmoothScroll()` in `assets/js/main.js` (options, same-page anchor handling, skip-link focus, live reduced-motion start/stop); offset uses `html { scroll-padding-top }` in `main.css`; `data-lenis-prevent` on the mobile sheet |
| Custom scrollbar | `assets/css/main.css` → `--sb-track`, `--sb-thumb`, `--sb-thumb-hover`, `--sb-thumb-active` (light, dark, no-JS OS block) + the `::-webkit-scrollbar` block and `@supports not selector(::-webkit-scrollbar)` Firefox fallback |
| Header CTA visibility | `assets/css/main.css` `.header-cta` media rules: shown 640-939 px (phone/tablet header with menu sheet) and >=1100 px (wide desktop); hidden 940-1099 px so the five desktop nav links never collide with it |
| Appearance option labels / announcements | `assets/js/main.js` → `S.theme` (English and Arabic); control markup lives in each page header |
| Theme storage key | `assets/js/boot.js` and `assets/js/main.js` → `elpeak-theme` (`light` \| `dark` \| `system`) |
| Demo data | `demos/restaurant/js/restaurant.js` (`DISHES`), `demos/portfolio/js/portfolio.js` + the static `work/*.html` case pages, `demos/clinic/js/clinic.js` (`TREATMENTS`), `demos/real-estate/js/real-estate.js` (`LISTINGS`), `demos/electronics/js/electronics.js` (`PRODUCTS`) |
| Demo styles | `demos/*/css/<name>.css` (each demo also self-hosts its display fonts under `demos/<name>/assets/fonts/`) |

## Deployment Requirements

1. Confirm the 9 self-hosted `.woff2` files are present in `assets/fonts/`, the five screenshot pairs (10 files: `-640.webp` + `-1080.webp`) in `assets/img/shots/`, and `assets/js/vendor/lenis.min.js` with `assets/licenses/MIT-lenis.txt` (they ship with the repository). Each demo additionally ships its own display-font `.woff2` files and OFL licence texts under `demos/<name>/assets/fonts/`.
2. Social preview art: the home and legal pages use `assets/img/og-image.png` (1200×630, rasterised from `og-image.svg`); the five demo pages use their own `assets/img/og-<name>.jpg` (1200×630 crops of each demo's hero photo), and the four portfolio case pages reuse `og-portfolio.jpg`. A JPEG copy of the home art is also in `assets/img/og-image.jpg`.
3. Connect the GitHub repository to a Cloudflare Pages project (framework preset: none; build command: none; build output directory: `/`), then add `el-peak.cloud` as the project's custom domain. Do not upload the repository to a different host without re-checking the canonical URLs (see step 5).
4. HTTPS/TLS is issued and renewed automatically by Cloudflare for the custom domain.
5. The canonical base URL is `https://el-peak.cloud/` in every canonical tag, `hreflang`, `og:url`, JSON-LD, `robots.txt` and `sitemap.xml` (clean URLs, no `.html`). If the domain changes, update those together with the `_redirects` comment and this file.
6. No server-side runtime, build tool, or database is required. If the site is ever previewed locally, serve the repository root over HTTP (e.g. `python -m http.server`) — the relative `.html` links and asset paths work there too.

## Known Pre-Launch Gaps

- **Language coverage**: The five demos are English-only (the Arabic home page says so next to the demos), and there is only an English `404.html` (with a short Arabic notice). `og-image.png` is the home artwork (English); the legal pages share it, while each demo page has its own crop (`og-<name>.jpg`).
- **Legal review**: Legal pages reflect the current freelance setup without placeholders, and should still be reviewed by a qualified lawyer familiar with Egyptian law before taking paid contracts.
- **Payment & cancellation legal review**: The homepage, estimator, and Terms (Sections 7, 8, and 14) implement the 50/50 payment policy (`EGP 750` deposit before development + `EGP 750` after preview, before final delivery), full deposit refund if cancelled during development, and retaining 50% of the original deposit (`EGP 375`) / refunding 50% (`EGP 375`) if cancelled after the completed preview is sent (project deleted, no files delivered). The retained amount after completed preview should be reviewed by a qualified Egyptian lawyer.
- **Privacy retention & PDPC statements**: confirm the retention periods in Section 10 and the PDPC registration wording in the opening notice with a qualified Egyptian data-protection adviser, and keep them in sync with actual practice.
- **Trademark wording (owner checklist)**: review the current WhatsApp/Meta brand guidelines for the CTA wording before launch (see `THIRD_PARTY_LICENSES.txt` §5).
- **Homepage screenshots**: `assets/img/shots/` are real captures of the five demo pages, each at 1080x675 and 640x400 (see `SOURCES.txt` §8). If a demo's first screen changes, re-capture both sizes so the homepage showcase and `srcset` stay accurate.
- **Browser coverage of the motion pass**: motion, smooth scrolling, custom scrollbar and responsive header were verified in Chromium (Edge, headed + headless) only; Firefox/WebKit engines were not available in this environment. Lenis skips touch smoothing by design (`syncTouch: false`) and never starts under `prefers-reduced-motion`, so non-Chromium browsers fall back to native scrolling, the standard thin scrollbar, and the same CSS transitions/animations.
- **Subset fonts**: glyph coverage is limited to the characters documented under "Self-Hosted Fonts". New copy using rare glyphs or a new script needs a re-subset or the full font files.
- **Demo photography credits**: `assets/img/SOURCES.txt` records each Pexels photo ID and URL; photographer names were not retrievable and are marked "not retrieved". Demo brand names, people, prices, properties, projects, results and credentials are fictional copy for presentation only; nothing inside the demos sends, books, orders or charges.
