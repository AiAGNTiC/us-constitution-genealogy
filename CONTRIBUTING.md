# Contributing Guide / راهنمای مشارکت

Contributions in **historiography** (sourced corrections, new connections, refinements) and **engineering/UI** are very welcome.

## Editing Historical Data (`data.fa.js` & `data.en.js`)
Because this project is **bilingual**, please keep `data.fa.js` (Persian) and `data.en.js` (English) in strict **1-to-1 structural parity**:
1. Every node `id`, `level`, `debated` flag, and `badges` array must match in both files.
2. Every edge (`from`, `to`, `type`) must match in both files, with clear, sourced `reason` explanations.
3. Every historical claim or revision must cite a reputable scholarly source or primary record (*Farrand's Records*, *Founders Online*, etc.).
4. Mark historiographically contested claims with `type: "debated"` on edges and `debated: true` on nodes.

## Technical Guidelines
- Keep the project **zero-dependency** (pure HTML, CSS, SVG, Vanilla JS).
- Test both **RTL (`?lang=fa`)** and **LTR (`?lang=en`)** layouts on desktop and mobile widths (`< 600px`), plus keyboard navigation (`Tab`, `Enter`, `Esc`).

---

<div dir="rtl">

### خلاصهٔ راهنمای مشارکت به فارسی
* تمام داده‌های فارسی در `data.fa.js` و داده‌های انگلیسی در `data.en.js` نگهداری می‌شوند؛ لطفاً هنگام افزودن یا ویرایش گره/یال، هر دو فایل را با شناسه‌های یکسان به‌روزرسانی کنید.
* هر اصلاح تاریخی باید به منبع دانشگاهی یا سند اولیهٔ معتبر استناد داشته باشد و موارد مورد اختلاف مورخان با `type: "debated"` مشخص شوند.
* پس از تغییرات ظاهری، هر دو حالت فارسی (RTL) و انگلیسی (LTR) را در دسکتاپ و موبایل تست کنید.

</div>
