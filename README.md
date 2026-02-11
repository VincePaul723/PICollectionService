# PI Collection — Property Investor Search

A simple web shell for property investors to enter their preferred home layout (location, beds, baths, price, type) and open the same search on **Zillow**, **Redfin**, **Realtor.com**, and **Trulia** in new tabs.

## How to use

1. Open `index.html` in a browser (double-click or drag into Chrome/Edge/Firefox), or run a local server:
   ```bash
   npx serve .
   ```
2. Enter a **location** (city, state, or ZIP) and optional filters (beds, baths, price, property type).
3. Click **Search all sites** to open all four sites in new tabs with your criteria, or click any single site card to open just that one.

## Notes

- Each site is opened via its public search URL; PI Collection does not use private APIs or scrape data.
- Beds/baths/price are encoded where the site’s URL format supports it; otherwise the site opens with location and you can apply filters there.
- Pop-up blockers may block “Search all sites” from opening multiple tabs; allow pop-ups for this page or use the individual site cards.

## Files

- `index.html` — Page structure and form
- `styles.css` — Layout and dark theme
- `app.js` — Builds search URLs and opens tabs
