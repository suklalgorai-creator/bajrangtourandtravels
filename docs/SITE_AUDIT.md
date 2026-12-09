# Bajrang Tour And Travels — Site Audit (`SITE_AUDIT.md`)

**Audit Date:** December 9, 2026  
**Business:** Bajrang Tour And Travels — Ghatshila, Jharkhand, India  
**Scope:** Read-only audit of the existing static frontend codebase. No application files were modified.

---

## 1. Project Overview

The existing website for **Bajrang Tour And Travels** is a lightweight, two-page static HTML/CSS/JS site designed for a local tour operator and cab service based in **Ghatshila, Jharkhand** (serving Ghatshila, Jadugoda, Mosabani, Narwa, and Jamshedpur).

- **Verified Brand Details (`data.js` L5–L13, `index.html` L286–L292):**
  - **Name:** Bajrang Tour And Travels (short nav/footer label: `Bajrang Tours`)
  - **Phones:** `+91 9304963169` (Primary / WhatsApp), `+91 9199042017` (Secondary)
  - **Email:** `contact@bajrangtourandtravels.in`
  - **Location:** Ghatshila, Jharkhand
  - **Core Offerings (`index.html` L136–L182, `data.js` L31–L60, L129–L130):** Local sightseeing (Ghatshila, Jadugoda, Jamshedpur), railway station pickup/drop, wedding bookings (AC Ertiga), local & outstation cabs, car rentals (Bolero, Scorpio, Auto), family/group/corporate tours, and 3 tour package tiers (`Basic`, `Premium`, `Pro`).

---

## 2. Existing Architecture

### 2.1 File Inventory (Attached Files)

| File | Size | Lines | Role |
| :--- | :--- | :--- | :--- |
| `index.html` | 19.1 KB | 367 | Primary landing page (loader, navbar, hero, services, packages, places, reviews, FAQs, footer, booking modal, lightbox) |
| `places.html` | 19.0 KB | 299 | Standalone photo gallery page with Ghatshila & Jamshedpur tabs and inline theme/tab scripts |
| `style.css` | 33.0 KB | 679 | Complete stylesheet with CSS custom properties, light/dark tokens, layout rules, animations, and responsive breakpoints |
| `data.js` | 7.5 KB | 141 | Global `window.siteData` object storing brand info, hero slides, packages, place names, testimonials, and FAQs |
| `script.js` | 129 B | 3 | ES module entry point importing shared theme and runtime utilities |
| `logo.jpg` | 55.3 KB | — | Raster Hanuman profile illustration (`Artoholicc` watermark visible); currently **unused** in HTML/CSS |

### 2.2 Technical Stack & External Dependencies

- **Core Stack:** Vanilla HTML5, CSS3 (custom properties, Flexbox, CSS Grid), Vanilla JavaScript (ES Modules in `index.html`; inline classic `<script>` in `places.html`).
- **External CDNs:**
  - Google Fonts (`Montserrat`, `Inter`, `Playfair Display`) in `index.html` L11 and `places.html` L11.
  - Phosphor Icons (`https://unpkg.com/@phosphor-icons/web`) loaded unpinned and synchronously in `<head>` (`index.html` L14, `places.html` L14).
  - Wikimedia Commons images (`data.js` L16–L19, `places.html` L112, L137) and Google cached thumbnail URLs (`places.html` L117–L142).
- **Backend / Database:** None. All data is static client-side JS (`window.siteData`), and bookings are intended to route through WhatsApp.

### 2.3 Missing Dependencies & Verification Limitations

The following files are referenced by the codebase but were **not** present in the attached project folder:

1. `../shared/css/primitives.css` (referenced in `index.html` L17; absent from `places.html`)
2. `../shared/js/theme.js` (imported in `script.js` L2)
3. `../shared/js/site-runtime.js` (imported in `script.js` L3)
4. `assests/topography.jpg` (referenced in `style.css` L65 — also misspelled as `assests`)

**What cannot be verified without `../shared/`:**
- How `site-runtime.js` renders `#heroSlideshow`, `#packages-container`, `#places-container`, `#reviews-container`, and `#faq-container`.
- How `.loader` (`#loader`) is dismissed on page load.
- How `.wa-book-btn`, `#whatsapp-btn`, `#hero-phone-btn`, and `#bookingForm` format and open WhatsApp URLs (`wa.me`) or `tel:` links.
- How `#lightbox` and `.animate-on-scroll` IntersectionObserver behaviors are wired.
- How `theme.js` synchronizes desktop (`#theme-toggle`) and mobile (`#mobile-theme-toggle`) dark mode toggles on `index.html`.
- What base tokens or overrides exist in `primitives.css`.

