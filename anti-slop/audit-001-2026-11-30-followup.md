# Laporan Susulan Audit Anti-Slop (Audit 001 Follow-Up)

- **Tarikh:** 2026-11-30
- **Mod:** Mode 2 (AFTER / Susulan Pembaikan)
- **Rujukan Audit:** `anti-slop/audit-001-2026-11-30.md`
- **Arah Reka Bentuk:** `DESIGN.md` — Klinik Kesihatan Moden yang Tenang & Tegas (Mineral hangat `#F7F6F2`, slate gelap `#18201E`, hijau zamrud gelap `#16463A` / `#0B241E`)
- **Design Read:** Reading this as: Laman korporat dan klinik kesejahteraan BTOP Wellness untuk pengurusan sumber manusia serta eksekutif di Malaysia, dalam gaya Klinik Kesihatan Moden yang Tenang & Tegas, dial **ENERGY 2 / RHYTHM 3 / MOTION 1**.

---

## 1. Status 21 Penemuan Audit

| # | Keutamaan | Peraturan | Status | Tindakan Pembaikan |
|---|---|---|---|---|
| 1 | HIGH | R-02 | FIXED | Semua em dash (`—`) dan typo `(WIP)` disingkirkan daripada `index.html`; diganti dengan koma, noktah, dan tanda hubung jujur `(MYT)`. |
| 2 | HIGH | R-17, R-38 | FIXED | Statistik tanpa sumber (`1,500+`, `42%`, `98.4%`, `12+`, `32%`) dibuang dan digantikan dengan huraian metodologi penilaian yang telus. |
| 3 | HIGH | R-18, R-38 | FIXED | Seksyen testimoni fiksyen dan pautan `#testimoni` dibuang sepenuhnya sehingga testimoni pelanggan sebenar dibekalkan. |
| 4 | HIGH | R-23, R-38 | FIXED | Logo `BT` rekaan dibuang dan diganti tanda kata `BTOP Wellness`; alamat, telefon, emel, dan no. SSM rekaan diganti penanda `[DATA SEBENAR: ...]`; placeholder borang ditukar kepada contoh neutral. |
| 5 | HIGH | R-36 | FIXED | Bar kepercayaan, lencana `SSL ENCRYPTED`, tuntutan `HRD Corp`/`DOSH`/`Majlis Profesion Kesihatan`, dan jaminan respon 1 hari bekerja dikeluarkan. |
| 6 | HIGH | R-25 | FIXED | Semua pasangan warna disemak dengan `contrast-check.py` dan dipertingkatkan melebihi 4.5:1 teks / 3.0:1 sempadan interaktif (`mineral-500`, `ink-600`, `ink-500`, `emerald-800`, `emerald-200`, `danger-700`). |
| 7 | HIGH | R-26, R-27 | FIXED | Pautan `alert()` diganti dengan elemen `<dialog>` asli boleh tutup melalui `Escape` dan butang `Tutup`; borang mempunyai amaran mod pratonton jujur, ringkasan ralat, keadaan memuatkan, dan skrin berjaya/tetap semula. |
| 8 | HIGH | R-39, R-32 | FIXED | Hierarki tajuk berurutan tanpa lompat `<h5>`; lapisan asas CSS menetapkan `cursor: pointer`/`not-allowed` dan `:focus-visible`; `prefers-reduced-motion` disokong; pautan langkau ditambah; menu mudah alih menyokong `Escape`; ralat borang menggunakan `aria-invalid` dan `aria-describedby`. |
| 9 | HIGH | R-03 | FIXED | Butang menu mudah alih mempunyai label teks `Menu`/`Tutup` dan saiz 87x44px; semua pautan/butang >= 44px tinggi; header padat 65px di telefon; grid 3-fasa disusun 1 lajur (375px) -> 2+1 (768px) -> 3 lajur (1440px) tanpa limpahan mendatar. |
| 10 | HIGH | R-37 | FIXED | Arah reka bentuk dirakam dalam `DESIGN.md` dengan dial **ENERGY 2 / RHYTHM 3 / MOTION 1**. |
| 11 | MEDIUM | R-07 | FIXED | `.bg-tech-grid` dibuang sepenuhnya daripada `src/input.css` dan `index.html`. |
| 12 | MEDIUM | R-09, R-19 | FIXED | Palang pengumuman dengan `animate-pulse`, lencana *eyebrow* di atas `<h1>`, dan penunjuk `SISTEM AKTIF` dibuang sepenuhnya. |
| 13 | MEDIUM | R-06 | FIXED | `Space Mono`, sintaks `// 01.`, `PROG-01`, dan `[!]` digantikan dengan gandingan `Newsreader` + `Source Sans 3`. |
| 14 | MEDIUM | R-04 | FIXED | Semua ikon hiasan seragam ala Lucide dibuang daripada teks dan peluru senarai; hanya ikon garisan ringkas mengiringi label teks butang `Menu` dengan `aria-hidden="true"`. |
| 15 | MEDIUM | R-08 | FIXED | Semua anak panah hiasan (`→`, `↗`, `↓`) dibuang daripada butang dan pautan. |
| 16 | MEDIUM | R-14 | FIXED | Kad seragam digantikan dengan 1 blok utama program + 3 baris indeks bergaris (*editorial ruled rows*). |
| 17 | LOW | R-05 | FIXED | Templat AI generik digantikan dengan ritma bervariasi merentas Hero (7/5), Tentang Kami (4/8 + jalur 3-fasa), Program (utama + baris bergaris), Hubungi (5/7), dan Footer 2-kolum. |
| 18 | LOW | R-20, R-29 | FIXED | Palet ditukar kepada mineral hangat + slate gelap dengan aksen tunggal hijau zamrud gelap (`emerald-800` / `emerald-950`). |
| 19 | LOW | R-11 | FIXED | Butang pil `rounded-full` diseragamkan kepada skala jejari `6px` (`rounded-md`) untuk kawalan/input dan `8px` (`rounded-lg`) untuk panel. |
| 20 | LOW | R-15, R-16 | FIXED | CTA ditukar kepada tindakan spesifik (`Tempah Sesi Konsultasi`, `Minta Cadangan Korporat`, `Pilih Program`) dengan ayat Bahasa Melayu yang konkrit. |
| 21 | LOW | R-31 | FIXED | Komen pemisah hiasan dan komen naratif berulang dibersihkan daripada `index.html` dan `src/input.css`. |

