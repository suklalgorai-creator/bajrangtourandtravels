# Typography Audit

## Findings

- The previous implementation used Playfair Display for `h1`/`h2` and Manrope as the general body/interface font, which made body copy, forms, and supporting content share the same typographic voice as controls.
- Several component rules used local pixel/rem sizes instead of shared type tokens, especially package descriptions, itinerary text, fleet descriptions, FAQ answers, and buttons.
- Package hierarchy needed clearer separation between title, custom-quote label, description, feature list, itinerary, and enquiry CTA.
- The existing mobile typography rules were structurally sound but needed a dedicated readable body font and tighter narrow-screen package sizing.

## Implemented system

- Playfair Display: hero and selected editorial `h1`/`h2` headings.
- Manrope: navigation, buttons, labels, card headings, package titles, and UI controls.
- Inter: body paragraphs, descriptions, itineraries, feature lists, forms, and supporting information.
- Centralized type scale, weight tokens, and fluid heading sizes in `css/base/variables.css`.
- Improved line-height, muted text contrast, letter spacing, and package-card spacing without changing business content.
- Removed forced package-list growth that created large visual gaps in shorter Basic and Pro cards.

## Scope checked

Navigation, hero, section headers, destination/service/package/fleet cards, testimonials, FAQs, contact form, buttons, mobile drawer, footer, places page, and privacy page.

## Verification limitation

Browser rendering and pixel-level contrast checks were not available in this environment. Static HTML/CSS/JS integrity and Node syntax checks were run after implementation.
