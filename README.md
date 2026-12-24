# aryandita.cv · Personal Hospitality Portfolio

Website portofolio pribadi milik **I Gede Aryandita Praftian** (`aryandita.cv`) dari Badung, Bali, dirancang dengan gaya **Guest Folio & Stationery** dan alur satu halaman **Front Office & Hospitality** (*Holiday Inn Resort Bali Canggu*, 2× OJT via SMK & LPK Pratama Widya Mandala Badung).

Dibangun tanpa build step dengan **HTML5, CSS3, ES Modules, Lenis v1.3.31, Web Animations API native, & Noto Sans Balinese** (tanpa GSAP/Motion CDN).

## Struktur Satu Halaman
1. **Hero & Registration Slip**: Potret formal Front Office, nama, tagline layanan tamu, tombol **Unduh CV (PDF)**, **Hubungi Saya**, salin email, LinkedIn, serta kartu ringkasan cepat HRD.
2. **Tentang Saya (`#about`)**: Cerita singkat nilai pelayanan perhotelan, perjalanan dari Badung, serta tombol audio opsional sapaan pria **`Om Swastyastu`** dan nada **Rindik Pelog**.
3. **Pengalaman (`#experience`)**: Lini masa dua periode OJT Front Office di **Holiday Inn Resort Bali Canggu** beserta tanggung jawab utama.
4. **Keahlian (`#skills`)**: Dikelompokkan menjadi **Hard Skill**, **Soft Skill**, dan **Bahasa** (Indonesia, Basa Bali, Inggris menengah).
5. **Pencapaian & Sorotan (`#highlights`)**: Total 12 bulan di satu resor IHG 144 kamar, penyambutan lobi 3 shift dalam 3 bahasa, medali penghargaan sekolah, dan buku antologi Halo Penulis.
6. **Pendidikan & Pelatihan (`#education`)**: Pendidikan formal/vokasi serta catatan penempatan OJT dan penghargaan.
7. **Sertifikat & Penghargaan (`#certificates`)**: 4 kredensial resmi (OJT LPK & Prakerin SMK Holiday Inn Resort Bali Canggu, medali penghargaan sekolah, dan antologi Halo Penulis) dengan pratinjau lightbox penuh.
8. **Di Luar Shift (`#hobbies`)**: Hobi pribadi (terpisah dari kompetensi CV) dengan logo resmi, galeri demo + lightbox zoom, dan tautan langsung: **Pasraman Aksara Bali `v1.2.0`**, **Sit With Me `v0.18.18`**, **Naura Hoshino V2 (`v2.3.0`)**, **Lucian's Magic Journey**, serta **Agni's / Lisa's Journey**.
9. **Kontak (`#contact`)**: Email (`paryandita@gmail.com`), LinkedIn, GitHub, lokasi Badung (tanpa nomor WhatsApp/telepon publik), jam **WITA (`Asia/Makassar`)**, dan CV cetak/PDF 1-klik.

## Fitur Tambahan
- **Tirai Pembuka `Om Swastyastu` (Sekali per Sesi)**: Menampilkan salam `ᬑᬁ ᬲ᭄ᬯᬲ᭄ᬢ᭄ᬬᬲ᭄ᬢᬸ · Om Swastyastu` singkat (~1,4 detik, dapat ditutup klik/`Esc`, dilewati saat animasi dimatikan).
- **Dwibahasa (`EN / ID`) & Tema Siang / Malam**: Didukung kontrol level animasi (`Full / Gentle / Off`).

## Preview Lokal di Windows (Tanpa Node.js)
```powershell
powershell -ExecutionPolicy Bypass -File .\preview.ps1
```
Lalu buka **http://127.0.0.1:8080**.
