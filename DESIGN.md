# F1 What-If Lab — DESIGN.md

Modern motorsport editorial visual system recorded from [style.css](style.css). Warm alabaster paper with subtle drafting grid lines and near-black ink in light mode, sleek carbon charcoal in dark mode, racing red accent, and elevated cards.

---

## 1. Color System

### Default Theme (Warm Alabaster Motorsport Editorial)
| Token | Value | Role |
|---|---|---|
| `--bg` | `#f4f1ea` | Warm alabaster page background with fine drafting grid |
| `--surface` | `#ffffff` | Elevated cards, inputs, tables |
| `--surface-low` | `#f7f4ee` | Secondary rows, summary boxes, table headers |
| `--surface-mid` | `#ece7dc` | Bar tracks, hover tint |
| `--surface-high` | `#e2dcd0` | Raised hover |
| `--border` | `#d9d2c5` | Thin 1px divider lines |
| `--border-strong` | `#b2a896` | Emphasized input & table borders |
| `--text` | `#121213` | Near-black primary ink |
| `--text-secondary` | `#343330` | Body copy |
| `--text-muted` | `#5d5850` | Captions, metadata, labels |
| `--accent` | `#d61f2c` | Racing red accent |
| `--accent-hover` | `#bb1824` | Hover racing red |
| `--accent-soft` | `rgba(214,31,44,0.08)` | Soft highlight tint |
| `--positive` | `#15803d` | Gain delta |
| `--negative` | `#b91c1c` | Loss delta |

### Dark Mode (`[data-lab-theme="dark"]` — Carbon Charcoal)
| Token | Value | Role |
|---|---|---|
| `--bg` | `#0f0f11` | Carbon charcoal page background with subtle track hairlines |
| `--surface` | `#18181b` | Elevated card surface |
| `--surface-low` | `#1e1e22` | Nested rows & headers |
| `--surface-mid` | `#242429` | Bar tracks |
| `--border` | `#2c2c33` | Thin divider lines |
| `--border-strong` | `#464652` | Input/table outlines |
| `--text` | `#f5f3ef` | Warm off-white ink |
| `--text-secondary` | `#d4d1cb` | Body copy |
| `--text-muted` | `#9e9990` | Captions & labels |
| `--accent` | `#e62638` | Racing red accent |
| `--gold` | `#e5a93c` | Restrained secondary highlight |
| `--accent-soft` | `rgba(230,38,56,0.14)` | Soft dark red tint |

---

## 2. Typography

Four-font pairing matching the motorsport magazine front page:
| Role | Family | Weight | Usage |
|---|---|---|---|
| Headline & numbers | `"Barlow Condensed", system-ui, sans-serif` | 500–700 (`tabular-nums`) | Giant homepage headline (`history` / `different?` in racing red), front-page result headline, ranks (`P1`, `P2`, `Out`), points, badges, kickers |
| Card titles & subheads | `"Space Grotesk", system-ui, sans-serif` | 500–700 | Brand mark, mode titles, story card titles, driver names |
| Accent serif | `"Instrument Serif", Georgia, serif` | 400 italic | Available for editorial callouts |
| Body & controls | `"Plus Jakarta Sans", system-ui, -apple-system, sans-serif` | 400–700 | Body copy, links, inputs, tables, descriptions, labels |

---

## 3. Shape, Layout & Hierarchy

- **Masthead:** Bold `4px` racing-red rule under the masthead.
- **Corners:** Crisp rounded (`--radius-sm: 6px`, `--radius-md: 10px`, `--radius-lg: 14px`).
- **Elevation:** Soft editorial shadows (`--shadow-sm`, `--shadow-md`, `--shadow-hover`) with smooth hover lift (`translateY(-2px)`).
- **Max width:** `1100px` centered, left-aligned content throughout.
- **Homepage order:** Masthead (red rule) → Giant `Barlow Condensed` headline → Question box + red `Run Season` button → 3 story cards (season, title, twist) → Numbered 4×2 mode tiles with descriptions + active state → Quieter `Title-fight labs` section below.
- **Result front page:** Huge headline (moved driver first, then likely champion) + standfirst + `"Try another what-if"` → Top 3 podium with large driver photos & team color stripes → Side-by-side `Real history` vs `Your timeline` comparison → Driver rows with thick team color stripes + team names → Assumptions → Closed `See the numbers` toggle.
- **Loading state:** Disabled `Run Season` button + five red lights start sequence (never delays results; skipped for `prefers-reduced-motion`).
- **Breakpoints:** `480px` (compact phone `360px+`), `768px` (stacked story cards, podium, comparison, 2-col mode grid), `900px`+ (2-col charts & 4-col mode grid).

---

## 4. Accessibility & Credits

- Visible `2px` racing-red `:focus-visible` outlines on every interactive element.
- `prefers-reduced-motion: reduce` disables all animations and transitions.
- Wide tables scroll inside `.table-scroll` / `.wl-scroll`, never overflowing the page sideways.
- Missing API values show `"not available"`; missing photos fall back to team-accented SVG helmets.
- Data credited to Jolpica F1 API; portraits credited to Wikipedia / Wikimedia Commons.