---

## 3. Existing Feature Inventory

| # | Feature | Status | File & Line References | Findings |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Homepage** | **Partially Working** | `index.html` L1–L367 | Full section skeleton exists, but 5 dynamic containers (`heroSlideshow`, `packages-container`, `places-container`, `reviews-container`, `faq-container`) depend on unverified `../shared/js/site-runtime.js`. No About or Contact/Map section is present. |
| 2 | **Hero Section** | **Partially Working** | `index.html` L100–L124, `data.js` L15–L26 | Static fallback headline/CTAs exist; slideshow images and rotating headlines (`heroSlides`) depend on `site-runtime.js`. `#hero-phone-btn` has `href="#"` in HTML (depends on JS to populate `tel:`). |
| 3 | **About Section** | **Missing** | `index.html` | No dedicated "About Us" or "Why Choose Us" section exists to explain local experience, driver safety, or fleet ownership. |
| 4 | **Tour Packages** | **Partially Working** | `index.html` L186–L199, `data.js` L31–L60 | 3 tiers (`Basic`, `Premium`, `Pro`) defined in `data.js` with durations and inclusions, but **no prices/starting fares**, no day-wise itineraries, and rendering depends on `site-runtime.js`. |
| 5 | **Tourist Destinations** | **Partially Working** | `index.html` L201–L214, `data.js` L64–L79 | 14 Ghatshila places and 4 Jamshedpur places listed as plain strings in `data.js`, but `ghatsilaImage` and `jamshedpurImage` are blank (`""`), and `index.html` uses `.places-grid` while `style.css` defines `.places-lists-container`. |
| 6 | **Places Gallery** | **Broken** | `places.html` L96–L225 | 11 of 18 cards are `"Add Photo"` placeholders; 5 of 7 populated cards use low-res `encrypted-tbn0` URLs; inline `height: 250px` breaks `aspect-ratio: 4/3`; tab switching uses deprecated global `event.target`; no lightbox. |
| 7 | **Contact Section** | **Missing** | `index.html`, `style.css` L501–L535, `data.js` L14 | CSS for `.contact` and `.map-container` exists in `style.css` and `mapEmbed` exists in `data.js`, but **no Contact section or map exists in `index.html`**. Contact info appears only in the footer. |
| 8 | **WhatsApp Integration** | **UI Only** *(unverified JS)* | `index.html` L74, L91, L112, L311–L313, L351 | All WhatsApp buttons (`.wa-book-btn`, `#whatsapp-btn`) have `href="#"` in HTML; actual `wa.me/919304963169` handoff relies on unattached `site-runtime.js`. Only the developer credit in the footer has a hardcoded `wa.me` link (`index.html` L301). |
| 9 | **Booking / Enquiry Flow** | **UI Only** *(unverified JS)* | `index.html` L321–L355 | `#bookingModal` collects Name, Phone, Date, People, Pickup Location and submits to WhatsApp. Missing `min` date constraint, phone format validation, vehicle/package selector dropdown (uses hidden `#bookSubject`), and fallback if JS fails. |
| 10 | **Navigation** | **Partially Working** | `index.html` L47–L97, `places.html` L61–L86 | `index.html` has desktop nav + mobile drawer (`#mobileNav`). `places.html` lacks a mobile hamburger menu/drawer, lacks Services/Reviews/FAQs links, and hardcodes inline link colors. |
| 11 | **Footer** | **Partially Working** | `index.html` L251–L308, `places.html` L228–L269 | Contact details and brand info present, but `Privacy Policy` points to `#` (`index.html` L282), brand Instagram points to generic `https://instagram.com/` (`index.html` L291, `places.html` L252), and `places.html` omits the Quick Links column causing an uneven 3-column grid. |
| 12 | **Dark / Light Theme** | **Partially Working** | `style.css` L33–L84, `index.html` L75–L77, L92–L95, `places.html` L81–L83, L271–L297 | Works via `body.dark-mode` and `localStorage`, but logic is duplicated inline in `places.html` instead of sharing `../shared/js/theme.js`, and dark mode references a broken `assests/topography.jpg` background path. |
| 13 | **Mobile Responsiveness** | **Partially Working** | `style.css` L636–L679, `places.html` L61–L86 | `index.html` has breakpoints at `1024px`, `768px`, and `480px`. `places.html` has no mobile menu drawer (desktop `.nav-links` hides at `<= 768px` with no replacement), and `.services-grid` has broken flexbox/grid rules. |
| 14 | **Images & Visual Assets** | **Broken** | `places.html` L110–L204, `data.js` L15–L19, L66, L75, `logo.jpg`, `style.css` L65 | 11 missing gallery images, 5 fragile Google thumbnails, 2 blank category images in `data.js`, watermarked unused `logo.jpg`, duplicated inline SVG logo (5x), and misspelled `assests/topography.jpg`. |

