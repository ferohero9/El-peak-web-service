# El-Peak Studio — Static Website

Static marketing site and five interactive demo templates for **El-Peak Studio**, an independent web-development studio in Alexandria, Egypt.

Built with plain HTML, CSS, and vanilla JavaScript. No frameworks, no build step, no database, and no npm dependencies.

## Design System

The main website uses a warm, editorial design system defined in `assets/css/main.css` (light and dark themes, see below):

- **Palette**: paper (`#F7F4EE`), sand (`#EEE8DC`), surface (`#FFFEFA`), ink (`#141B1E`), muted ink (`#5B656E`), clay accent (`#A84B26` / `#96431F`), and a dark ink band (`#12181B`) with amber accents (`#DFA23C`) for the hosting/process section. Dark mode uses a warm charcoal base (`#141210`, layered `#1A1714` / `#211D19` / `#29241F`), off-white ink (`#F2ECE1`), and lifted clay (`#DD8659` / `#EFA87D`).
- **Languages**: English LTR (`index.html`, `privacy.html`, `terms.html`) and Arabic RTL (`ar/index.html`, `ar/privacy.html`, `ar/terms.html`).
- **Typography**: Self-hosted web fonts (`Archivo`, `IBM Plex Sans`, `IBM Plex Sans Arabic`, `JetBrains Mono`) declared in `assets/css/main.css`.
- **Icons & Logo**: Original inline SVG brand mark and icons.

### Appearance (Light / Dark / System)

The studio pages (`index.html`, `404.html`, the legal pages, and their `/ar/` counterparts) include a three-way appearance control in the header:

- **Options**: Light, Dark, and System. System follows `prefers-color-scheme` and updates live when the OS switches while the page is open; explicit Light/Dark ignore OS changes.
- **Persistence**: the choice is stored in `localStorage` under `elpeak-theme` (`light`, `dark`, or `system`) and shared between English and Arabic pages. Nothing is sent to a server.
- **No flash / no-JS**: `assets/js/boot.js` runs in `<head>` before first paint, adds `html.js`, resolves System, and sets `data-mode` (the chosen option) and `data-theme` (the resolved `light` or `dark`) on `<html>`. Without JavaScript, the `@media (prefers-color-scheme: dark)` block in `main.css` supplies the dark tokens and the control is hidden.
- **Theming contract**: every surface, text, border, focus ring, shadow, and control token is a CSS custom property in `:root` (light) and overridden in `:root[data-theme="dark"]` (mirrored in the no-JS media block). `color-scheme` and `<meta name="theme-color">` are kept in sync with the resolved theme so native controls, scrollbars, and browser chrome match. Single-purpose illustrative mockups (the hero browser/phone frames) intentionally keep light tokens so they read as screenshots of the light demo sites.
- **Accessibility**: the control is a real button (`aria-expanded` / `aria-controls`) that discloses a three-option menu with `aria-pressed`, icons plus text labels, tick marker on the active option, arrow/Home/End/Escape keyboard support, outside-click/focus-out dismissal, focus return to the toggle, and a polite live-region announcement on change. Focus rings use `--focus-ring`, error states use `--danger` plus an icon and text (never colour alone), and border/control tokens meet 3:1 against their surfaces.
- **Demos**: the five mini-sites under `demos/` keep their own visual identities and do not use this toggle.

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
│   │   └── main.css            Shared styles for root and /ar/ pages
│   ├── js/
│   │   ├── boot.js             <head> script: adds html.js and applies the saved Light/Dark/System theme before first paint
│   │   └── main.js             Main interactivity (theme menu, nav, scrollspy, reveals, filters, estimator, form, copy)
│   ├── img/                    Favicon, app icons, demo preview photos (WebP), og-image.svg / .png / .jpg, per-demo og-<name>.jpg, SOURCES.txt
│   ├── fonts/                  9 self-hosted .woff2 web fonts (included; see below)
│   └── licenses/
│       └── OFL-1.1.txt         SIL OFL 1.1 text + copyright notices for the studio-level fonts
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

`assets/css/main.css` references these 9 self-hosted `.woff2` files under `assets/fonts/` (licensed under SIL OFL 1.1). All nine are included in the repository (`archivo-var-latin.woff2` and `ibm-plex-sans-arabic-{400,500,700}.woff2` are preloaded from the home pages):

- `assets/fonts/archivo-var-latin.woff2`
- `assets/fonts/ibm-plex-sans-latin-400.woff2`
- `assets/fonts/ibm-plex-sans-latin-500.woff2`
- `assets/fonts/ibm-plex-sans-latin-600.woff2`
- `assets/fonts/jetbrains-mono-latin-400.woff2`
- `assets/fonts/jetbrains-mono-latin-500.woff2`
- `assets/fonts/ibm-plex-sans-arabic-400.woff2`
- `assets/fonts/ibm-plex-sans-arabic-500.woff2`
- `assets/fonts/ibm-plex-sans-arabic-700.woff2`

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
| Appearance option labels / announcements | `assets/js/main.js` → `S.theme` (English and Arabic); control markup lives in each page header |
| Theme storage key | `assets/js/boot.js` and `assets/js/main.js` → `elpeak-theme` (`light` \| `dark` \| `system`) |
| Demo data | `demos/restaurant/js/restaurant.js` (`DISHES`), `demos/portfolio/js/portfolio.js` + the static `work/*.html` case pages, `demos/clinic/js/clinic.js` (`TREATMENTS`), `demos/real-estate/js/real-estate.js` (`LISTINGS`), `demos/electronics/js/electronics.js` (`PRODUCTS`) |
| Demo styles | `demos/*/css/<name>.css` (each demo also self-hosts its display fonts under `demos/<name>/assets/fonts/`) |

## Deployment Requirements

1. Confirm the 9 self-hosted `.woff2` files are present in `assets/fonts/` (they ship with the repository). Each demo additionally ships its own display-font `.woff2` files and OFL licence texts under `demos/<name>/assets/fonts/`.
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
- **Demo photography credits**: `assets/img/SOURCES.txt` records each Pexels photo ID and URL; photographer names were not retrievable and are marked "not retrieved". Demo brand names, people, prices, properties, projects, results and credentials are fictional copy for presentation only; nothing inside the demos sends, books, orders or charges.