---

## 2. Pengesahan Kontras (`contrast-check.py`)

| Pasangan Warna | Nisbah | Teks Biasa (4.5:1) | Teks Besar / Komponen (3.0:1) |
|---|---|---|---|
| `#18201E` (`ink-900`) atas `#F7F6F2` (`mineral-50`) | `15.36:1` | PASS | PASS |
| `#4A4E4D` (`ink-600`) atas `#F7F6F2` (`mineral-50`) | `7.80:1` | PASS | PASS |
| `#4A4E4D` (`ink-600`) atas `#FFFFFF` (`white`) | `8.44:1` | PASS | PASS |
| `#4A4E4D` (`ink-600`) atas `#EEECE5` (`mineral-100`) | `7.14:1` | PASS | PASS |
| `#636764` (`ink-500`) atas `#F7F6F2` (`mineral-50`) | `5.31:1` | PASS | PASS |
| `#FFFFFF` atas `#16463A` (`emerald-800`) | `10.65:1` | PASS | PASS |
| `#FFFFFF` atas `#11352C` (`emerald-900`) | `13.38:1` | PASS | PASS |
| `#16463A` (`emerald-800`) atas `#F7F6F2` (`mineral-50`) | `9.85:1` | PASS | PASS |
| `#E6EFEA` (`emerald-50`) atas `#0B241E` (`emerald-950`) | `13.93:1` | PASS | PASS |
| `#B8CCC3` (`emerald-200`) atas `#0B241E` (`emerald-950`) | `9.70:1` | PASS | PASS |
| `#7E9A90` (`emerald-400`) atas `#0B241E` (`emerald-950`) | `5.38:1` | PASS | PASS |
| `#11352C` (`emerald-900`) atas `#E3EFEA` (`emerald-100`) | `11.34:1` | PASS | PASS |
| `#9F1F1F` (`danger-700`) atas `#FFFFFF` | `7.81:1` | PASS | PASS |
| `#7A7E78` (`mineral-500` sempadan) atas `#F7F6F2` | `3.82:1` | N/A (Sempadan) | PASS |

---

## 3. Log Uji Klik Pelayar (`R-35`)

