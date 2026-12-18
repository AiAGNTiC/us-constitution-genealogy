<div align="center">

# Intellectual Genealogy of the U.S. Constitution
### From Ancient Roots to the Bill of Rights — 25 Centuries of Intellectual Influence (509 BCE – 1791)

[![Bilingual: EN / FA](https://img.shields.io/badge/Language-English%20%7C%20%D9%81%D8%A7%D8%B1%D8%B3%DB%8C-6366f1?style=flat-square)](#)
[![Stack](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20Vanilla%20JS-3b82f6?style=flat-square)](#)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-10b981?style=flat-square)](#)
[![Data](https://img.shields.io/badge/Nodes%20%2F%20Edges-37%20%2F%2086-a855f7?style=flat-square)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=flat-square)](LICENSE)

**[Live Demo (English)](https://AiAGNTiC.github.io/us-constitution-genealogy/?lang=en)** · **[نسخهٔ زنده (فارسی)](https://AiAGNTiC.github.io/us-constitution-genealogy/?lang=fa)** · **[راهنمای فارسی (README.fa.md)](README.fa.md)**

</div>

---

## About the Project

An interactive, **bilingual (English / Persian)** web visualization mapping how the U.S. Constitution (1787) and Bill of Rights (1791) emerged from 25 centuries of political philosophy, legal traditions, Protestant covenant theology, colonial self-governance, and practical compromises at the Philadelphia Convention.

Rather than repeating simplified textbook myths, the map is vetted against modern historiography—Bailyn, Wood, Lutz, Rakove, Laslett, Hamburger, Farrand, and Founders Online—explicitly highlighting **common misconceptions**, **contested scholarly debates** (dashed nodes and paths), and **political compromises** (including the slavery clauses).

---

## Key Features

* **Bundled Spine Tree & Zero-Overlap Orthogonal Routing:**
  * In its resting state, the map displays ultra-clean, hair-thin **horizontal Bundled Spine rails (`0.8–0.95px`)** between tiers—eliminating visual spaghetti.
  * When a card is selected or hovered, its exact connections illuminate with **orthogonal rounded-corner paths (`1.45px`)**, distributed card ports, and subtle animated directional pulses. Multi-tier connections route cleanly along outer **Side Highways**, guaranteeing **zero lines ever cross over card bodies**.
* **Free-Scroll Select & Deselect:**
  * Click any card once to **lock (select)** its pathways and scroll freely up and down the 5 tiers without losing your selection or being blocked by a modal. Click the same card again (or press `Esc` / click empty space) to deselect.
* **Three Built-In Navigation Aids for Long Lineages (Desktop & Mobile):**
  1. **Focus Mode (`Connected Only`):** Hides all unrelated cards and empty tiers so the entire multi-century lineage compacts into a single clean viewport.
  2. **Off-Screen Edge Jump Pills:** Whenever connected cards lie above or below your current scroll window, sleek translucent pill bars appear at the top/bottom edges (`↑ 2 above`, `↓ 1 below`). Click any chip to glide smoothly to that card with a luminous pulse ring—without losing your active selection.
  3. **Floating Selection Dock:** A compact frosted-glass bar stays docked at the bottom while you scroll, letting you jump back to the selected card, switch between **Direct Links / Full Lineage**, toggle **Focus Mode**, open the **Detail Drawer**, or deselect (`×`).
* **Non-Blocking Detail Drawer:** Click the subtle `Details` button on any card (or `Full Details` in the dock) to read full historical commentary, `🔎` historiographical corrections, and clickable **Influenced By / Influenced** rationale cards.
* **Instant Bilingual Switching (`فارسی | English`):** Full live toggle between RTL Persian (`Vazirmatn`) and LTR English (`Inter`) with URL sharing (`?lang=en` / `?lang=fa`), `localStorage` persistence, and **cross-language full-text search**.
* **Interactive Constitutional Principles:** Clicking any principle inside the final Constitution card (Separation of Powers, Due Process, Judicial Review, First Amendment, etc.) illuminates its full lineage and works seamlessly with Focus Mode and Off-Screen Jump Pills.

---

## How to Use the Map

1. **Explore Calmly:** Hover any card on desktop for an instant preview of its thin orthogonal connections.
2. **Select & Scroll Freely:** Click a card to lock it, then scroll smoothly across tiers—use the **Off-Screen Top/Bottom Pills** to jump directly to distant ancestors or descendants.
3. **See Everything at Once:** Turn on **Full Lineage** + **Connected Only (Focus Mode)** from the top bar or bottom Floating Dock to compact the entire historical chain onto one screen.
4. **Inspect the “Why”:** Hover any glowing line for a concise tooltip explaining the historical link, or click **Details** to open the full scholarly drawer.

---

## Historiographical Sources

* Bernard Bailyn, *The Ideological Origins of the American Revolution* (1967)
* Gordon S. Wood, *The Creation of the American Republic, 1776–1787* (1969)
* Donald S. Lutz, *The Relative Influence of European Writers on Late Eighteenth-Century American Political Thought* (APSR, 1984) & *The Origins of American Constitutionalism* (1988)
* Jack N. Rakove, *Original Meanings: Politics and Ideas in the Making of the Constitution* (1996)
* Max Farrand (ed.), *The Records of the Federal Convention of 1787*
* Peter Laslett (ed.), *John Locke: Two Treatises of Government* (1960)
* Philip Hamburger, *Separation of Church and State* (2002) & Edwin S. Gaustad, *Liberty of Conscience* (1991)
* Pauline Maier, *American Scripture* (1997) & Garry Wills, *Inventing America* (1978)
* David S. Schwartz & John Mikhail, *The Other Madison Problem*, 89 Fordham Law Review (2021)
* Founders Online (National Archives) & National Constitution Center

---

## Project Structure

```text
us-constitution-genealogy/
├── index.html                           # Bilingual shell, Focus Mode, Off-Screen bars & Dock
├── styles.css                           # Dual RTL/LTR styling, Bundled Spine & thin orthogonal edges
├── data.fa.js                           # Complete Persian dataset (UI, 37 nodes, 86 edges, sources)
├── data.en.js                           # Complete English dataset (1-to-1 parity)
├── script.js                            # Bundled Spine + Zero-Overlap Orthogonal Router, BFS & Focus Mode
├── .nojekyll                            # Disables Jekyll on GitHub Pages
├── .github/
│   ├── workflows/deploy.yml             # Automatic GitHub Pages deployment
│   └── ISSUE_TEMPLATE/                  # Bug report & historical suggestion templates
├── README.md                            # English README
├── README.fa.md                         # Persian README (راهنمای فارسی)
├── CONTRIBUTING.md
├── CHANGELOG.md
└── LICENSE
```

---

## Local Setup & GitHub Pages Deployment

No build step required—open `index.html` directly or serve locally:

```bash
git clone https://github.com/AiAGNTiC/us-constitution-genealogy.git
cd us-constitution-genealogy
python3 -m http.server 8000
```

To publish live on **GitHub Pages**, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**. Every push to `main` automatically deploys both languages (`?lang=en` and `?lang=fa`).

---

## Contributing & License

Scholarly corrections (with citations) and technical improvements are welcome—see [CONTRIBUTING.md](CONTRIBUTING.md). Released under the [MIT License](LICENSE).
