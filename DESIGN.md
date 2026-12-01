# DESIGN.md: BTOP Wellness Sdn. Bhd.

> Reading this as: Corporate and mental wellness service site for BTOP Wellness Sdn. Bhd. serving organisations, schools, individuals, and families in Malaysia in a Calm & Authoritative Modern Health Clinic style (warm mineral, dark slate, and deep emerald), dial **ENERGY 2 / RHYTHM 3 / MOTION 2**.

---

## 1. Identiti & Suasana

- **Watak Jenama:** Amalan kesejahteraan klinikal moden yang tenang, kemas, dan berwibawa. Bukan templat produk SaaS, bukan estetika terminal pembangun.
- **Dial:**
  - `ENERGY 2`: Terstruktur dan yakin tanpa menjerit, menggunakan kontras permukaan mineral cerah dan panel zamrud gelap yang berwibawa.
  - `RHYTHM 3`: Variasi komposisi jelas merentas bahagian (6/6 hero split featuring the official workshop photo + 4-column emerald service directory bar and B-TOP emblem, 4/8 Project Funding notice, Corporate EAP intro + 3 interactive flip cards + dark partner bar, interactive 4-tab switcher for Training & Development, full-width 3-column BWSB Therapy + 7/5 dark Kaunseling2U + full-width SeniorCare services, 6-step process, and 5 Care Packages grid for Counseling & Therapy, and 5/7 Contact).
  - `MOTION 2`: Clear hover, active, and focus states paired with user-triggered 3D flip transitions on the 3 Corporate EAP package cards (`0.65s cubic-bezier`), with instant face-swap fallback under `prefers-reduced-motion: reduce` and zero looping or scroll-jacked animations.

---

## 2. Palet Warna (Disahkan melalui `contrast-check.py`)

Had palet: 2 teras neutral hangat/slate + 1 teras jenama & aksen tunggal (`emerald`), ditambah 1 warna ralat semantik (`danger`).

### Permukaan Mineral Hangat (Latar & Sempadan)
- `mineral-50` (`#F7F6F2`): Kanvas utama halaman.
- `mineral-100` (`#EEECE5`): Jalur latar bahagian konsultasi untuk membezakan zon tindakan.
- `white` (`#FFFFFF`): Permukaan blok program utama, borang rasmi, dan bahagian naratif.
- `mineral-200` (`#DCD9CF`) & `mineral-300` (`#C4C0B4`): Garis pemisah struktur (*hairline*) bukan interaktif.
- `mineral-500` (`#7A7E78`): Sempadan kawalan interaktif (input, butang sekunder) — nisbah `3.82:1` atas `#F7F6F2` (PASS >= 3:1 untuk komponen bukan teks).

### Dakwat Slate Gelap (`ink`)
- `ink-900` (`#18201E`): Tajuk utama dan teks berkeutamaan tinggi (`15.36:1` atas `#F7F6F2`).
- `ink-600` (`#4A4E4D`): Teks badan dan keterangan (`7.80:1` atas `#F7F6F2`, `8.44:1` atas `#FFFFFF`, `7.14:1` atas `#EEECE5`).
- `ink-500` (`#636764`): Label sokongan dan teks *placeholder* (`5.31:1` atas `#F7F6F2`, `5.75:1` atas `#FFFFFF`).

