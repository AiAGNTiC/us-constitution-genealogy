# Changelog / تاریخچهٔ تغییرات

## v5.0.0 — Bundled Spine Tree, Zero-Overlap Routing & Free-Scroll Exploration
### Graph Routing & Visual Polish
- Replaced curved cross-card lines with **Plan 2: Bundled Spine Tree** — calm, ultra-thin horizontal spine rails (`0.8–0.95px`) between visual rows in the resting state.
- Engineered a **zero-overlap orthogonal router** for active paths (`1.05–1.45px`) with rounded corners, distributed card ports, luminous terminal pin dots, and outer **Side Highways** for multi-tier edges so no line ever crosses over card content.
- Upgraded active flow pulse animation for clear directional reading from source to target.

### Free-Scroll Interaction & Off-Screen Navigation (EN & FA)
- Implemented true **Select / Deselect** on card click (first click locks selection with free scrolling; second click, empty-space click, or `Esc` deselects).
- Added **Focus Mode (`Connected Only` / `فقط مرتبط‌ها`)** to hide unrelated cards and empty tiers and compact an entire multi-century lineage into a single frame.
- Added **Off-Screen Edge Jump Pills** at the top and bottom edges of the viewport showing connected cards outside the current scroll view, with smooth jump-and-pulse navigation that preserves the active selection.
- Added **Floating Selection Dock** at the bottom of the screen for instant return to the selected card, Direct/Lineage toggle, Focus Mode toggle, Details drawer button, and quick Deselect.
- Made the Slide-Over Detail Drawer **non-blocking on desktop** (keeping map scrolling free) and added a quick `Details` button on every card.
- Enabled `enablement: true` in `.github/workflows/deploy.yml` for smoother first-time GitHub Pages deployments.

## v4.0.0 — Full Bilingual Edition (Persian / English)
- Added complete 1-to-1 English locale (`data.en.js`) alongside Persian (`data.fa.js`), live RTL/LTR switching, `?lang=` URL sync, and cross-language full-text search.

## v3.0.0 — Data-Driven Architecture, Historiographical Overhaul & Detail Drawer
- Added Colonial Charters, Scottish Enlightenment, Pufendorf & Vattel, and Thomas Paine; corrected Locke pre-1689 dating, Hobbes vs. Coke, Roger Williams 1644 metaphor, John Adams absence, and Common Law juries.

## v2.0.0 — Historiographical Review & Edge Tooltips
- Added Sidney, Wilson, Morris, Franklin, Articles of Confederation, Great Compromise, Bible, Roger Williams, and Iroquois Confederacy.

## v1.0.0 — Initial Release
- Initial 5-tier Persian interactive SVG genealogy map.
