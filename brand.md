# Brand Standard — Madhusudhana Rao Gollapudi

The brand for **Madhusudhana Rao Gollapudi** (`madhugollapudi.com`), written for agents and people. Read this file before you design, build or write anything. If something here and a request disagree, ask. If something here is missing, follow the closest rule and add the answer here in the same commit.

- Live specimen: [/brand](/brand) (`brand.html`)
- Raw markdown: [/brand.md](/brand.md)

## 1. Who It Is For

1. **Board Chairs, CEOs & Private Equity Partners** evaluating advisory, board, or M&A technology due-diligence leadership.
2. **Enterprise & GCC Executives** scaling Global Capability Centres, AI platforms, and cloud-native engineering transformations.
3. **Conference Organisers & Media** reviewing speaking engagements, publications, and executive track record.

## 2. The Idea in One Line

**An asymmetric executive editorial dossier pairing serif authority with hairline-structured evidence, high-contrast prose in Editorial Carbon (dark) and Catppuccin Latte (light), and zero decorative clutter.**

## 3. Voice

- **Person & Tone:** Third-person executive dossier in biographical and career sections (`He has led...`), concise declarative statements in outcomes and disciplines. Measured, factual, commercial.
- **Evidence First:** Lead with concrete figures (`30+`, `US$500M+`, `25 → 1,800+`, `2,000+`, `£750M+`, `CMMI Level 5`) rather than adjectives.
- **Avoid:** Marketing hype ("disruptive ninja", "world-shattering"), generic AI filler, and repeated claims across sections.
- **Links & CTAs:** Use direct action labels with directional arrows (`Connect on LinkedIn ↗`, `View Experience ↓`, `Documented in ISACA's CMMI case study on Capita ↗`).
- **On-brand examples:**
  - *"Product Innovation & Architectural Transformation · AI Platforms · GCC Leadership"*
  - *"Built a world-class Digital Development Centre from 25 to 1,800+ professionals."*
  - *"Open to advisory, board and consulting engagements on AI platforms, enterprise transformation and GCC strategy."*

## 4. Color

Two explicit themes via `[data-theme="dark"]` (default fallback; respects `prefers-color-scheme: light`) and `[data-theme="light"]`. Every text-to-background pairing must meet **WCAG AA (>= 4.5:1)** for normal text.

### Dark Theme — Editorial Carbon & Copper (`[data-theme="dark"]`)

| Token | Hex | Contrast on `--bg` | Use |
| --- | --- | --- | --- |
| `--bg` | `#0b0a0a` | — | Page background |
| `--bg-elevated` | `#100e0e` | — | Spotlight outcome, dossier card, education & contact panels |
| `--surface` | `#161414` | — | Pills, row hover surface, theme toggle |
| `--surface-hover` | `#1d1a1a` | — | Interactive hover state |
| `--ink` | `#f1ece6` | 16.84:1 | Primary headings, role titles, bold values |
| `--ink-2` | `#cfc8c0` | 11.94:1 | Body prose, bullet items, descriptions |
| `--mute` | `#9b948f` | 6.62:1 | Rail labels, stat captions, right-aligned dates |
| `--line` | `#262121` | — | Section rules, table dividers, rail border |
| `--line-2` | `#352f2e` | — | Elevated card borders, secondary button borders |
| `--accent` | `#ff6b4a` | 7.02:1 | Eyebrow labels, active index marker, period dates, spotlight border, progress bar |
| `--btn-bg` | `#f1ece6` | — | Primary pill button fill (ink text `#0b0a0a`, 16.84:1) |

### Light Theme — Catppuccin Latte (`[data-theme="light"]`)

