# aryandita.cv · Personal Hospitality Portfolio

Website portofolio pribadi milik **I Gede Aryandita Praftian** (`aryandita.cv`) dari Badung, Bali. Fokus utama situs ini adalah menampilkan perjalanan, filosofi layanan, pengalaman **Front Office perhotelan** (*Holiday Inn Resort Bali Canggu*, 2× OJT via SMK & LPK Pratama Widya Mandala Badung), serta menempatkan hobi menulis cerita dan eksperimen digital sebagai catatan perjalanan hidup di waktu luang.

Dibangun dengan pendekatan **Daylight Bali Editorial** yang hangat, ringan, manusiawi, dan tanpa build step (**HTML5, CSS3, ES Modules, GSAP v3.15 + ScrollTrigger + SplitText, Motion v12.9.2, Lenis v1.3.31, & Noto Sans Balinese**).

## Fitur Utama
- **Daylight Bali Editorial (Default Terang + Mode Malam Basalt)**: Terinspirasi oleh kehangatan material batu kapur, linen, terakota, dan pencahayaan alami Bali, lengkap dengan indikator waktu **WITA (`Asia/Makassar`)** langsung di bar atas dan footer.
- **Hero Editorial Spotlight**: Potret formal Front Office transparan (`assets/spotlight-portrait.png`) di atas lengkungan arsitektur Bali tipis dengan efek kedalaman GSAP dua lapis.
- **Kartu Sapaan Tiga Bahasa (`Basa Bali · Bahasa Indonesia · English`)**: Sapaan Front Desk interaktif di bagian Filosofi Layanan yang otomatis menyesuaikan waktu Bali WITA (*Semeng / Tengai / Sanja / Wengi*) lengkap dengan Aksara Bali.
- **Dominan Hospitality & Front Office**: Catatan pengalaman 2× OJT di resor IHG 144 kamar, riwayat pendidikan LPK/SMK/SMP, serta kompetensi layanan tamu, operasional lobi, 3 bahasa (`Bahasa Indonesia`, `English Intermediate`, `Basa Bali`), dan `Microsoft Office (Word, Excel, PowerPoint)`.
- **Bagian Khusus Hobi & Jejak Perjalanan**: Menampilkan trilogi *Lucian's Magic Journey* (ditulis kelas 6 SD–8 SMP), seri *Agni's & Lisa's Journey* + antologi *Aku dan Pilihan Terbaikku*, serta hobi eksplorasi digital (*Pasraman Aksara Bali* dengan font asli & synthesizer Rindik, *Sit With Me*, *Naura Hoshino V2*, *Vermilion SMP*) dengan pemisahan yang jelas dari karier utama.
- **Interactive ATS Hospitality CV & `@media print`**: Klik **Resume / CV** untuk meninjau CV khusus Hospitality/Front Office beserta pasfoto formal dan cetak atau **Save as PDF**.
- **Dwibahasa (`EN / ID`) & Kontrol Animasi (`Full / Gentle / Off`)**: Pergantian bahasa instan dan pengaturan intensitas animasi tersimpan di `localStorage`, mengatur langsung mesin **Lenis** (*smooth scroll* berbobot), **GSAP ScrollTrigger & SplitText**, serta **Motion.dev** (*spring* taktil pada tombol, kartu, dan modal).

## Struktur Proyek
```text
├── index.html            # Struktur semantik Daylight Bali Editorial, JSON-LD, & modal CV/Hobi
├── 404.html              # Halaman 404 bertema Daylight Bali Editorial
├── manifest.webmanifest  # Web app manifest
├── robots.txt            # Aturan crawler & referensi sitemap
├── sitemap.xml           # Peta situs kanonik untuk https://aryandita.cv/
├── CNAME                 # Binding domain kustom GitHub Pages (aryandita.cv)
├── .gitignore            # Mengabaikan .agents/ (skill lokal) & file sementara
├── assets/
│   ├── spotlight-portrait.png            # Potret formal Front Office transparan (Hero Spotlight & Modal CV)
│   ├── CV-I-Gede-Aryandita-Praftian.pdf  # CV Front Office Bahasa Inggris siap unduh 1-klik
│   ├── bali-hospitality-detail.png       # Foto editorial meja resepsionis pagi Bali
│   ├── project-pasraman.png          # Cover hobi Pasraman Aksara Bali
│   ├── project-sitwithme.png         # Cover hobi Sit With Me Desktop Companion
│   ├── project-sitwithme-chars.png   # Pratinjau karakter Nara & Raka
│   ├── NotoSansBalinese-Regular.ttf  # Font resmi Aksara Bali
│   ├── og-image.png                  # Gambar preview Open Graph & Twitter Card
│   └── README.md                     # Panduan aset
├── css/
│   └── styles.css        # Token tema Daylight/Basalt, layout editorial, & @media print
├── js/
│   ├── data.js           # Sumber konten terpusat EN / ID
│   ├── i18n.js           # Pengelola bahasa EN / ID + pembaruan meta title/description
│   ├── animations.js     # Orkestrasi Lenis v1.3.31 + GSAP v3.15 (ScrollTrigger/SplitText) + Motion.dev spring
│   └── main.js           # Orkestrator halaman, modal hobi, Rindik Web Audio, & modal CV
├── preview.ps1           # Server HTTP statis lokal tanpa perlu Node.js
└── README.md             # Panduan proyek & deploy GitHub Pages
```

## Preview Lokal di Windows (Tanpa Node.js)
Jangan membuka `index.html` langsung lewat `file://` karena browser memblokir ES Modules (`import`). Jalankan server lokal `preview.ps1`:

```powershell
powershell -ExecutionPolicy Bypass -File .\preview.ps1
```

Lalu buka **http://127.0.0.1:8080** di browser.

## Deploy Domain `aryandita.cv`
1. Push isi folder `Aryan` ke repository GitHub (branch `main`). Folder `.agents/` diabaikan oleh [`.gitignore`](./.gitignore).
2. Aktifkan **Settings → Pages → Deploy from a branch** (`main` / `(root)`). File [`CNAME`](./CNAME) sudah berisi `aryandita.cv`.
3. Arahkan DNS `aryandita.cv` di `ola.cv/domains` ke record `A` GitHub Pages (`185.199.108.153` s.d. `185.199.111.153`) dan `CNAME www → aryandita.github.io`, lalu aktifkan **Enforce HTTPS**.
