# El-Peak Studio — Static Website

Static marketing site and four interactive demo templates for **El-Peak Studio**, an independent web-development studio in Alexandria, Egypt.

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
- **Demos**: the four mini-sites under `demos/` keep their own visual identities and do not use this toggle.

### Four Interactive Demos (English Only)

All four demos are fictional sample brands created to demonstrate frontend layouts and flows:

| Demo | Path | Identity | Interactive Flow |
|------|------|----------|------------------|
| Al-Noor Kitchen (Restaurant) | `demos/restaurant/` | Warm terracotta / saffron serif editorial | Menu sections, quantity cart persisted in `localStorage` (`alnoor-cart`), local order preview |
| Nile Mobiles (Electronics) | `demos/electronics/` | Neo-brutalist ink / electric-lime retail | Search, category/brand/sort filters, out-of-stock states, order sheet with local preview |
| Noor Dental Clinic (Clinic) | `demos/clinic/` | Airy teal / coral medical | Service grid, date & time-slot booking form with validation and local preview |
| Bunyan Contracting (Contractor) | `demos/contractor/` | Dark charcoal / amber industrial | Services grid, project quote-request form with validation and local preview |

## WhatsApp Behavior

- **Main site (`index.html`, `ar/index.html`)**: Uses real WhatsApp links (`https://wa.me/201014034992?text=...`) on CTAs, the pricing estimator, and the brief contact form (`assets/js/main.js`). Nothing typed into the form is stored on the site; submitting encodes the message and opens WhatsApp. Contact happens through WhatsApp and email only; there is no calling feature. The studio's WhatsApp number is shown only on the main page (`index.html`, `ar/index.html`), and legal pages, the 404 page and demos show no personal phone number.
- **Demos (`demos/*`)**: **Local previews only.** Order, booking, and quote flows validate inputs and show a simulated message preview inside the page. They never open WhatsApp or transmit messages.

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
│   ├── img/                    Favicon, app icons, demo preview photos, og-image.svg / .png / .jpg, SOURCES.txt
│   └── fonts/                  9 self-hosted .woff2 web fonts (included; see below)
├── demos/
│   ├── restaurant/             Al-Noor Kitchen (index.html, css/menu-style.css, js/menu-cart.js, assets/)
│   ├── electronics/            Nile Mobiles (index.html, css/shop-style.css, js/shop-cart.js, assets/)
│   ├── clinic/                 Noor Dental Clinic (index.html, css/clinic-style.css, js/clinic-booking.js, assets/)
│   └── contractor/             Bunyan Contracting (index.html, css/contractor-style.css, js/contractor-leads.js, assets/)
├── robots.txt                  Crawler rules + sitemap reference
├── sitemap.xml                 XML sitemap with hreflang alternates
├── site.webmanifest            Web app manifest
├── THIRD_PARTY_LICENSES.txt    Font, icon, code, and trademark licensing notes
└── README.md                   This file
```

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
| Demo data | `demos/restaurant/js/menu-cart.js` (`MENU`), `demos/electronics/js/shop-cart.js` (`PRODUCTS`), `demos/clinic/js/clinic-booking.js` (`SERVICES`), `demos/contractor/js/contractor-leads.js` (`SERVICES`) |
| Demo styles | `demos/*/css/*.css` |

## Deployment Requirements

1. Confirm the 9 self-hosted `.woff2` files are present in `assets/fonts/` (they ship with the repository).
2. Social preview art ships as `assets/img/og-image.png` (1200×630, rasterised from `og-image.svg` and referenced by every page's Open Graph / Twitter tags); a JPEG copy is also in `assets/img/og-image.jpg`.
3. Upload the repository contents directly to your web host root (e.g. `public_html/` on cPanel shared hosting, or a static host such as GitHub Pages) so `index.html` sits at the site root.
4. Enable HTTPS/SSL (e.g. AutoSSL on cPanel).
5. Confirm the live URL (`https://ferohero9.github.io/El-peak-web-service/`) in canonical URLs, `robots.txt`, and `sitemap.xml` (update if a custom domain is attached later).
6. No server-side runtime, build tool, or database is required.

## Known Pre-Launch Gaps

- **Language coverage**: The four demos are English-only, and there is only an English `404.html` (with a short Arabic notice). `og-image.png` is the home artwork (English); per-page social images for legal pages are shared with the home page.
- **Legal review**: Legal pages reflect the current freelance setup without placeholders, and should still be reviewed by a qualified lawyer familiar with Egyptian law before taking paid contracts.
- **Payment & cancellation legal review**: The homepage, estimator, and Terms (Sections 7, 8, and 14) implement the 50/50 payment policy (`EGP 750` deposit before development + `EGP 750` after preview, before final delivery), full deposit refund if cancelled during development, and retaining 50% of the original deposit (`EGP 375`) / refunding 50% (`EGP 375`) if cancelled after the completed preview is sent (project deleted, no files delivered). The retained amount after completed preview should be reviewed by a qualified Egyptian lawyer.
- **Privacy retention & PDPC statements**: confirm the retention periods in Section 10 and the PDPC registration wording in the opening notice with a qualified Egyptian data-protection adviser, and keep them in sync with actual practice.
- **Demo photography credits**: `assets/img/SOURCES.txt` records each Pexels photo ID and URL; photographer names were not retrievable and are marked "not retrieved". Demo brand names, prices and claims (halal, guarantees, etc.) are fictional copy for presentation only.
