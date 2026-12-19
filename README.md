# El-Peak Studio — Static Website

Static marketing site and four interactive demo templates for **El-Peak Studio**, an independent web-development studio in Alexandria, Egypt.

Built with plain HTML, CSS, and vanilla JavaScript. No frameworks, no build step, no database, and no npm dependencies.

## Design System

The main website uses a warm, light-only editorial design system defined in `assets/css/main.css`:

- **Palette**: paper (`#F7F4EE`), sand (`#EEE8DC`), surface (`#FFFEFA`), ink (`#141B1E`), muted ink (`#67717B`), clay accent (`#AE512C` / `#96431F`), and a dark ink band (`#12181B`) with amber accents (`#DFA23C`) for the hosting/process section.
- **Languages**: English LTR (`index.html`, `privacy.html`, `terms.html`) and Arabic RTL (`ar/index.html`, `ar/privacy.html`, `ar/terms.html`).
- **Typography**: Self-hosted web fonts (`Archivo`, `IBM Plex Sans`, `IBM Plex Sans Arabic`, `JetBrains Mono`) declared in `assets/css/main.css`.
- **Icons & Logo**: Original inline SVG brand mark and icons.

### Four Interactive Demos (English Only)

All four demos are fictional sample brands created to demonstrate frontend layouts and flows:

| Demo | Path | Identity | Interactive Flow |
|------|------|----------|------------------|
| Al-Noor Kitchen (Restaurant) | `demos/restaurant/` | Warm terracotta / saffron serif editorial | Menu sections, quantity cart persisted in `localStorage` (`alnoor-cart`), local order preview |
| Nile Mobiles (Electronics) | `demos/electronics/` | Neo-brutalist ink / electric-lime retail | Search, category/brand/sort filters, out-of-stock states, order sheet with local preview |
| Noor Dental Clinic (Clinic) | `demos/clinic/` | Airy teal / coral medical | Service grid, date & time-slot booking form with validation and local preview |
| Bunyan Contracting (Contractor) | `demos/contractor/` | Dark charcoal / amber industrial | Services grid, project quote-request form with validation and local preview |

## WhatsApp Behavior

- **Main site (`index.html`, `ar/index.html`)**: Uses real WhatsApp links (`https://wa.me/201012464714?text=...`) on CTAs, the pricing estimator, and the brief contact form (`assets/js/main.js`). Nothing typed into the form is stored on the site; submitting encodes the message and opens WhatsApp.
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
│   │   ├── boot.js             Tiny <head> script that adds html.js before first paint
│   │   └── main.js             Main interactivity (nav, scrollspy, reveals, filters, estimator, form, copy)
│   ├── img/                    Favicon, app icons, demo preview photos, og-image.svg, SOURCES.txt
│   └── fonts/                  (Required before launch — currently missing; see below)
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

## Required Self-Hosted Fonts

`assets/css/main.css` references these 9 self-hosted `.woff2` files under `assets/fonts/` (licensed under SIL OFL 1.1). They are **not currently included** in the repository and must be added before deployment so custom typography loads properly:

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
| Complete static website | **1,500** one-time | Active tier: single-page responsive build, WhatsApp ordering/enquiry, deployment to standard cPanel hosting, full source handover |
| Dynamic admin portal and backend | **5,000** | Marked **Coming soon**; disabled and cannot be ordered today |
| Hosting and domain | **500 / year** | Renewed yearly, billed separately from the build |
| Content updates | **400 / request** | Photo swaps, price/text updates, banner replacement, or adding/removing up to 5 items |

## Customization

| What | Where |
|------|-------|
| Prices (JS estimator) | `assets/js/main.js` → `PRICES` |
| WhatsApp number | `assets/js/main.js` → `WA_NUMBER`, plus `wa.me/201012464714` links in `index.html`, `ar/index.html`, `404.html`, and legal pages |
| Contact email / phone | `index.html`, `ar/index.html`, `404.html`, `privacy.html`, `terms.html`, `ar/privacy.html`, `ar/terms.html` |
| UI copy (JS-generated) | `assets/js/main.js` → `STR` (`en` and `ar`) |
| Main colors & typography | `assets/css/main.css` → `:root` and `[lang="ar"]` |
| Demo data | `demos/restaurant/js/menu-cart.js` (`MENU`), `demos/electronics/js/shop-cart.js` (`PRODUCTS`), `demos/clinic/js/clinic-booking.js` (`SERVICES`), `demos/contractor/js/contractor-leads.js` (`SERVICES`) |
| Demo styles | `demos/*/css/*.css` |

## Deployment Requirements

1. Provide the 9 self-hosted `.woff2` files in `assets/fonts/`.
2. Provide or export `assets/img/og-image.jpg` (1200×630) for Open Graph / Twitter social previews, or update social meta tags to point to an existing absolute URL.
3. Upload the repository contents directly to your web host root (e.g. `public_html/` on cPanel shared hosting, or a static host such as GitHub Pages) so `index.html` sits at the site root.
4. Enable HTTPS/SSL (e.g. AutoSSL on cPanel).
5. Confirm the live URL (`https://ferohero9.github.io/El-peak-web-service/`) in canonical URLs, `robots.txt`, and `sitemap.xml` (update if a custom domain is attached later).
6. No server-side runtime, build tool, or database is required.

## Known Pre-Launch Gaps

- **Social preview image format**: All pages currently point to `https://ferohero9.github.io/El-peak-web-service/assets/img/og-image.svg`; a 1200×630 JPEG (`og-image.jpg`) is recommended for broader social platform compatibility.
- **Language coverage**: The four demos are English-only, and there is only an English `404.html` (with a short Arabic notice).
- **Legal review**: Legal pages reflect the current freelance setup without placeholders, and should still be reviewed by a qualified lawyer familiar with Egyptian law before taking paid contracts.
