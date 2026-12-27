# Score Alsadad — Landing Page

Static landing page for **سكور السداد** (debt-settlement services in Saudi Arabia), built for Google Ads search campaigns and SEO.

**Live:** https://mohamedabdelaziz55.github.io/score-alsadad/

- No framework, no build step: plain HTML + CSS + ES modules.
- Hosted on GitHub Pages (branch `main`, root).
- 1 HTML file, 1 stylesheet, 5 small JS modules, 1 web font (IBM Plex Sans Arabic). SVG images only.

---

## Project structure

```
.
├── index.html               # The page (markup only — no inline JS/CSS)
├── assets/
│   ├── css/main.css         # Design tokens + components + responsive
│   ├── js/
│   │   ├── config.js        # ⚙️  Phone/WhatsApp numbers, Ads IDs, values — edit here only
│   │   ├── gtag.js          # Google tag bootstrap (classic script, loads before modules)
│   │   ├── main.js          # Entry point (ES module)
│   │   ├── attribution.js   # Reads UTM / gclid from URL, keeps them for the session
│   │   ├── tracking.js      # dataLayer events, Ads conversion, contact-link wiring
│   │   └── utils.js         # Pure helpers (sanitising, WhatsApp link) — unit tested
│   └── img/                 # logo.svg, favicon.svg
├── tests/                   # node:test unit tests
├── docs/KEYWORDS.md         # Keyword map: ad groups ↔ page copy (keep them in sync)
├── archive/full-version.html# Previous long version (noindex, kept for reference)
├── robots.txt, sitemap.xml
└── .github/workflows/ci.yml # Runs tests + checks referenced assets exist
```

## How it works

```
Google Ads click ──► index.html?utm_campaign=…&gclid=…
                        │
                        ├─ attribution.js  → sanitise & store UTM/gclid (sessionStorage)
                        └─ tracking.js     → wire every [data-contact] link from config.js
                                              │
         visitor taps WhatsApp / Call ────────┘
                        │
                        ├─ gtag 'conversion' (AW-18636225713 / lead label, value from config)
                        ├─ dataLayer.push({ event: 'lead_contact', channel })
                        └─ opens WhatsApp (prefilled message + campaign name) or the dialer
```

- **There is no form and no backend.** A lead = a tap on WhatsApp or Call.
- The call number is **never printed** on the page (buttons say "اتصل بنا"); it only lives in `config.js` and the `tel:` fallback hrefs.
- HTML hrefs contain real numbers as a **no-JS fallback**; JS overwrites them from `config.js`.
- No personal data is ever pushed to `dataLayer`.

## Common changes

| Task | Where |
|---|---|
| Change WhatsApp / call number | `assets/js/config.js` (+ fallback hrefs in `index.html`) |
| Change conversion value / label | `assets/js/config.js` → `ads` |
| Edit copy, services, FAQ | `index.html` — keep keywords in sync with `docs/KEYWORDS.md` |
| Colours, spacing | CSS variables at the top of `assets/css/main.css` |
| Add a new third-party script | add its host to the CSP `<meta>` in `index.html` |

## Security

- **CSP** with no `'unsafe-inline'`: scripts only from self + Google Ads/Tag hosts; styles from self + Google Fonts.
- URL params are **allow-listed** before reuse (`safeParam`): gclid `[A-Za-z0-9_-]`, UTM letters/digits/space/`_.-`.
- Control & bidi-override characters stripped (`clean`).
- `referrer` = `strict-origin-when-cross-origin`, `form-action 'none'`, `object-src 'none'`.

## SEO

- Title / description / H1 / H2 carry the target keywords (see `docs/KEYWORDS.md`).
- `FinancialService` JSON-LD, `hreflang="ar-SA"`, canonical, sitemap, robots (`/archive/` disallowed).
- Same keywords are used in the ad groups → better ad relevance / Quality Score.

## Run locally

ES modules need an HTTP server (not `file://`):

```bash
npm start        # python3 -m http.server 8080 → http://localhost:8080
npm test         # node --test (Node 20+)
```

## Deploy

Push to `main` → GitHub Pages publishes in ~1 minute. CI runs on every push/PR.

## Google Ads notes

- Account: `765-558-9691` (SCORE ALSADAD). Conversion action: "Lead - فورم قيّم حالتك" — now fired on WhatsApp/Call taps.
  Consider renaming it in Google Ads (e.g. "Lead - WhatsApp/Call") or splitting into two actions to compare channels.
- Campaign keywords and negative keywords: `docs/KEYWORDS.md`.
- Financial-services ads in KSA require Google's **financial services verification**; keywords containing "قرض/قروض" stay in SEO copy until it is approved.