### Hijau Zamrud Gelap (`emerald` — Warna Teras & Aksen Tunggal) & Permukaan Butang Hitam
- `emerald-950` (`#0B241E`): Panel skop amalan di Hero, bahagian belakang kad EAP, dan latar Footer.
- `emerald-900` (`#11352C`): Teks pengesahan atas `emerald-100` (`11.34:1`).
- `emerald-800` (`#16463A`): Gelang fokus, pautan teks, dan penunjuk indeks (`9.85:1` atas `#F7F6F2`).
- `black` (`#000000`) -> `neutral-800` (`#262626`) hover -> `neutral-700` (`#404040`) aktif: Permukaan butang dan CTA berlatar atas arahan pemilik jenama dengan teks `#FFFFFF` (`21.00:1` rehat, `15.13:1` hover, `10.37:1` aktif) serta sempadan `emerald-200` (`#B8CCC3`, `9.70:1`) di atas `.surface-dark`.
- `emerald-400` (`#7E9A90`): Teks label sekunder dan sempadan halus atas `#0B241E` (`5.38:1`).
- `emerald-200` (`#B8CCC3`): Teks pautan dan keterangan atas `#0B241E` (`9.70:1`).
- `emerald-50` (`#E6EFEA`): Teks utama atas `#0B241E` (`13.93:1`).
- `emerald-100` (`#E3EFEA`): Latar mesej kejayaan borang.

### Semantik Ralat (`danger`)
- `danger-700` (`#9F1F1F`): Teks dan sempadan ralat pengesahan borang (`7.81:1` atas `#FFFFFF`).

---

## 3. Tipografi & Skala Jejari

- **Fon Paparan (`font-serif`):** `Newsreader` (serif editorial yang tenang dan berwibawa untuk tajuk seksyen, tanda kata jenama, serta nombor indeks `01`, `02`, `03`).
- **Fon Badan & UI (`font-sans`):** `Source Sans 3` (jelas pada saiz teks badan 16px, borang, dan kawalan navigasi). Tiada `Space Mono` atau sintaks ala terminal.
- **Skala Jejari (`R-11`):**
  - `6px` (`rounded-md`): Butang, input borang, dan pautan CTA utama.
  - `8px` (`rounded-lg`): Panel struktur utama (panel skop hero, blok program utama, borang, dan dialog).
  - `0px`: Baris senarai bergaris (*hairline ruled rows*).
- **Motif Identiti:** Garis pemisah *hairline* mineral digabungkan dengan nombor indeks `Newsreader` italic (`01`, `02`, `03`) dan blok maklumat zamrud gelap.

---

## 4. Justifikasi Keputusan Reka Bentuk (R-31)

- **Warna:** Gabungan mineral hangat (`#F7F6F2`) dan hijau zamrud gelap (`#16463A` / `#0B241E`) memancarkan ketenangan dan autoriti perubatan tanpa rupa kelabu teknikal generik.
- **Susun Atur:** Ritma asimetri (`RHYTHM 3`) membezakan pengenalan hero (6/6 bersama foto bengkel sebenar dan bar pautan 4 bidang perkhidmatan), jalur Project Funding (4/8 berstatus Coming Soon), Corporate EAP (intro 5/7, 3 kad lipat interaktif Starter/Standard/Premium, dan bar rakan kerjasama zamrud gelap), Training & Development (penukar 4 tab interaktif dengan pecahan 7/5 butiran modul dan jadual kadar), Counseling & Therapy (panel 3-lajur BWSB Therapy berserta kadar sesi, panel zamrud gelap 7/5 Kaunseling2U berserta isu keluarga/remaja dan kadar, serta panel BTOP SeniorCare bersama 6 perkhidmatan teras, proses 6 langkah, dan grid 5 Pakej Penjagaan), dan bahagian Contact (5/7).
- **Tipografi:** Gandingan serif editorial `Newsreader` dan `Source Sans 3` menggantikan gaya monospace terminal agar sesuai dengan perkhidmatan kesihatan manusia.
- **Ruang (*Spacing*):** Ruang putih berstruktur pada skala mudah alih ke desktop (`py-14 sm:py-20 lg:py-28`) menjarakkan setiap blok kandungan tanpa lompong berlebihan di telefon.
- **Komponen & Kad:** Hanya program utama dan panel teras diberi bekas berbingkai, manakala program sokongan disusun sebagai baris bergaris untuk membentuk hierarki bacaan yang jelas.
- **Ikon:** Tiada ikon hiasan daripada pustaka seragam pada teks atau peluru senarai; hanya satu ikon garisan ringkas mengiringi label teks butang menu mudah alih untuk kejelasan kawalan.
