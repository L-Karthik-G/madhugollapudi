# Brand Standard — Madhusudhana Rao Gollapudi

The brand for **Madhusudhana Rao Gollapudi** (`madhugollapudi.com`), written for agents and people. Read this file before you design, build or write anything. If something here and a request disagree, ask. If something here is missing, follow the closest rule and add the answer here in the same commit.

- Live specimen: [/brand](/brand) (`brand.html`)
- Raw markdown: [/brand.md](/brand.md)

## 1. Who It Is For

1. **Board Chairs, CEOs & Private Equity Partners** evaluating advisory, board, or M&A technology due-diligence leadership.
2. **Enterprise & GCC Executives** scaling Global Capability Centres, AI platforms, and cloud-native engineering transformations.
3. **Conference Organisers & Media** reviewing speaking engagements, publications, and executive track record.

## 2. The Idea in One Line

**A marketable, high-contrast executive portfolio pairing bold Space Grotesk metric callouts and elevated bento cards with readable Plus Jakarta Sans prose in Obsidian & Burnished Copper (dark) and Cappuccino (light).**

## 3. Voice

- **Person & Tone:** Third-person executive profile in biographical and career sections (`He has led...`), crisp outcome-first statements in impact cards. Measured, authoritative, commercial.
- **Evidence First:** Lead with concrete figures (`30+`, `US$500M+`, `25 → 1,800+`, `2,000+`, `£750M+`, `30–40%`, `25–40%`, `+75 / +95`, `US$170M+`, `CMMI Level 5`).
- **Avoid:** Marketing fluff without numbers, low-contrast muted text, and unverified claims.
- **Links & CTAs:** Direct action labels (`Explore Impact & Ventures ↓`, `Get in Touch on LinkedIn ↗`, `Read ISACA's CMMI case study on Capita ↗`).

## 4. Color

Two explicit themes via `[data-theme="dark"]` (default when no saved preference, respecting `prefers-color-scheme: light`) and `[data-theme="light"]`, toggled via the header Sun/Moon icon button. Every readable text-to-background pairing meets **WCAG AA (>= 4.5:1)**.

### Dark Theme — Obsidian & Burnished Copper (`[data-theme="dark"]`)

| Token | Hex | Contrast on `--bg` | Use |
| --- | --- | --- | --- |
| `--bg` | `#171717` | — | Primary obsidian ground |
| `--bg-2` | `#1f1c19` | — | Elevated gradient & education surface |
| `--surface` | `#292522` | — | KPI cards, impact cards, timeline cards, toggle button |
| `--surface-hover` | `#322d29` | — | Interactive hover state |
| `--ink` | `#F5F1EA` | 15.92:1 | Headings, metric figures, card titles |
| `--ink-2` | `#DDD6CC` | 12.43:1 | Body prose, bullet items, card descriptions |
| `--mute` | `#A99B8B` | 6.61:1 | Muted taupe labels, dates, secondary nav |
| `--accent` | `#D99A68` | 7.49:1 | Burnished copper eyebrows, impact figures, borders, CTA fill |
| `--btn-bg` | `#D99A68` | — | Primary CTA button fill (`--btn-ink: #171717`, 7.49:1) |

### Light Theme — Cappuccino (`[data-theme="light"]`, matched to `karthikgollapudi.com`)

| Token | Hex | Contrast on `--bg` | Use |
| --- | --- | --- | --- |
| `--bg` | `#f4ebe1` | — | Warm cappuccino cream page ground |
| `--bg-2` | `#eadbc8` | — | Latte foam secondary surface & chips |
| `--surface` | `#fdf8f2` | — | Warm cream cards, elevated panels, toggle button |
| `--surface-hover` | `#fffbf7` | — | Interactive hover surface |
| `--ink` | `#23170f` | 14.84:1 | Espresso primary headings & KPI figures |
| `--ink-2` | `#362519` | 12.41:1 | Dark roast body prose & descriptions |
| `--mute` | `#7c5e48` | 5.02:1 | Mocha taupe labels, nav links, dates |
| `--accent` | `#6f4e37` | 6.32:1 | Coffee brown primary accent, impact figures, primary CTA fill (`--btn-ink: #fdf8f3`) |
| `--accent-hover` | `#543927` | 8.93:1 | Hover accent |

## 5. Typography

Loaded from Google Fonts:

- **Display & Headings:** `Space Grotesk` (`500`, `600`, `700`) — hero headline, section titles, KPI numbers, card titles, buttons.
- **Body & UI:** `Plus Jakarta Sans` (`400`, `500`, `600`, `700`) — body prose, experience descriptions, bullets, navigation.
- **Metadata & Badges:** `JetBrains Mono` (`400`, `500`, `600`) — eyebrows, credential bar, KPI labels, dates.

