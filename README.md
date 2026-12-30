# F1 What-If Lab

An interactive Formula One counterfactual simulator built with plain **HTML, CSS, and JavaScript** — no build step, no paid APIs, and ready for **GitHub Pages**.

*Unofficial fan project, not affiliated with Formula One or any team.*

> **Live demo:** https://neilm-claude.github.io/f1-what-if-lab/

![F1 What-If Lab](screenshot.png)

---

## What It Does

- **Ask any F1 what-if** — move a driver to another team, keep a retiring driver in their seat, or flip a classic race. Results lead with the driver you asked about, a top-3 podium, a side-by-side **Real history** vs **Your timeline** comparison, changeable assumptions, and a closed **See the numbers** breakdown.
- **Single-race flips & exact calculators** — e.g. *Massa wins Singapore 2008* (`107–97`), *Norris wins Russia 2021*, *Hamilton wins Abu Dhabi 2021*, *Vettel wins Germany 2018*, *Leclerc wins Monaco 2022*, *Alonso P5 at Suzuka 2012* (assumption), and *Lando Norris 2024* poles & wet races.
- **8 numbered modes** — Quali = Race, Rare Stat Duel, Reverse Grid, No DNFs, Teammate Swap, **Real F1 Archive (1950–2026)**, **Driver Search & Head-to-Head**, and optional **AI Studio (Ollama)**.
- **Title-fight labs** (`2007`, `2008`, `2016`, `2021`) — worm chart, constructor bars, qualifying-vs-finish dumbbell plot, and saved timelines in `localStorage`.
- **Freely licensed Wikimedia Commons media** — season-correct driver portraits (shows **`Photo from [year]`** when using the nearest confirmed year, helmet placeholder when unavailable) and era-matched free logos (falls back to a team-colored text badge if no era-correct free logo exists), all listed in the footer **Image & Logo Credits** page.

---

## How to Use It

### On GitHub Pages
Open your published HTTPS GitHub Pages link — live Jolpica F1 data (`1950–2026`) and Wikimedia Commons photos/logos work automatically with no setup.

### On Your Computer
Jolpica blocks `fetch()` requests from `file:///` (CORS). For all `1950–2026` seasons locally:
1. Open a terminal inside this folder.
2. Run:
   ```bash
   npx serve .
   ```
3. Open `http://localhost:3000` in your browser.

If you double-click `index.html` directly (`file:///`), the built-in full-grid seasons (`2007`, `2008`, `2009`, `2010`, `2012`, `2021`) still work and other seasons show a short message explaining how to run `npx serve .`.

### Optional Local AI (Ollama)
Everything works without Ollama. If you run Ollama locally (`qwen2.5:3b`), it adds a short verified narrative labelled as AI-written and never changes calculated numbers. **Security note:** Never expose port `11434` to the public internet. Visitors on GitHub Pages automatically use the rule-based engine.

### Helmet Vault Auto-Updates (Optional GitHub Actions)
- **Data file:** `helmets-data.js` loads automatically next to `index.html` (no build step).
- **Allowed automatic source:** Wikimedia Commons MediaWiki API only (free-license photos with descriptive `User-Agent`). Commercial auction/memorabilia sites (`RM Sotheby's`, `Bonhams`, `F1 Authentics`) forbid scraping and remain **manual** (`Checked by hand on [date]`).
- **Run updater manually:**
  ```bash
  node scripts/update-helmets.mjs
  ```
- **Daily GitHub Action:** `.github/workflows/update-helmets.yml` is included in the repo and **not enabled or pushed yet**. After you push to GitHub, open the **Actions** tab to enable it; any optional API key belongs in **Settings → Secrets and variables → Actions** (`HELMET_API_KEY`), never in client code.

---

## Known Limits

- **Rough model estimates:** Full-season what-if simulations are rough estimates from a general car-pace + driver-skill + teammate-form model; real F1 seasons also depend on race-by-race upgrades, penalties, and strategy.
- **Simplified single-race flips:** Quick race flips and Title-fight Lab toggles alter only the selected race(s) and ignore knock-on effects like Safety Cars.
- **Strict media licensing:** Only public-domain or freely licensed Wikimedia Commons files are loaded. Teams without a confirmed era-correct free SVG/PNG logo show a clean text badge instead; drivers without a confirmed photo show a helmet placeholder.
- **Jolpica rate limits:** The public Jolpica API occasionally throttles burst requests (HTTP `429`). The app spaces requests and retries automatically, and caches complete responses in `localStorage`.

---

## Credits

- Created by **Neil Maheshwari** for [Hack Club Clanker](https://clanker.hackclub.com/).
- Official historical F1 data: [Jolpica F1 API](https://github.com/jolpica/jolpica-f1).
- Driver portraits & era logos: [Wikimedia Commons API](https://commons.wikimedia.org/) (see the in-app **Image & Logo Credits** page for author, licence, confirmed year, and source link per file).
- Fonts: Google Fonts (`Barlow Condensed`, `Space Grotesk`, `Instrument Serif`, `Plus Jakarta Sans`).
- Zero paid APIs, zero non-free assets, and unofficial fan project not affiliated with F1 or any team.
