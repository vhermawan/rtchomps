# rithacomps — Implementation Spec

Handoff doc for building the rithacomps B2B air-compressor website. Source of truth for design decisions, content, and behavior. The working prototype lives in `rithacomps-vite/` (React + Vite) and `rithacomps-prototype-standalone.html` (single-file offline copy).

---

## 1. Project context

**Business model:** B2B catalog site for a rotary screw air compressor distributor. **No e-commerce checkout** — no cart, no payment, no public pricing. Every product carries a "Request a Quote" button; pricing is negotiated formally between companies, off-platform.

**Company:** rithacomps — "Industrial Air Solutions"

**Production target:** WordPress + WooCommerce with a Request-a-Quote plugin. A separate product scraper feeds data in via REST API. The prototype is frontend-only and models the UI, not the backend.

**Languages:** Indonesian (default) and English, switchable via an ID/EN toggle in the header. All UI copy lives in one dictionary keyed by locale — never hardcode display strings in components.

---

## 2. Design system

### Colors

| Token | Hex | Use |
|---|---|---|
| Navy (primary) | `#0f2c46` | Header, footer top, CTA bands, hero base |
| Navy deep | `#0a2136` | Footer background |
| Navy light | `#173f63` | Hero gradient end |
| Navy border | `#2e5578` | Borders on dark surfaces |
| Amber (accent) | `#f2b431` | Primary buttons, eyebrows, badges, stat rules |
| Blue link | `#1c5d99` | Links, spec numerals, breadcrumbs |
| Page bg | `#f4f6f8` | Body |
| Surface | `#ffffff` | Cards, alternating sections |
| Border | `#dde3e8` | Card and divider borders |
| Border subtle | `#e7ebef` | Table rows, list dividers |
| Text primary | `#1a2430` | Headings |
| Text body | `#33404a` | Paragraphs |
| Text muted | `#5b6b7a` | Subtitles, labels |
| Text faint | `#7c8b99` / `#94a3ae` | Placeholders, meta |
| Tint | `#eaf1f8` | Spec-stat chips |
| Success | bg `#eaf6ee`, border `#bfe3ca`, text `#215e37` | Form confirmations |

Amber buttons always use navy `#0f2c46` text, never white.

### Typography

- **IBM Plex Sans** — all UI text and headings (400/500/600/700)
- **IBM Plex Mono** — numerals, spec values, eyebrow kickers, placeholder labels (400/500)

Scale: hero h1 42px · page h1 28-30px · section h2 26px · card h3 15.5-16px · body 15px · small 13.5px · meta 11-12px. Eyebrow labels: 12px, weight 700, `letter-spacing: 0.08em`, uppercase, amber.

### Layout

- Max content width 1280px; narrow reading pages (blog post, terms) 760px; about/contact 1000-1100px
- Horizontal padding 28px
- Section vertical padding 64-72px
- Card radius 10px, button radius 6px, chip radius 20px
- Always lay out sibling groups with flex/grid + `gap`, never margins between inline siblings

### Images

There is no real photography yet. Every image slot renders a diagonal-hatch placeholder with a mono-font label saying what belongs there (e.g. `FOTO PRODUK / QGS 15`, `HERO IMAGE`, `MAP PLACEHOLDER`). Hatch pattern:

```css
background: repeating-linear-gradient(45deg,#e2e8ee,#e2e8ee 10px,#eef2f6 10px,#eef2f6 20px);
```

On dark surfaces use `#1c3d5c` / `#193651` at 12px/24px stops. Multi-line labels need `white-space: pre-line`.

---

## 3. Pages

Single-page app with in-memory routing (`page` state). For production, swap to real routes.

### 3.1 Header (persistent)

Sticky, navy, `z-index: 40`. Left: amber `RC` logo tile (38px, radius 6) + wordmark "rithacomps" with the uppercase tagline beneath. Center: nav (Beranda · Produk · Tentang Kami · Blog · Kontak). Right: ID/EN toggle (bordered pill, active side filled amber with navy text), quote-list cart icon with amber count badge, hamburger for mobile.

### 3.2 Home

Sections in order, each fading up on scroll (see §5):

1. **Hero** — two-column grid (1.1fr / 0.9fr) on a `linear-gradient(120deg,#0f2c46,#173f63)`. Left: amber mono kicker chip "ROTARY SCREW AIR COMPRESSOR", 42px headline, subhead, two buttons (amber "Lihat Katalog" → Category, outlined "Hubungi Kami" → Contact). Right: 320px hero image placeholder.
2. **Stats band** — white, 4-up grid, each cell with a 2px amber left rule: `5–30 HP` / Rentang Kapasitas Daya · `6` / Sektor Industri Terlayani · `5 Tahun` / Opsi Garansi Diperpanjang · `100%` / Proses Penawaran Formal. Values in mono 22px.
3. **Featured categories** — eyebrow "KATALOG", 3-up cards. Each card: numbered image placeholder (`01`–`03` in the corner), title, one-line description. Hover lifts 4px with a soft navy shadow. Items: Rotary Screw Air Compressor, Light Industrial Compressor, Air Dryer & Aksesoris.
4. **Popular products** — eyebrow "PILIHAN PELANGGAN", header row with a right-aligned "Lihat Semua →", 3-up ProductCard grid (popular models first).
5. **Why choose us** — white band, centered eyebrow "KEUNGGULAN" + heading, then a 900px-wide **divider list** (not a card grid): each row is a large amber mono number, title, and description, separated by 1px rules.
6. **CTA band** — navy, centered heading + subhead + amber "Hubungi Kami" button.