---

## 4. Verified Bugs & Technical Debt

### 4.1 Verification of Previously Identified Concerns (All 16 Verified Present)

| # | Issue | Status | Exact Location | Evidence |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Missing images & `"Add Photo"` placeholders | **Verified** | `places.html` L145–L204 | 11 of 18 cards (7 Ghatshila, 4 Jamshedpur) render placeholder icons + `"Add Photo"` text. |
| 2 | Low-res Google `encrypted-tbn0` thumbnails | **Verified** | `places.html` L117, L122, L127, L132, L142 | 5 cards hotlink `https://encrypted-tbn0.gstatic.com/images?q=...` (blurry on desktop/retina, unreliable). |
| 3 | Blank `ghatsilaImage` & `jamshedpurImage` | **Verified** | `data.js` L66, L75 | Both set to `""` with placeholder Hinglish comments. |
| 4 | Logo watermark & unused `logo.jpg` | **Verified** | `logo.jpg` (root) | Image contains `"Artoholicc"` watermark in bottom-right corner and is never referenced in HTML/CSS. |
| 5 | Repeated inline SVG icons | **Verified** | `index.html` L25–L40, L50–L65, L256–L271; `places.html` L64–L72, L232–L240 | Identical Hanuman profile `<svg>` is copy-pasted **5 times** across two files. |
| 6 | Misspelled assets path in dark mode CSS | **Verified** | `style.css` L65 | `url('assests/topography.jpg')` (`assests` typo; file also not in attached assets). |
| 7 | Missing shared dependencies in `places.html` | **Verified** | `places.html` L1–L17, L271–L298 | Does not load `../shared/css/primitives.css`, `data.js`, or `script.js`. |
| 8 | Duplicated theme toggle logic | **Verified** | `places.html` L271–L297 vs `script.js` L2 | `places.html` re-implements `localStorage` dark-mode toggle inline instead of using `theme.js`. |
| 9 | Missing mobile hamburger menu in `places.html` | **Verified** | `places.html` L61–L86 | `.nav-links` hides at `<= 768px` (`style.css` L649), leaving no mobile navigation menu on `places.html`. |
| 10 | Deprecated `event.target` in `switchTab()` | **Verified** | `places.html` L100–L101, L210–L224 | `switchTab(tabId)` does not accept an `event` parameter and mutates global `event.target` directly. |
| 11 | Unused CSS classes | **Verified** | `style.css` L275–L284, L501–L535, L642, L658–L661, L677 | `.stats-section`, `.contact`, `.contact-container`, `.map-container`, `.reach-grid`, `.reach`, and `.place-card` are unused in HTML. |
| 12 | Unused `mapEmbed` URL | **Verified** | `data.js` L14 | Defined in `window.siteData.brand.mapEmbed` but never rendered in `index.html` or `places.html`. |
| 13 | Dead Privacy Policy link | **Verified** | `index.html` L282 | `<a href="#">Privacy Policy</a>` scrolls to top instead of a policy page/modal. |
| 14 | Generic Instagram link | **Verified** | `index.html` L291, `places.html` L252 | Points to `https://instagram.com/` instead of the business profile. |
| 15 | Inconsistent `Ghatshila` / `Ghatsila` spelling | **Verified** | `data.js` L8, L66–L67 vs L13, L22, L37, L117–L134 | `tagline` uses `Ghatsila`; keys use `ghatsila`; address/headings/FAQs use `Ghatshila`. |
| 16 | Inconsistent `Burudi` / `Burudih` spelling | **Verified** | `data.js` L68, `places.html` L110–L113 vs `data.js` L16–L17, L23, L94, L106 | Listed as `Burudi Dam` in places/gallery, but `Burudih Dam` / `Burudih Lake` in slides and reviews. |

