# madhugollapudi

Personal executive portfolio website of Madhusudhana Rao Gollapudi (`madhugollapudi.com`).

## Design & Themes

- **Layout:** Asymmetric editorial portfolio with a sticky left section index, dossier hero split, numbered impact ledger, chronological timeline, and filterable thought-leadership index.
- **Dark Theme (`Editorial Carbon & Copper`):** `#0b0a0a` ground, `#f1ece6` / `#cfc8c0` ink, `#ff6b4a` copper accent.
- **Light Theme (`Catppuccin Latte`):** `#eff1f5` base, `#e6e9ef` mantle, `#4c4f69` text, `#5c5f77` subtext, `#d20f39` accent.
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