| Token | Hex | Contrast on `--bg` | Use |
| --- | --- | --- | --- |
| `--bg` | `#eff1f5` | — | Catppuccin Latte Base page background |
| `--bg-elevated` | `#e6e9ef` | — | Catppuccin Latte Mantle panels & cards |
| `--surface` | `#e6e9ef` | — | Pills, row hover, theme toggle |
| `--surface-hover` | `#dce0e8` | — | Catppuccin Latte Crust hover state |
| `--ink` | `#4c4f69` | 7.06:1 | Catppuccin Latte Text — primary headings & titles |
| `--ink-2` | `#5c5f77` | 5.53:1 | Catppuccin Latte Subtext1 — body prose & descriptions |
| `--mute` | `#5c5f77` | 5.53:1 | Secondary labels & dates (never use Overlay0/1/2 `#6c6f85`+ for readable copy) |
| `--line` | `#ccd0da` | — | Catppuccin Latte Surface0 hairline dividers |
| `--line-2` | `#bcc0cc` | — | Catppuccin Latte Surface1 elevated borders |
| `--accent` | `#d20f39` | 4.80:1 | Catppuccin Latte Red — eyebrows, active index, spotlight border, progress bar |
| `--focus` | `#1e66f5` | 4.34:1 | Catppuccin Latte Blue — `:focus-visible` outline ring |
| `--btn-bg` | `#4c4f69` | — | Primary pill button fill (text `#eff1f5`, 7.06:1) |

**Color rules:**
- Never mix leftover blue/purple glow shadows or borders into the palette.
- `--accent` is reserved for directional cues, active states, eyebrow markers, and hairline focal borders — never full-card backgrounds.

## 5. Typography

All three families are loaded from Google Fonts with zero paid font dependencies:

- **Display Serif:** `Instrument Serif` (`400`, normal & italic) — hero name, section headings, discipline titles, active rail label, metric numerals.
- **Body & UI Sans:** `Inter` (`400`, `500`, `600`, `700`) — all body prose, timeline descriptions, role headings, buttons.
- **Metadata Mono:** `JetBrains Mono` (`400`, `500`) — numbered section indices, uppercase eyebrows, dates, locations, scale tags.

| Role | Family | Size | Weight | Line Height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Hero `h1` | Instrument Serif | `clamp(2.85rem, 5.2vw, 4.5rem)` | 400 | 0.98 | `-0.025em` |
| Section `h2` | Instrument Serif | `clamp(2rem, 3.4vw, 2.75rem)` | 400 | 1.08 | `-0.01em` |
| Discipline `h3` | Instrument Serif | `1.45rem` (23px) | 400 | 1.15 | `0` |
| Subtitle lead | Inter | `1.15rem` (18.4px) | 500 | 1.45 | `0` |
| Body prose | Inter | `1rem`–`1.03rem` (16–16.5px) | 400 | `1.65`–`1.72` | `0` |
| Eyebrow / date | JetBrains Mono | `0.72rem`–`0.78rem` (11.5–12.5px) | 500 | 1.4 | `0.08em`–`0.12em` |

**Don't:**
- Don't set readable body prose below `15px` or below `4.5:1` contrast.
- Don't apply gradient text fills (`-webkit-background-clip: text`) to headings.

## 6. Layout

- **Shell:** `.page-shell` max-width `1340px`, centered, 2-column grid (`220px` sticky left rail `.side-rail` + `minmax(0, 1fr)` `.main-col`) with `clamp(2rem, 4vw, 4rem)` gap. Collapses to 1 column at `<= 1024px`.
- **Reading measure:** Prose paragraphs capped at `60ch`–`68ch` (`max-width: 65ch` on timeline summaries and bullets).
- **Section rhythm:** Each `.section-block` uses `3.25rem` vertical padding and a single `1px solid var(--line)` top border. Last items in `.timeline-row` and `.editorial-row` omit `border-bottom` to prevent double lines.
- **Radii:** `999px` for pill buttons/tags/toggle, `10px` (`--radius`) for portrait dossier, spotlight, education, and contact panels, `6px` for industry tags. Zero drop shadows.

## 7. The Signature Element

**The Editorial Index & Hairline Ledger:** A sticky left numbered rail (`01 Overview` through `07 Contact`, where the active item shifts to italic `Instrument Serif` with a `--accent` index number) paired with `1px` hairline-divided data rows (`timeline-row`, `editorial-row`, `stat-ledger`, `geo-row`) that keep executive credentials scannable without card boxes.

## 8. Components

