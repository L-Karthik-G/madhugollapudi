# madhugollapudi

Personal executive portfolio website of Madhusudhana Rao Gollapudi (`madhugollapudi.com`).

## Design & Themes

- **Typography:** `Space Grotesk` (display & metric numerals), `Plus Jakarta Sans` (body prose), `JetBrains Mono` (eyebrows, credentials, dates).
- **Dark Theme (`Obsidian & Burnished Copper`):** `#171717` background, `#292522` surfaces, `#F5F1EA` text, `#D99A68` copper, `#A99B8B` muted taupe.
- **Light Theme (`Cappuccino` — matched to `karthikgollapudi.com`):** `#f4ebe1` background, `#fdf8f2` cards, `#eadbc8` secondary, `#23170f` text, `#6f4e37` accent, `#7c5e48` muted.
- **Brand Standard:** Documented in [BRAND.md](BRAND.md) and served live at `/brand` ([brand.html](brand.html)) and `/brand.md`.

## Run & Test Locally

Requires Node.js 20+ (no external packages needed for local serving or core tests).

```sh
# Start local development server (http://127.0.0.1:4173)
npm run dev

# Run automated static, contrast, link & HTTP route tests
npm test

# Optional: run full Playwright browser E2E checks (if playwright is installed)
npm run test:browser
```