> Nota: Ejen `browser` asal gagal bersambung kerana Chrome pengguna tidak menjalankan nyahpepijat jauh (`DevToolsActivePort` ENOENT). Pengesahan langsung dijalankan menggunakan **Headless Chrome melalui CDP** terhadap pelayan sementara `http://127.0.0.1:4173/index.html` selepas suntingan akhir `index.html`:

- **Konsol & Rangkaian:** `consoleErrors: []`, `networkErrors: []` (0 ralat, 0 amaran, 0 404).
- **Fon & Gaya Terkompilasi:** `bodyBg: rgb(247, 246, 242)`, `h1Font: Newsreader, Georgia, serif`, `bodyFont: "Source Sans 3", system-ui, -apple-system, sans-serif`, `btnCursor: pointer`.
- **Responsif & Limpahan Mendatar:**
  - `1440x900`: `scrollWidth 1425 <= 1440` (`noOverflow: true`), header `73px`, jalur 3-fasa sebaris 3 kolum (`405x216` setiap satu).
  - `768x1024`: `scrollWidth 753 <= 768` (`noOverflow: true`), jalur 3-fasa mengalir 2 kolum atas (`352x217`) + 1 kolum penuh bawah (`703x192`).
  - `375x812`: `scrollWidth 375 <= 375` (`noOverflow: true`), header `65px`, butang `Menu` bersaiz `87x44px`.
- **Navigasi & Hero CTAs:** Semua 6 pautan (`#utama`, `#tentang-kami`, `#program`, `#hubungi`, `Tempah Sesi Konsultasi`, `Lihat Senarai Program`) menyasarkan seksyen wujud.
- **Pilihan Program:** Klik `Minta Cadangan Korporat` memilih `"Program Kesejahteraan Korporat"` dalam `#program-pilihan` dan menfokuskan `#nama`.
- **Borang Pertanyaan:** Hantar kosong memaparkan `#form-error-summary`, 5 medan `aria-invalid="true"`, dan mesej ralat; hantar data sah melalui keadaan memuatkan (`Menghantar pertanyaan...`, `aria-busy="true"`) ke `#form-success`; klik `Hantar Pertanyaan Baharu` menetapkan semula borang dan fokus ke `#nama`.
- **Menu Mudah Alih (375x812):** Klik `Menu` membuka panel dengan label `Tutup`; kekunci `Escape` menutup dan mengembalikan fokus ke `#mobile-menu-btn`; klik pautan menutup panel.
- **Dialog Undang-Undang:** Klik `Dasar Privasi` membuka `#privacy-dialog` dan `Escape` menutup serta memulangkan fokus; klik `Terma Perkhidmatan` membuka `#terms-dialog` dan butang `Tutup` menutup serta memulangkan fokus.

---

## 4. Delivery Gate (PASS / FAIL)

### Block 1: Hard Gate
- **R-02 PASS:** Sifar em dash (`—`) disahkan dengan imbasan `Select-String` pada `index.html`.
- **R-03 PASS:** Tiada limpahan mendatar pada 1440px, 768px, dan 375px; butang mudah alih `87x44px` dengan label `Menu`.
- **R-17 PASS:** Tiada statistik rekaan dipaparkan; semua angka fiksyen dikeluarkan.
- **R-18 PASS:** Seksyen testimoni fiksyen dibuang sepenuhnya.
- **R-23 PASS:** Tiada aset logo atau butiran syarikat rekaan; maklumat belum disahkan dilabel `[DATA SEBENAR: ...]`.
- **R-24 PASS:** Semua 4 pautan navigasi sepadan dengan 4 seksyen sedia ada.
- **R-25 PASS:** Semua pasangan teks dan sempadan disahkan melalui `contrast-check.py` (4.5:1 teks biasa, 3.0:1 teks besar/sempadan).
- **R-26 PASS:** Semua pautan, butang pilih program, borang, dan `<dialog>` berfungsi penuh; tiada kawalan mati atau `alert()`.
- **R-27 PASS:** Borang mempunyai keadaan kosong/lalai + amaran pratonton, keadaan memuatkan (`aria-busy`), keadaan ralat (`#form-error-summary` + ralat medan), dan keadaan berjaya.
- **R-28 PASS:** Tiada seksyen FAQ templat.
- **R-32 PASS:** Sokongan papan kekunci penuh (`Tab`, `Enter`, `Escape` pada menu mudah alih dan `<dialog>`), `:focus-visible` kontras tinggi, serta pautan langkau `.skip-link`.
- **R-33 PASS:** Semua perubahan ditulis terus dalam fail sumber (`src/input.css`, `tailwind.config.js`, `index.html`), bukan skrip penampalan.
- **R-34 PASS:** Tiada togol tema; palet cahaya tunggal dengan panel gelap terurus (`.surface-dark`) disahkan kontras dan gaya sepenuhnya.
- **R-35 PASS:** CSS dibina semula (`dist/output.css`, kod keluar `0`) dan setiap elemen interaktif diuji melalui Headless Chrome CDP (0 ralat konsol, 0 ralat rangkaian).
- **R-36 PASS:** Tiada tuntutan pematuhan atau jaminan yang tidak disokong bukti.
- **R-37 PASS:** `DESIGN.md` diwujudkan mengikut pilihan arah reka bentuk pengguna.
- **R-38 PASS:** Semua kandungan ialah penerangan perkhidmatan atau placeholder berlabel jujur `[DATA SEBENAR: ...]`.
- **R-39 PASS:** `<html lang="ms">`, `<title>`, mercu tanda semantik (`header`, `nav`, `main`, `footer`), satu `<h1>`, tiada lompat tajuk, `cursor: pointer`/`not-allowed`, `aria-hidden="true"` pada SVG, dan sokongan `prefers-reduced-motion`.
- **R-40 PASS:** Tiada skrip menyekat paparan dalam `<head>`; tiada media tanpa dimensi; tiada metrik prestasi tidak diukur dilaporkan (Lighthouse/CWV: not measured).