### 4.2 Additional Bugs & Technical Debt Discovered

| # | Newly Discovered Issue | Location | Impact |
| :--- | :--- | :--- | :--- |
| 17 | **Desktop horizontal clipping in `.services-grid`** | `style.css` L352–L369, `index.html` L136–L182 | 9 `.service-card` items at `140px` + `16px` gap = `1,388px` wide inside a `1,200px` container with `overflow-x: hidden` at `>= 1025px`. Outermost service cards are cut off on standard desktop screens. |
| 18 | **Ineffective mobile CSS rule on `.services-grid`** | `style.css` L659, L674 | L659 is an empty rule block; L674 applies `grid-template-columns: 1fr` to a `display: flex` container (no effect). |
| 19 | **Image height mismatch in `places.html` cards** | `places.html` L112–L142 vs L34–L46 | `.photo-card` uses `aspect-ratio: 4/3` with `height: 100%` on `img`, but inline styles force `height: 250px`, leaving a gap below images on wider viewports. |
| 20 | **Broken 3-column footer grid on `places.html`** | `places.html` L228–L255 vs `style.css` L543 | `.footer-container` expects 3 columns (`2fr 1fr 1fr`), but `places.html` only renders 2 (`footer-brand` and `footer-contact`), leaving an empty right column. |
| 21 | **Potentially synthetic Google Maps Place ID** | `data.js` L14 | `mapEmbed` contains `0x39f65d2f3b35b3b3:0x3c3c3c3c3c3c3c3c` (repeating `3c` hex bytes) and `v1691900000000` — likely a fabricated embed string that must be replaced with a real Google Maps embed. |
| 22 | **Missing `rel="noopener noreferrer"` on external links** | `index.html` L291, L299, L301, L303, L311; `places.html` L252, L260, L262, L264 | All `target="_blank"` links lack `rel="noopener noreferrer"`. |
| 23 | **Empty `src=""` on `#lightboxImg`** | `index.html` L360 | `<img id="lightboxImg" src="" alt="Full view">` can trigger an unnecessary request to the current page URL in some browsers. |
| 24 | **Redundant service cards** | `index.html` L136–L182 | 9 services include overlapping labels (`Local Sightseeing`, `Local & Outstation Cabs`, `Car Rentals`, `Outstation Trip`), diluting clarity. |
| 25 | **Missing `places.html` conversion elements** | `places.html` | No floating WhatsApp button, no booking CTA, no lightbox, and no back-to-top button on the gallery page. |
| 26 | **Unpinned third-party icon CDN** | `index.html` L14, `places.html` L14 | `https://unpkg.com/@phosphor-icons/web` loads latest major/minor unpinned, risking silent breaking changes. |

---

## 5. UI/UX & Visual Design Audit

- **Brand Identity & Visual Consistency:** The deep forest green (`#15803d`) and warm amber (`#f59e0b`) palette fits Ghatshila's nature/hills positioning well, but the execution feels like a generic starter template rather than a trustworthy local travel brand. Inline styles are scattered heavily across `index.html` and `places.html` (especially navbar buttons, footer icons, and gallery tabs), undermining token consistency.
- **Typography & Hierarchy:** Pairing `Playfair Display` (hero `h1`), `Montserrat` (headings), and `Inter` (body) works conceptually, but setting `body { font-weight: 500; }` (`style.css` L94) reduces contrast between regular body copy and bold emphasis. `html { font-size: 17px; }` (`style.css` L88) scales all `rem` values slightly larger than standard `16px`.
- **Services & Package Presentation:**
  - The 9 narrow `140px` service cards (`style.css` L367) look cramped and clip horizontally on desktop.
  - Package cards (`Basic`, `Premium`, `Pro`) lack transparent pricing (even `"Starting from ₹..."`), vehicle specs, and itineraries, forcing users to guess cost before clicking WhatsApp.
