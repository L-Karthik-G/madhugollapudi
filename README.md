# madhugollapudi

Personal executive portfolio website of Madhusudhana Rao Gollapudi (`madhugollapudi.com`).

## Modular Background (`Vanta.js Waves`)

The animated background and its matching light/dark color overlay live in two self-contained files:
- `effects/vanta-waves.css`
- `effects/vanta-waves.js`

To revert back to the solid `#191512` / `Cappuccino` design, remove the `<link rel="stylesheet" href="effects/vanta-waves.css">`, `<div id="vanta-bg">`, and `<script type="module" src="effects/vanta-waves.js">` lines from `index.html`.

## Run & Test Locally

```sh
# Start local server (http://127.0.0.1:4173)
npm run dev

# Run static, contrast & HTTP server tests
npm test
```