### Block 2: Purpose-Gate
- **R-01 PASS:** Palet terhad kepada mineral hangat + slate gelap + aksen zamrud gelap bagi mencerminkan ketenangan dan autoriti klinik kesihatan.
- **R-04 PASS:** Tiada ikon hiasan pustaka seragam pada teks atau peluru; ikon garisan ringkas terhad kepada butang `Menu` dengan label teks.
- **R-06 PASS:** `Newsreader` + `Source Sans 3` dipilih untuk menggantikan monospace terminal agar sejajar dengan amalan kesihatan.
- **R-07 PASS:** Corak grid titik dibuang; latar belakang bersih menggunakan permukaan warna terstruktur sahaja.
- **R-08 PASS:** Tiada anak panah hiasan pada butang atau pautan.
- **R-09 PASS:** Tiada lencana pil atau lencana *eyebrow* hiasan di atas `<h1>`.
- **R-10 PASS:** Sifar *glassmorphism* atau kekaburan latar.
- **R-12 PASS:** Bayangan terhad kepada native `<dialog>` (`shadow-lg`) untuk membezakan lapisan modal daripada halaman.
- **R-13 PASS:** Sifar kesan *glow*.
- **R-14 PASS:** Program utama dibezakan dalam panel berbingkai melintang manakala 3 program sokongan menggunakan baris indeks bergaris.
- **R-19 PASS:** `MOTION 1` (hover/active/focus sahaja); sifar gelung denyut atau animasi tatalan.
- **R-22 PASS:** Tiada ilustrasi templat digunakan.

### Block 3: Liveliness
- **Dials & Design Read PASS:** `ENERGY 2 / RHYTHM 3 / MOTION 1` diisytiharkan dalam `DESIGN.md` dan dipatuhi pada setiap seksyen.
- **Focal Point & Structure PASS:** Satu fokus jelas per paparan dengan ruang putih berstruktur (`py-14 sm:py-20 lg:py-28`).
- **Deliberate Accent & Motif PASS:** Aksen tunggal `emerald-800` pada CTA utama dan penunjuk indeks `Newsreader` italic (`01`, `02`, `03`) bersama garisan pemisah mineral.

### Block 4: Craftsmanship & Quality Locks
- **C-1..C-5 PASS:** Setiap keputusan ada alasan bertulis dalam `DESIGN.md`; tiada kawalan mati atau fakta rekaan.
- **R-05, R-11, R-15, R-16, R-20, R-21, R-29, R-30, R-31 PASS:** Susunan asimetri (`RHYTHM 3`), skala jejari `6px`/`8px`/`0px`, CTA spesifik, prosa Bahasa Melayu bebas kata kunci kosong, palet 2 neutral + 1 aksen, tiada klon produk SaaS, dan alasan satu baris dicatat.