- **Trust & Conversion Signals:** There is no "About Us" story, no driver/safety credentials, no real fleet photos (Bolero/Scorpio/AC Ertiga are mentioned only in text/FAQs), and no visible Google Maps location pin. Testimonials (`data.js` L84–L109) are static text with no link to verified Google Maps reviews.
- **Accessibility:**
  - Inline hover handlers (`onmouseover`/`onmouseout` in `index.html` L290–L291) do not respond to keyboard `:focus-visible`.
  - `#bookingModal` and `#lightbox` lack `role="dialog"`, `aria-modal="true"`, and focus-trapping verification.
  - Gallery tab buttons in `places.html` lack `role="tablist"`, `role="tab"`, and `aria-selected`.
  - Loading screen (`.loader`, 1.8s animation) artificially delays content visibility without respecting `prefers-reduced-motion`.

---

## 6. SEO Audit

Target local search queries: *Ghatshila tour and travels*, *Ghatshila sightseeing*, *Ghatshila tour packages*, *Jamshedpur to Ghatshila tour*, *Ghatshila taxi service*, *Ghatshila tourist places*.

| SEO Factor | Current State | Issues Found |
| :--- | :--- | :--- |
| **Page Titles** | `index.html`: `"Bajrang Tour And Travels"` (`L6`)<br>`places.html`: `"Photo Gallery - Bajrang Tour And Travels"` (`L6`) | Missing high-intent local keywords (`Ghatshila`, `Tour Packages`, `Taxi & Sightseeing`, `Jamshedpur`). |
| **Meta Descriptions** | `index.html` L7 has a 12-word generic description; **`places.html` has none**. | Under-optimized for click-through rate; no mention of sightseeing, cab rentals, or Jamshedpur/Burudih/Phuldungri. |
| **Heading Structure** | Single `<h1>` per page (`index.html` L109, `places.html` L91). | Good single-H1 discipline, though `index.html` H1 (`Discover Ghatshila`) is overwritten by JS slides (`Escape to Ghatshila`, `Into the Wild`), which weakens keyword stability for crawlers. |
| **Semantic HTML** | Uses `<header>`, `<nav>`, `<section>`, `<footer>`. | Missing `<main>` landmark on both pages; `places.html` uses `<div class="gallery-header">` and `<div class="gallery-tabs">` instead of semantic landmarks. |
| **Structured Data** | **Missing** | No `TravelAgency` / `LocalBusiness` or `FAQPage` JSON-LD schema. |
| **Open Graph & Twitter Cards** | **Missing** | No `og:title`, `og:description`, `og:image`, `og:url`, or `twitter:card` tags for WhatsApp/social link previews (critical since bookings happen via WhatsApp!). |
| **Canonical, Sitemap, Robots** | **Missing** | No `<link rel="canonical">`, `sitemap.xml`, or `robots.txt` in the project. |
| **Image Alt Text** | Present on 7 gallery images in `places.html`, empty/generic `"Full view"` on `#lightboxImg` (`index.html` L360). | Gallery alt text is minimal (`"Burudi Dam"` rather than descriptive local context like `"Burudih Dam lake view in Ghatshila, Jharkhand"`). |
| **Internal Linking** | Basic links between `index.html` and `places.html`. | No contextual links from homepage destination lists or packages to specific gallery categories or booking anchors. |

---

## 7. Performance Audit

| Performance Area | Current State | Impact & Bottleneck |
| :--- | :--- | :--- |
| **Artificial Loader Delay** | `.loader` runs a 1.8s CSS progress animation (`style.css` L111) covering the entire viewport (`z-index: 9999`). | Directly harms **Largest Contentful Paint (LCP)** and perceived speed on mobile networks. |
| **Render-Blocking Scripts** | `<script src="https://unpkg.com/@phosphor-icons/web"></script>` in `<head>` without `defer` (`index.html` L14, `places.html` L14). | Blocks HTML parsing until unpkg responds and executes. |
| **Unoptimized External Images** | 4 full-size 1280px Wikimedia images in `data.js` L16–L19; 5 Google `encrypted-tbn0` URLs in `places.html`. | No `loading="lazy"`, no `decoding="async"`, no `width`/`height` attributes (causes **CLS**), no WebP/AVIF or responsive `srcset`, and dependency on third-party hotlinks. |
| **CSS Bloat & Inline Styles** | 679 lines in `style.css` with unused sections (`.stats-section`, `.contact`, `.reach-grid`) + heavy inline `style=""` attributes in HTML. | Extra transfer size and maintenance friction. |
| **Mobile Scroll Performance** | `background-attachment: fixed` on `body.dark-mode` (`style.css` L67) + `backdrop-filter: blur(12px)` on navbar/modals. | `background-attachment: fixed` causes repaint jank on mobile Safari/Chrome. |