| Role | Family | Size | Weight | Line Height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Hero `h1` | Space Grotesk | `clamp(2.55rem, 4.8vw, 4.1rem)` | 700 | 1.04 | `-0.03em` |
| Section `h2` | Space Grotesk | `clamp(1.9rem, 3.3vw, 2.6rem)` | 700 | 1.12 | `-0.025em` |
| KPI / Impact figure | Space Grotesk | `clamp(1.55rem, 2.5vw, 2.25rem)` | 700 | 1.05 | `-0.03em` |
| Body prose | Plus Jakarta Sans | `0.98rem`–`1.05rem` | 400 | `1.68`–`1.72` | `0` |
| Eyebrow / date | JetBrains Mono | `0.70rem`–`0.78rem` | 600 | 1.4 | `0.06em`–`0.11em` |

## 6. Layout

- **Container:** `max-width: 1180px`, centered, generous horizontal gutter `clamp(1.25rem, 4vw, 2.5rem)`.
- **Slim Sticky Navbar:** Monogram `MG` + `Madhu Gollapudi` left; `About`, `Impact`, `Leadership`, `Experience`, `Insights`, `Contact` + Sun/Moon icon toggle right.
- **Hero + KPI Ribbon:** Asymmetric 2-column intro (headline, positioning, credentials bar, 2 CTAs left; portrait card right) above a full-width 5-card KPI ribbon (`30+`, `US$500M+`, `25 → 1,800+`, `2,000+`, `£750M+`) and client pill strip.
- **Impact Bento Grid:** 3-column bento showcasing featured `25 → 1,800+` Capita Digital Development Centre card (`span 2`), `30–40%` Automation Savings, `25–40%` AI Gain, `+75 / +95` NPS, `US$170M+` Delivery, and `Cloud-Native & POC-A-THON` (`span 2`).
- **Measure & Spacing:** Body copy capped at `60ch`–`72ch` for effortless scanning.

## 7. The Signature Element

**The Burnished Metric Bento & Warm Cream Dossier:** High-contrast `Space Grotesk` outcome figures (`25 → 1,800+`, `30–40%`, `25–40%`, `US$500M+`, `£750M+`) paired with subtle `--accent` top/left accent rules on `--surface` cards.

## 8. Components

- **Theme Toggle (`.theme-toggle-btn`):** `38×38px` icon-only button displaying a Sun SVG in Dark mode and Moon SVG in Light mode.
- **Buttons (`.btn`):** `.btn-primary` (solid `--btn-bg` with `--btn-ink`) and `.btn-secondary` (`--surface` with `--line-2` border). Max 2 buttons side by side.
- **KPI Cards (`.kpi-card`):** Top `2px solid var(--accent)` accent rule, bold `Space Grotesk` numeral, `JetBrains Mono` uppercase caption.
- **Insight Cards (`.insight-card`):** Filterable 2-column cards (`All (11)`, `Articles (7)`, `Speaking (4)`) with category eyebrow and right-aligned date/city.

## 9. Motion

- `0.18s`–`0.25s` `cubic-bezier(0.16, 1, 0.3, 1)` hover lifts (`translateY(-2px)`) and border accents.
- `@media (prefers-reduced-motion: reduce)` disables all transitions and smooth scrolling.

## 10. Imagery

- Authentic executive portrait (`unnamed.jpg`, `object-position: top center`) framed in `.portrait-card`.

## 11. Accessibility

- Skip-to-content link, semantic landmarks (`<header>`, `<main>`, `<section>`, `<footer>`), `:focus-visible` outlines, keyboard-dismissible mobile drawer (`Escape`), ARIA tab roles, and `>= 4.5:1` contrast across both themes.

## 12. Checklist Before You Ship

- [ ] Both `[data-theme="dark"]` (Obsidian & Burnished Copper) and `[data-theme="light"]` (Cappuccino) pass `>= 4.5:1` contrast.
- [ ] Sun/Moon icon toggle switches themes cleanly and persists across reload.
- [ ] Zero horizontal overflow at `1440px` and `390px`.
- [ ] `npm test` and `npm run test:browser` pass.
- [ ] `BRAND.md` and `brand.md` match identically.

## 13. Where Things Live

| Part | Location |
| --- | --- |
| Portfolio page & tokens | [index.html](index.html) |
| Brand specimen (`/brand`) | [brand.html](brand.html) |
| Brand standard docs (`/brand.md`) | [BRAND.md](BRAND.md) & [brand.md](brand.md) |
| Portrait image | [unnamed.jpg](unnamed.jpg) |
| Local dev server | [scripts/dev.mjs](scripts/dev.mjs) |
| Static & HTTP tests | [tests/site.test.mjs](tests/site.test.mjs) |
| Browser E2E tests | [tests/browser.test.mjs](tests/browser.test.mjs) |

## 14. References

- **karthikgollapudi.com:** Cappuccino light color scheme (`#f4ebe1`, `#fdf8f2`, `#23170f`, `#6f4e37`, `#8b5e3c`, `#7c5e48`), Space Grotesk headings, and Sun/Moon SVG theme toggle.
- **Original `madhugollapudi` site:** Marketable headline KPI strip (`30+`, `US$500M+`, `25 → 1,800+`, `2,000+`, `£750M+`) and outcome-driven executive showcase.
- **DesignTaste moodboard `dt_5h9t5jwj` (`leerob.com`, `delba.dev`, `ardholt.com`):** Asymmetric portrait dossier layout, readable prose measure, and structured executive hierarchy.