- **Topbar (`.topbar`):** Sticky `1px` bottom-bordered header (`Madhu Gollapudi.` serif mark, `Brand`, `LinkedIn ↗`, theme toggle pill, and mobile `Menu` trigger). `white-space: nowrap` enforced on brand mark and toggle so mobile `390px` stays single-line.
- **Buttons (`.btn`):** Two variants only — `.btn-primary` (solid `--btn-bg` pill) and `.btn-secondary` (transparent bordered pill). Maximum two buttons side by side.
- **Dossier Card (`.dossier-card`):** `unnamed.jpg` portrait (`aspect-ratio: 4 / 4.3`, `object-position: top center`) above a 2-column hairline `.stat-ledger` with `.stat-wide` spanning the 5th metric so no cell is orphaned.
- **Spotlight Outcome (`.spotlight-outcome`):** `--bg-elevated` panel with `3px solid var(--accent)` left bar for the ISACA CMMI Level 5 case study.
- **Editorial Rows (`.editorial-row`):** Full-row clickable links with category marker (`Speaking` / `Article`), title, 1-line summary, and right-aligned date/location; filterable via `.filter-tabs` (`All`, `Articles`, `Speaking`).

## 9. Motion

- Subtle `0.18s`–`0.25s` `cubic-bezier(0.16, 1, 0.3, 1)` transitions on link hovers, button lifts (`translateY(-1px)`), and row indentation (`padding-left: 0.9rem`).
- Zero ambient floating orbs, zero pulsing dots, zero scroll-blocking reveal animations.
- `@media (prefers-reduced-motion: reduce)` disables all transitions and smooth scrolling.

## 10. Imagery

- Only authentic portrait photography (`unnamed.jpg`, `object-position: top center`) is used. No stock illustrations, decorative blobs, or unverified headshots.

## 11. Accessibility

- Skip-to-content link (`.skip-link`) targeting `#overview`.
- High-contrast `:focus-visible` 2px outline (`--focus`) on all interactive controls.
- Keyboard-dismissible mobile drawer (`Escape` closes, `aria-expanded` & `aria-hidden` synced).
- Semantic landmarks (`<header>`, `<aside>`, `<main>`, `<section>`, `<footer>`) and ARIA tab roles on the Writing & Speaking filter.

## 12. Checklist Before You Ship

- [ ] Both `[data-theme="dark"]` (Editorial Carbon) and `[data-theme="light"]` (Catppuccin Latte) pass `>= 4.5:1` contrast on all body/metadata text.
- [ ] Topbar stays on one line at `390px` phone width with zero horizontal overflow.
- [ ] No double `1px` borders between consecutive sections and list rows.
- [ ] `npm test` passes (valid links, contrast audit, HTTP routes `/`, `/brand`, `/brand.md`).
- [ ] No build step required; `index.html`, `brand.html`, `brand.md`, and `unnamed.jpg` work directly on static GitHub Pages.
- [ ] `BRAND.md` and `brand.md` stay identical in the same commit when any token or component changes.

## 13. Where Things Live

| Part | Location |
| --- | --- |
| Portfolio page & CSS tokens | [index.html](index.html) |
| Brand specimen page (`/brand`) | [brand.html](brand.html) |
| Brand standard docs (`/brand.md`) | [BRAND.md](BRAND.md) & [brand.md](brand.md) |
| Portrait image | [unnamed.jpg](unnamed.jpg) |
| Local static dev server | [scripts/dev.mjs](scripts/dev.mjs) |
| Automated static & HTTP tests | [tests/site.test.mjs](tests/site.test.mjs) |
| Browser E2E verification | [tests/browser.test.mjs](tests/browser.test.mjs) |
| Agent rule | [AGENTS.md](AGENTS.md) |

## 14. References

- **Lee Robinson (`leerob.com`):** Editorial serif/sans hierarchy, 16–17px comfortable reading measure, right-aligned date row tables (`Blogs`), and asymmetric bio + visual split.
- **Shu Ding (`shud.in`):** Sticky left section-index rail with vertical hairline rule and italic serif active state.
- **Delba de Oliveira (`delba.dev`):** Asymmetric portfolio/bio pairing and high-contrast ink primary CTA.
- **Paco Coursey (`paco.me`):** Multi-column typographic index without card borders (`Leadership & Expertise`).
- **Ardholt (`ardholt.com`):** Dark-theme `Instrument Serif` + `Inter` + `JetBrains Mono` typography and warm carbon (`#0b0a0a`) / off-white (`#f1ece6`) / copper-vermilion editorial framing.
- **Catppuccin Latte:** Official light palette (`#eff1f5`, `#e6e9ef`, `#4c4f69`, `#5c5f77`, `#ccd0da`, `#d20f39`, `#1e66f5`).