### 3.3 Category

Breadcrumb → title → subtitle. Two-column: 220px sticky sidebar + product grid.

- Sidebar filters: **Daya (HP)** checkboxes (5/10/15/20/30) and **Tipe Pemasangan** checkboxes (Base Mounted (BM) / Tank Mounted (TM) / Tank Mounted + Dryer (TMD)). Empty filter set = show all; multiple checks within a group are OR'd; the two groups are AND'd.
- Result count on the left, sort `<select>` on the right: Nama A-Z (default), HP Terendah, HP Tertinggi.
- 2-up ProductCard grid; empty state shows "Tidak ada produk yang cocok dengan filter ini."

### 3.4 Product detail

Breadcrumb, then a 1fr/1fr split:

- **Left:** 360px main image placeholder + a 4-up thumbnail strip (`01`–`04`).
- **Right:** optional amber POPULER badge, model as h1, "oleh Quincy Compressor" byline, description, a 3-up spec-stat row on `#eaf1f8` tiles (HP / CFM / bar with mono values), the action row (amber "Request a Quote" + outlined "+ Tambah ke Daftar"), then a bulleted feature list.

Below: a 1.3fr/1fr split. Left is the **technical spec table** (label left in muted grey, value right in mono, 1px row rules) with an amber-underlined section heading. Right stacks **Aplikasi** (pill chips) and **Garansi** (paragraph). Bottom: 3-up related products (three other models).

### 3.5 About

Navy centered hero (title + subtitle). Then: facility-photo placeholder beside the company profile paragraph; a 3-up **Nilai Kami** card row; a 2-up advantages grid reusing the same four advantage items as Home.

### 3.6 Contact

Two columns. Left: form (Nama Lengkap*, Nama Perusahaan, Email*, Pesan) with an amber submit; on submit, swap the whole form for the green success panel. Right: navy info card (address, phone, email, hours) above a 200px map placeholder.

### 3.7 Blog

**List:** title + subtitle, 2-up cards (image placeholder, uppercase blue category, title, excerpt, date). **Post:** 760px column — breadcrumb, category, h1, date, 280px image placeholder, body paragraphs at 15px/1.75.

### 3.8 Terms & Conditions

760px static text page: h1 then seven numbered subsections (heading + paragraph). Content in §7.

---

## 4. Request a Quote flow (the core feature)

Two entry points, one modal.

**A. Single product** — "Request a Quote" on any card or the detail page opens the modal pre-loaded with that product at qty 1.

**B. Quote list (multi-product)** — "+ Tambah ke Daftar" appends the product to a running list (re-adding the same product increments its qty). The header cart badge shows the count. Clicking the cart opens a right-side drawer listing each item with a thumbnail, model, `HP · CFM` line, a qty number input, and a remove link. The drawer's "Request a Quote" button opens the modal pre-loaded with the whole list.

**Modal contents:** a grey summary block listing every requested product with its qty, then the form:

| Field | Required | Note |
|---|---|---|
| Nama Perusahaan | yes | |
| Nama PIC | yes | |
| Email | yes | `type="email"` |
| No. Telepon | yes | side-by-side with email |
| Catatan Kebutuhan | no | textarea, 3 rows |

Products are prefilled from context, never typed by the user.

**On submit:** replace the modal body with a success state — green circled checkmark, "Permintaan Terkirim", and the message "Permintaan penawaran Anda telah dikirim, tim kami akan menghubungi Anda." plus a Tutup button. The prototype only sets local state; in production POST to the quote plugin's REST endpoint and keep this exact confirmation copy.

Both drawer and modal close on backdrop click (stop propagation on the panel itself) and on their × button.

---

## 5. Scroll reveal animation

Home sections fade up as they enter the viewport. One `IntersectionObserver` at `threshold: 0.12`; mark each section with a stable id, and once revealed, unobserve it — the animation never replays.

```
hidden:   opacity 0, translateY(24px)
revealed: opacity 1, translateY(0)
transition: opacity .7s ease, transform .7s ease
```

Applied to: `home-stats`, `home-cats`, `home-products`, `home-why`, `home-cta`. The hero is visible immediately (no reveal). Category cards additionally have a hover transform of `translateY(-4px)` with `box-shadow: 0 12px 24px rgba(15,44,70,0.1)` over `.25s`.

---

## 6. Product data

Quincy Compressor QGS Series, fixed-speed rotary screw, 8.5 bar across the line. `popular: true` on QGS 15 and QGS 20.

