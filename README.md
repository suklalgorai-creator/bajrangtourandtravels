# Bajrang Tour And Travels — Upgraded Static Website

A modular, responsive, SEO-ready vanilla HTML/CSS/JS website for **Bajrang Tour And Travels** (Ghatshila, Jharkhand, India).

## Quick Start (Run Locally)

Because this project uses native ES Modules (`<script type="module">`), serve it via any local static web server:

```bash
# Option 1: Python 3
python3 -m http.server 8000

# Option 2: Node.js (npx)
npx serve .
```

Then open `http://localhost:8000` in your browser.

## Deployment

Upload the entire folder directly to any static host (**Netlify**, **Vercel**, **GitHub Pages**, **Cloudflare Pages**, or **cPanel/shared hosting**). No build step, database, or backend server is required.

## Updating Business Info, Packages & Photos

- **Phone numbers, WhatsApp, Email, Map & Social URLs:** Edit `js/config/site-config.js`.
- **Hero Slides, Services, Packages, Fleet, Destinations, Reviews & FAQs:** Edit `js/data/site-data.js`.
- **Owner Photos:** Drop real vehicle or destination photos into `assets/images/vehicles/` or `assets/images/destinations/` and update the `image` path in `js/data/site-data.js`.
- **Brand Logo:** Replace `assets/branding/logo.svg` with your official vector logo if desired.
- **Customer Reviews:** Add Firebase Web config to `js/config/firebase-config.js`, apply `firebase/firestore.rules`, then moderate submissions through `admin.html`. See `firebase/README.md`.

## Image Attribution Inventory

Featured destination photographs use credited Wikimedia Commons, Incredible India, and other referenced source images. Image credits are stored alongside the relevant entries in `js/data/destinations-data.js`.

| Destination | License | Source / Author |
| :--- | :--- | :--- |
| Burudih Dam & Sunset at Burudih Lake | Wikimedia Commons | Existing verified `data.js` Wikimedia assets |
| Subarnarekha River, Ghatshila | CC0 1.0 | Wikimedia Commons |
| Siddheshwar Nath Temple Forest View | Wikimedia Commons | Existing verified `data.js` Wikimedia asset |
| Dharagiri Fall | CC BY-SA 4.0 | Tarunsamanta (Wikimedia Commons) |
| Gouri Kunj | CC BY-SA 4.0 | TITIRKAUSHIKISENGUPTA (Wikimedia Commons) |
| Rankini Mandir (Jadugoda) | CC BY-SA 4.0 | Pinakpani (Wikimedia Commons) |
| Jadugoda Hills View | CC BY-SA 4.0 | Tarunsamanta (Wikimedia Commons) |
| Jubilee Park, Jamshedpur | CC BY 3.0 | Anupmahato (Wikimedia Commons) |
| Dalma Wildlife Sanctuary | CC0 1.0 | Daniel Romanson (Wikimedia Commons) |
| Tata Steel Zoological Park | CC BY-SA 4.0 | Sandeeptopno2016 (Wikimedia Commons) |
| Fleet Vehicles & Brand Mark | Original SVG | Custom vector assets in `assets/` (replace with real owner fleet photos when available) |

## Documentation

Full technical documentation is included in `docs/`:
- `docs/SITE_AUDIT.md`
- `docs/REDESIGN_PROPOSAL.md`
- `docs/IMPLEMENTATION_REPORT.md`
- `docs/PROJECT_STRUCTURE.md`
