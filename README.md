<div align="center">

# Intellectual Genealogy of the U.S. Constitution
### From Ancient Roots to 21st-Century Landmarks — 26 Centuries of Ideas & Constitutional Tests (509 BCE – 2024)

[![Bilingual: EN / FA](https://img.shields.io/badge/Language-English%20%7C%20%D9%81%D8%A7%D8%B1%D8%B3%DB%8C-6366f1?style=flat-square)](#)
[![Stack](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20Vanilla%20JS-3b82f6?style=flat-square)](#)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-10b981?style=flat-square)](#)
[![Data](https://img.shields.io/badge/Nodes%20%2F%20Links-87%20%2F%20136-06b6d4?style=flat-square)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=flat-square)](LICENSE)

**[Live Demo (English)](https://AiAGNTiC.github.io/us-constitution-genealogy/?lang=en)** · **[نسخهٔ زنده (فارسی)](https://AiAGNTiC.github.io/us-constitution-genealogy/?lang=fa)** · **[راهنمای فارسی (README.fa.md)](README.fa.md)**

</div>

---

## About the Project

An interactive, **bilingual (English / Persian)** hourglass visualization mapping both sides of American constitutional history:
1. **Upstream Roots (Tiers 1–4 → Tier 5):** 25 centuries of classical philosophy, English Common Law, Protestant covenant theology, colonial charters, European & Scottish Enlightenment, and Philadelphia Convention compromises that produced the U.S. Constitution (1787) and Bill of Rights (1791).
2. **Downstream Legacy (Tier 5 → Tier 6):** **50 landmark events, amendments, and Supreme Court rulings (1791–2024)**—from *Marbury v. Madison*, the Civil War, and the 13th–15th Amendments through *Brown v. Board*, *Miranda*, Watergate, *Carpenter*, and 2024 rulings—organized cleanly across **4 historical eras** plus a calm default view of **10 Key Landmarks**.

---

## Key Features

* **6 Historical Tiers, 87 Nodes & 136 Documented Connections:** 37 core root/Founder nodes + 50 post-1791 constitutional landmarks in full English and Persian parity (`data.*.js` + `events.*.js`).
* **Collapsible Tier 6 Era Bar & Distinct Rectangular Event Plaques:** Tier 6 starts **collapsed** as a sleek horizontal era pill bar (`10 Key Landmarks`, 4 historical eras, and `All 50 Events`) so the genealogy map stays uncluttered. Clicking any era expands wide **horizontal rectangular dossier cards** (visually distinct from the vertical genealogy cards above); clicking again or pressing `Collapse` closes it cleanly.
* **Clean One-Way Separation & Event-to-Roots Tracing:** Selecting any genealogy card in **Tiers 1–4** terminates cleanly at the Constitution (never pulling lines down into Tier 6). Conversely, selecting any **Tier 6 Landmark Event** immediately illuminates its linked constitutional principles and its **complete, continuously bridged intellectual lineage** up through Tiers 1–4.
  * Clicking any **Constitutional Principle** inside the Constitution card lights up its upstream intellectual ancestors (Tiers 1–4) **and** automatically surfaces every matching downstream landmark across all 50 Tier 6 events.
  * Clicking any **Tier 6 Landmark Event** highlights its matching constitutional principles inside the Constitution card—and in **Full Lineage** mode traces its curated intellectual roots all the way back to Tier 1 without cluttering the graph.
* **Bundled Spine Tree & Zero-Overlap Orthogonal Routing:** Ultra-thin horizontal spine rails (`0.8–0.95px`) in the resting state; crisp animated orthogonal paths (`1.45px`) with outer **Side Highways** when active so **zero lines cross over card bodies**.
* **Free-Scroll Select/Deselect + 3 Navigation Aids:**
  1. **Focus Mode (`Connected Only`)** collapses the map to show an entire multi-century lineage in a single frame.
  2. **Off-Screen Jump Pills** appear at the top/bottom edges whenever connected cards lie outside your viewport.
  3. **Floating Selection Dock** stays docked at the bottom for instant return, Direct/Lineage switching, Focus Mode, Details drawer, and Deselect (`×`).
* **Collapsible Primary Sources & Live Archive Links:** Cleanly collapsed by default at the bottom of the page; click to expand 16 scholarly citations and direct links to *Founders Online*, *National Constitution Center*, *Constitution Annotated*, *Oyez*, and *The Avalon Project*.
* **Instant Bilingual Switching (`فارسی | English`) & Cross-Language Search:** Live RTL/LTR toggle (`Vazirmatn` + `Inter`), shareable `?lang=en` / `?lang=fa` URLs, and full-text search across all 87 nodes in either language.

---

## Project Structure

```text
us-constitution-genealogy/
├── index.html                           # Bilingual shell, Focus Mode, Dock & Collapsible Sources
├── styles.css                           # Dual RTL/LTR styling, Tier 6 tabs & Bundled Spine strokes
├── data.fa.js / data.en.js              # Tiers 1–5 (37 nodes, 86 edges, 17 principles, sources)
├── events.fa.js / events.en.js          # Tier 6 (50 landmark events across 4 eras, 1-to-1 parity)
├── script.js                            # Bundled Spine + Orthogonal Router, Era Tabs, BFS & Focus Mode
├── .nojekyll
├── .github/workflows/deploy.yml         # Automatic GitHub Pages deployment
├── README.md / README.fa.md
├── CONTRIBUTING.md / CHANGELOG.md / LICENSE
```

---

## Local Setup & License

No build step required—open `index.html` directly or run `python3 -m http.server 8000`. Released under the [MIT License](LICENSE).
