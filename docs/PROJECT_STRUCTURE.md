# Project Structure & Maintenance Guide (`PROJECT_STRUCTURE.md`)

## Folder Tree

```text
Bajrang-Tour-And-Travels/
├── index.html                   # Homepage (SEO + TravelAgency/FAQPage JSON-LD)
├── places.html                  # Destination photo gallery + extended local directory
├── privacy.html                 # Static privacy policy page
├── robots.txt                   # Search engine crawl directives
├── sitemap.xml                  # XML sitemap
├── README.md                    # Setup, deployment & asset licensing guide
├── assets/
│   ├── branding/
│   │   ├── logo.svg             # Clean, original SVG brand mark
│   │   └── favicon.svg          # SVG favicon
│   └── images/
│       ├── fallback-landscape.svg
│       └── vehicles/            # Vector vehicle cards (bolero, scorpio, ertiga, auto)
├── css/
│   ├── main.css                 # Single CSS entry point (@import order)
│   ├── base/                    # reset.css, variables.css, themes.css (mesh gradients), typography.css, animations.css, utilities.css
│   ├── components/              # header, buttons, cards, forms, modal, footer
│   ├── sections/                # hero, services, destinations, packages, fleet, about, testimonials, faq, contact
│   └── pages/                   # places.css
├── js/
│   ├── main.js                  # Single ES Module entry point
│   ├── config/site-config.js    # Centralized phone, WhatsApp, email, map & links
│   ├── data/site-data.js        # All structured content (slides, packages, fleet, places, reviews, FAQs)
│   ├── utils/dom.js             # DOM helpers, HTML escaping, date helper, image fallbacks
│   ├── services/whatsapp.js     # Pre-filled WhatsApp message builder & Indian phone validator
│   ├── components/              # theme.js, navigation.js, modal.js, lightbox.js, reveal.js
│   └── pages/                   # home.js, places.js
├── docs/                        # audit, recovery, implementation, mobile QA, proposal, and structure documentation
└── tests/
    └── verify.py                # Automated static integrity & modularity test suite
```

## Entry Points & Data Flow

1. **CSS Entry Point:** `css/main.css` loads base tokens first, then reusable components, then section/page modules.
2. **JS Entry Point:** `js/main.js` initializes global components (`theme`, `navigation`, `modal`, `lightbox`, direct WhatsApp/phone links), checks `document.body.dataset.page` (`home` or `places`), runs the page renderer, and activates `reveal`.
3. **Data Flow:** `js/config/site-config.js` + `js/data/site-data.js` → `js/pages/*.js` → DOM containers → `js/components/modal.js` + `js/services/whatsapp.js` → user-reviewed `https://wa.me/...` link.

## Common Maintenance Tasks

- **Add a new destination:** Append an object to `SITE_DATA.destinations` (if photographed) or `SITE_DATA.additionalSpots` in `js/data/site-data.js`.
- **Add or update a tour package:** Edit `SITE_DATA.packages` in `js/data/site-data.js` (update `priceLabel` once exact starting fares are ready).
- **Update phone/WhatsApp/email/map:** Edit `SITE_CONFIG` in `js/config/site-config.js`.
- **Replace vehicle illustrations with real photos:** Save optimized WebP/JPG photos to `assets/images/vehicles/` and update each `image` path in `SITE_DATA.fleet`.

## QA and recovery documentation

- `BUG_AUDIT_REPORT.md` records verified findings and limitations from the current source audit.
- `FIXES_AND_RECOVERY_REPORT.md` records the targeted repairs and verification results applied after the audit.
