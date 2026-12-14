# Simulasi CAT SKD CPNS — 10.000 Soal Valid (90 Paket Tryout)

Platform web simulasi, evaluasi konsep, dan latihan interaktif **CAT SKD CPNS** 100% *offline-first* (tanpa build step, kompatibel dibuka langsung via `index.html` maupun di-host di GitHub Pages sebagai PWA offline) yang mengacu pada **KepmenPANRB No. 321 Tahun 2024** serta riset **FR SKD CPNS 2024–2026**.

## Fitur Utama

### 1. Bank 10.000 Soal Valid & Terverifikasi (90 Paket Tryout CAT Penuh + Bonus)
- **8 Paket Kurasi Utama HOTS FR 2024–2026 (880 soal)** + **82 Paket Ekspansi Terverifikasi (Paket 9–90 · 9.020 soal)** + **100 Soal Bonus Khusus** = **10.000 soal unik** (`2.730 TWK`, `3.185 TIU` termasuk **728 TIU Figural SVG**, dan `4.085 TKP` dengan pembahasan skenario spesifik) berdistribusi kunci A–E seimbang dan ID stabil.
- **Mode Ujian Lengkap**:
  - Simulasi CAT Penuh (110 soal · 100 menit / 130 menit Disabilitas Netra) dengan ambang batas Formasi Umum, Cumlaude/Diaspora, Disabilitas/Papua/3T, dan Netra.
  - **Strategi Urutan Subtes** (`TWK→TIU→TKP`, `TIU→TKP→TWK`, `TKP→TWK→TIU`, `TWK→TKP→TIU`).
  - **Paket Acak (10.000 Soal)**, **Mini Tryout Subtes** (TWK 30 · TIU 35 · TKP 45), **Sprint Kilat** (15 soal · 12 menit), dan **Mode Kuis Kilat 60 Detik** (mendukung pintasan keyboard `A–E` / `1–5` dan evaluasi soal setelah selesai).

### 2. Evaluasi & Bedah Konsep Per Soal (`study-guide.js`)
- Muncul langsung di **Halaman Hasil Ujian**, **Pembahasan Layar Penuh (Cetak/PDF)**, **Mode Belajar**, **Kuis Kilat 60 Detik**, dan **Bank Soal Explorer**.
- Mencakup **Diagnosis Jawaban Personal** (termasuk perbandingan bobot TKP Skor 5 vs pilihan Anda & coaching kecepatan `> 60 detik`), **Pembahasan Soal**, **Konsep & Pola Umum 22 Topik** + **deteksi sub-pola otomatis**, **3 langkah menjawab variasi soal bentuk lain**, serta **jebakan yang harus dihindari**.
- Terhubung 1-klik ke **15/15 Modul Materi**, **5 Lab Interaktif**, dan **Latih 10 Soal Variasi Topik Sama**.

### 3. Pengalaman Ujian CAT (Desktop & Mobile)
- **Mode Tampilan CAT BKN Autentik** (mendukung kontras penuh di Tema Terang maupun Tema Gelap, status nomor hijau/merah/kuning, serta tombol *Simpan & Lanjutkan*).
- **Kertas Coretan Digital (Scratchpad)** berbasis Canvas (sentuh, mouse, stylus, 4 warna, penghapus, undo) + tab catatan teks (`K`).
- **Pembaca Soal Suara (Text-to-Speech Bahasa Indonesia)** (`V`), **Coret / Eliminasi Opsi** (`✕` atau klik kanan), **Stopwatch Per Soal**, **Mode Jeda (Pause)**, **Pengingat Fokus**, **Autosave `beforeunload`**, **Figural Lightbox Zoom**, serta pintasan keyboard lengkap.

### 4. 15 Modul Ringkasan, 5 Lab Interaktif & 60 Flashcard 3D
- **15 Modul Ringkasan & Rumus Cepat** lengkap dengan tabel referensi (UUD 1945, Pancasila, Pembeda Halus TWK, EYD V, pecahan–persen istimewa, tabel P–Q, silogisme, strategi figural, dan bedah jebakan TKP Skor 4 vs 5) + **Cetak Rumus**.
- **Lab Latihan Interaktif (5 Mini-Trainer + Pintasan Keyboard `1–4` & `Enter`)**:
  1. Arena Pecahan ↔ Persen Istimewa (TIU)
  2. Duel Kata Baku KBBI & Peluluhan K-T-S-P EYD V (TWK)
  3. Jodohkan Pasal UUD 1945, Sejarah & Sila Pancasila (TWK Matching Board)
  4. Lab Logika Silogisme & Anti-Jebakan Fallacy (TIU)
  5. Duel TKP Skor 5 vs Skor 4 (TKP BerAKHLAK)
- **60 Flashcard 3D Interaktif** (20 TWK, 20 TIU, 20 TKP) dengan pintasan keyboard (`Spasi`, `←`/`→`, `1`, `2`).

### 5. Analitik, Bank Soal Explorer & Utilitas Data
- **Target Instansi & Countdown Hari-H**, **Streak Harian**, **Target Harian**, **Bank Soal Salah (Remedial Otomatis)**, **Bookmark (`S`)**, dan **Catatan Pribadi** per soal.
- **Analisis Gap Ambang Batas**, **Analisis Manajemen Waktu + Top 5 Soal Terlama**, **Kalkulator Integrasi Nilai Akhir CPNS (40% SKD + 60% SKB)**, **Kalender Konsistensi 12 Minggu (84 Hari)**, **Grafik Tren Multi-Subtes**, **Perbandingan 2 Sesi Tryout**, dan **Peta Penguasaan 22 Topik**.
- **Bank Soal Explorer (10.000 Soal)** dengan filter **Subtes, 22 Topik, Paket, Status, pencarian cepat**, serta **Latih Hasil Filter Ini**, **Ekspor/Impor Backup JSON** (termasuk progres Lab Interaktif), **Cetak / Simpan PDF**, dan **PWA Offline (`sw.js`)**.

## Cara Menggunakan

1. **Langsung Offline**: Buka `index.html` langsung di browser Desktop atau Mobile.
2. **GitHub Pages (PWA Offline)**: Aktifkan **Settings → Pages → Branch `main` / root (`/`)**.

## Verifikasi Otomatis

```bash
node verify.mjs
```

Memvalidasi seluruh **10.000 soal**, 90 paket × 110 + 100 bonus, 728 SVG Figural, 15/15 modul materi terhubung ke `CPNSStudyGuide`, 60 flashcard, 5 Lab Interaktif, pembahasan spesifik TKP, mesin skor KepmenPANRB 321/2024, kalender aktivitas, perbandingan sesi, dan kalkulator SKD+SKB.