| id | Model | HP | kW | CFM | m³/min | Mount | Tank | Voltage | Starter | Noise | Weight | Dimensions |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| qgs-5 | QGS 5 | 5 | 3.7 kW | 20 | 0.57 | Tank Mounted (TM) | 120 L | 220V / 1Ph / 50Hz | DOL | 68 dB(A) | 180 kg | 1150×650×980 mm |
| qgs-10 | QGS 10 | 10 | 7.5 kW | 38 | 1.08 | Tank Mounted (TM) | 270 L | 380V / 3Ph / 50Hz | DOL | 70 dB(A) | 310 kg | 1450×750×1150 mm |
| qgs-15 | QGS 15 | 15 | 11 kW | 58 | 1.64 | Tank Mounted + Dryer (TMD) | 270 L | 380V / 3Ph / 50Hz | DOL | 71 dB(A) | 395 kg | 1450×750×1450 mm |
| qgs-20 | QGS 20 | 20 | 15 kW | 85 | 2.41 | Base Mounted (BM) | — | 380V / 3Ph / 50Hz | Wye-Delta | 72 dB(A) | 480 kg | 1550×850×1250 mm |
| qgs-30 | QGS 30 | 30 | 22 kW | 125 | 3.54 | Base Mounted (BM) | — | 380V / 3Ph / 50Hz | Wye-Delta | 74 dB(A) | 650 kg | 1750×950×1350 mm |

Each product carries an ID and EN description. Card descriptions truncate the description to 92 chars + "…".

**Shared features** (same list for all models): high-efficiency TEFC drive motor · integrated air-cooled after-cooler · Airlogic control system for real-time monitoring · low sound enclosure · QuinSyn-Plus synthetic fluid with 8,000-hour service interval.

**Applications** (chips): Manufaktur · Otomotif · Konstruksi · Percetakan · Makanan & Minuman · Farmasi.

**Warranty copy:** standard 1-year on the base compressor, with optional 3- and 5-year extended coverage for the airend, motor, and other major components.

**Spec table row order:** Model, Daya, Kapasitas Udara, Tekanan Kerja, Tipe Pemasangan, Kapasitas Tangki, Tegangan, Starter, Tingkat Kebisingan, Berat, Dimensi.

---

## 7. Editorial content

### Advantages (Home + About, numbered 01-04)

1. **Produk Bergaransi Pabrik** — every unit ships with an official manufacturer warranty and genuine parts support.
2. **Dukungan Teknis Berpengalaman** — engineers help determine the right spec for your production needs.
3. **Pengiriman & Instalasi Nasional** — delivery and installation across Indonesia.
4. **Layanan Purna Jual** — scheduled maintenance contracts and spare-parts availability to protect uptime.

### Company values (About, 3-up)

Integritas (transparent specs and quoting) · Keandalan (dependable for 24/7 operation) · Kemitraan Jangka Panjang (support well beyond the first transaction).

### Blog posts (4, list + detail, 2 paragraphs each)

| Category | Date | Title |
|---|---|---|
| Panduan | 12 Jan 2026 | Cara Memilih Kapasitas Kompresor yang Tepat untuk Pabrik Anda |
| Perbandingan | 28 Jan 2026 | Rotary Screw vs Piston: Mana yang Cocok untuk Industri Anda? |
| Perawatan | 10 Feb 2026 | 5 Tanda Kompresor Udara Anda Perlu Diservis |
| Analisis Biaya | 3 Mar 2026 | Menghitung Total Cost of Ownership Kompresor Industri |

### Terms sections (7)

Ketentuan Umum · Proses Permintaan Penawaran · Harga & Pembayaran · Pengiriman · Garansi · Batasan Tanggung Jawab · Perubahan Ketentuan.

Two points must survive any rewrite: submitting the quote form is **not** an order or binding contract, and prices are **not** published on the site — they are set through negotiation, volume, and unit configuration.

### Company details (footer + Contact)

Jl. Industri Raya No. 88, Kawasan Industri MM2100, Cikarang Barat, Bekasi 17520, Jawa Barat · +62 21 8990 1234 · sales@rithacomps.co.id · Senin–Jumat, 08.00–17.00 WIB

### Footer

Four columns: brand block (logo, wordmark, positioning line) · Perusahaan (About, Blog, T&C) · Produk (category, Contact) · Informasi Kontak (phone, email). Bottom rule with "© 2026 rithacomps. Seluruh hak cipta dilindungi."

---

## 8. Responsive

Breakpoint at 900px. Below it: hero, product detail, contact, and about splits collapse to one column; the category sidebar moves above the grid (or becomes a collapsible filter panel); category/product grids drop to 1-2 columns; the stats band goes 2×2; the footer stacks; header nav collapses behind the hamburger; the quote drawer goes full-width. Hit targets stay ≥44px. The prototype uses inline styles and does not implement media queries — add them in production.

---

## 9. Production notes

- Replace the static data module with WooCommerce REST API reads; keep the same product shape so components don't change.
- Wire the quote submit to the Request-a-Quote plugin endpoint. Keep the ID/EN confirmation copy verbatim.
- Persist the quote list (localStorage or session) so it survives navigation and reload.
- Swap in-memory `page` state for real routes and give each page a proper title/meta for SEO.
- Replace every hatch placeholder with real photography at the labeled slot.
- Add honeypot/captcha and server-side validation on both forms.
