// Bank Soal SKD CPNS — TIU Paket 8 (Grand Tryout Super HOTS: 35 Soal, TIU-246 s.d. TIU-280)
// Komposisi resmi BKN: 4 Analogi Verbal, 4 Silogisme, 4 Penalaran Analitis,
// 3 Berhitung Cepat, 4 Deret Bilangan, 4 Perbandingan Kuantitatif, 4 Soal Cerita Numerik,
// 2 Figural Serial, 2 Figural Analogi, 2 Figural Ketidaksamaan, 2 Figural Matriks 3x3.
// Distribusi kunci jawaban (A..E): tepat [7, 7, 7, 7, 7].

window.registerCPNSQuestions([
  // =========================================================================
  // ANALOGI VERBAL (4 Soal: TIU-246 .. TIU-249)
  // =========================================================================
  {
    id: "TIU-246",
    subtest: "TIU",
    topic: "Analogi Verbal",
    paket: 8,
    source: "FR SKD CPNS 2025",
    question:
      "Semakin tinggi transparansi proses pengadaan barang publik, semakin rendah celah terjadinya praktik penyimpangan anggaran.\nKalimat yang memiliki pola hubungan logis paling setara dengan kalimat di atas adalah ....",
    options: [
      "Semakin ketat pengawasan sanitasi pangan, semakin kecil risiko terjadinya keracunan massal di masyarakat.",
      "Semakin luas lahan pertanian yang dialihfungsikan, semakin tinggi ketergantungan negara pada impor beras.",
      "Semakin banyak peserta yang mendaftar seleksi, semakin besar kebutuhan ruang ujian dan pengawas lapangan.",
      "Semakin panjang durasi pelatihan teknis pegawai, semakin meningkat kompetensi pelayanan di unit loket.",
      "Semakin deras curah hujan di wilayah hulu sungai, semakin tinggi debit air yang mengalir ke daerah hilir."
    ],
    answer: 0,
    explanation:
      "Kalimat asal memiliki pola korelasi berbalik nilai yang bernuansa preventif: semakin tinggi [faktor pengendali positif] → semakin rendah [risiko/dampak negatif]. Opsi A memiliki pola dan arah yang persis sama: semakin ketat pengawasan sanitasi pangan (pengendali positif) → semakin kecil risiko keracunan massal (dampak negatif). Opsi B, C, D, dan E semuanya berpola korelasi searah (semakin naik → semakin naik)."
  },
  {
    id: "TIU-247",
    subtest: "TIU",
    topic: "Analogi Verbal",
    paket: 8,
    source: "FR SKD CPNS 2024",
    question:
      "Meskipun memiliki cadangan sumber daya alam melimpah, suatu daerah tetap sulit berkembang jika kualitas sumber daya manusianya tertinggal.\nKalimat yang setara pola hubungannya dengan kalimat tersebut adalah ....",
    options: [
      "Karena rutin mengikuti pelatihan kepemimpinan, seorang pejabat mampu mempercepat reformasi birokrasi di unitnya.",
      "Meskipun dilengkapi perangkat lunak keamanan mutakhir, sistem informasi instansi tetap rentan bobol apabila pegawainya abai menjaga kata sandi.",
      "Apabila pemerintah daerah membangun jalan penghubung antardesa, distribusi hasil panen petani akan jauh lebih lancar.",
      "Selain memperluas jaringan internet perdesaan, pemerintah juga melatih perangkat desa menggunakan aplikasi pelaporan keuangan.",
      "Sebagian besar warga memilih layanan daring karena waktu antrean di kantor pelayanan fisik dirasa terlalu lama."
    ],
    answer: 1,
    explanation:
      "Kalimat asal berpola konsesif-bersyarat: Meskipun memiliki [modal/potensi besar], [entitas] tetap mengalami [kelemahan] jika [faktor kunci internal lemah]. Opsi B mencerminkan struktur logis yang identik: Meskipun dilengkapi perangkat keamanan mutakhir (modal besar) → sistem tetap rentan bobol (kelemahan) → apabila pegawai abai menjaga kata sandi (faktor kunci internal lemah)."
  },
  {
    id: "TIU-248",
    subtest: "TIU",
    topic: "Analogi Verbal",
    paket: 8,
    source: "Grand Tryout Super HOTS",
    question: "SEISMOGRAF : GEMPA BUMI : SKALA RICHTER = ....",
    options: [
      "Termometer : Suhu : Celcius",
      "Anemometer : Kelembapan : Persen",
      "Higrometer : Curah Hujan : Milimeter",
      "Barometer : Kecepatan Angin : Knot",
      "Altimeter : Tekanan Udara : Pascal"
    ],
    answer: 0,
    explanation:
      "Relasi tiga unsur tersebut adalah [Alat ukur] : [Fenomena/besaran yang diukur] : [Skala/satuan pengukurannya]. Seismograf mengukur gempa bumi dengan skala Richter. Pasangan yang tepat seluruh unsurnya adalah Termometer : Suhu : Celcius (Opsi A). Anemometer mengukur kecepatan angin, higrometer mengukur kelembapan, barometer mengukur tekanan udara, dan altimeter mengukur ketinggian."
  },
  {
    id: "TIU-249",
    subtest: "TIU",
    topic: "Analogi Verbal",
    paket: 8,
    source: "FR SKD CPNS 2025",
    question: "ARSIPARIS : DOKUMEN : KLASIFIKASI = ....",
    options: [
      "Kurator : Pameran : Tiket",
      "Koki : Dapur : Kompor",
      "Auditor : Laporan Keuangan : Verifikasi",
      "Nahkoda : Pelabuhan : Jangkar",
      "Notaris : Gedung : Akta"
    ],
    answer: 2,
    explanation:
      "Jembatan relasinya adalah [Profesi] : [Objek kerja utama] : [Tindakan/proses inti terhadap objek]. Arsiparis menangani dokumen melalui proses klasifikasi. Pola yang identik adalah Auditor : Laporan Keuangan : Verifikasi (auditor memeriksa laporan keuangan melalui proses verifikasi)."
  },

  // =========================================================================
  // SILOGISME (4 Soal: TIU-250 .. TIU-253)
  // =========================================================================
  {
    id: "TIU-250",
    subtest: "TIU",
    topic: "Silogisme",
    paket: 8,
    source: "FR SKD CPNS 2025",
    question:
      "Diketahui tiga premis berikut:\n(1) Jika seorang ASN lulus uji kompetensi manajerial, maka ia memenuhi syarat promosi jabatan administrator.\n(2) Jika memenuhi syarat promosi jabatan administrator, maka ia wajib mengikuti pelatihan kepemimpinan tingkat III.\n(3) Pak Hendra tidak wajib mengikuti pelatihan kepemimpinan tingkat III.\nKesimpulan yang paling sah dari ketiga premis tersebut adalah ....",
    options: [
      "Pak Hendra memenuhi syarat promosi jabatan administrator tetapi belum lulus uji kompetensi.",
      "Pak Hendra belum mengikuti uji kompetensi manajerial tahun ini.",
      "Pak Hendra tidak lulus uji kompetensi manajerial.",
      "Sebagian ASN yang tidak mengikuti pelatihan tetap dipromosikan.",
      "Pak Hendra sudah menduduki jabatan pimpinan tinggi pratama."
    ],
    answer: 2,
    explanation:
      "Misalkan P = lulus uji kompetensi manajerial, Q = memenuhi syarat promosi administrator, R = wajib ikut pelatihan kepemimpinan tingkat III. Dari (1) P → Q dan (2) Q → R diperoleh silogisme hipotetis P → R. Dengan premis (3) ~R, terapkan Modus Tollens: (P → R, ~R) ⊢ ~P. Jadi kesimpulan sah adalah 'Pak Hendra tidak lulus uji kompetensi manajerial' (Opsi C)."
  },
  {
    id: "TIU-251",
    subtest: "TIU",
    topic: "Silogisme",
    paket: 8,
    source: "FR SKD CPNS 2024",
    question:
      "Ingkaran (negasi) yang paling tepat secara logika dari pernyataan \"Semua pelamar yang lolos verifikasi administrasi berhak mencetak kartu ujian SKD\" adalah ....",
    options: [
      "Semua pelamar yang lolos verifikasi administrasi tidak berhak mencetak kartu ujian SKD.",
      "Tidak ada pelamar yang lolos verifikasi administrasi yang berhak mencetak kartu ujian SKD.",
      "Semua pelamar yang tidak lolos verifikasi administrasi tidak berhak mencetak kartu ujian SKD.",
      "Ada pelamar yang lolos verifikasi administrasi namun tidak berhak mencetak kartu ujian SKD.",
      "Sebagian pelamar yang tidak lolos verifikasi administrasi berhak mencetak kartu ujian SKD."
    ],
    answer: 3,
    explanation:
      "Pernyataan berbentuk kuantor universal ∀x (A(x) → B(x)). Ingkarannya menurut kaidah logika predikat adalah ∃x (A(x) ∧ ~B(x)), yakni 'Ada/Sebagian x yang memenuhi A tetapi tidak memenuhi B'. Maka negasi yang tepat adalah 'Ada pelamar yang lolos verifikasi administrasi namun tidak berhak mencetak kartu ujian SKD' (Opsi D)."
  },
  {
    id: "TIU-252",
    subtest: "TIU",
    topic: "Silogisme",
    paket: 8,
    source: "Grand Tryout Super HOTS",
    question:
      "Perhatikan pernyataan berikut:\n\"Unit pelayanan akan memperoleh predikat WBK apabila indeks kepuasan masyarakat melampaui 85 dan bebas dari temuan penyimpangan anggaran.\"\nPernyataan yang ekuivalen secara logis dengan kalimat tersebut adalah ....",
    options: [
      "Jika unit pelayanan tidak memperoleh predikat WBK, maka indeks kepuasan masyarakat tidak melampaui 85 atau terdapat temuan penyimpangan anggaran.",
      "Jika unit pelayanan tidak memperoleh predikat WBK, maka indeks kepuasan masyarakat tidak melampaui 85 dan terdapat temuan penyimpangan anggaran.",
      "Jika indeks kepuasan masyarakat tidak melampaui 85, maka unit pelayanan pasti memiliki temuan penyimpangan anggaran.",
      "Unit pelayanan memperoleh predikat WBK meskipun hanya bebas dari temuan penyimpangan anggaran.",
      "Jika unit pelayanan memperoleh predikat WBK, maka indeks kepuasan masyarakat pasti di bawah 85."
    ],
    answer: 0,
    explanation:
      "Struktur kalimat adalah (P ∧ Q) → R, dengan P = IKM > 85, Q = bebas temuan penyimpangan, R = memperoleh predikat WBK. Kontraposisinya yang selalu ekuivalen adalah ~R → ~(P ∧ Q). Berdasarkan hukum De Morgan, ~(P ∧ Q) ≡ (~P ∨ ~Q). Jadi pernyataan ekuivalennya adalah: 'Jika tidak memperoleh predikat WBK (~R), maka IKM tidak melampaui 85 (~P) ATAU terdapat temuan penyimpangan anggaran (~Q)' (Opsi A)."
  },
  {
    id: "TIU-253",
    subtest: "TIU",
    topic: "Silogisme",
    paket: 8,
    source: "FR SKD CPNS 2025",
    question:
      "Diketahui premis-premis berikut:\n(1) Semua pegawai di Bidang Perencanaan menguasai analisis data spasial.\n(2) Sebagian pegawai yang menguasai analisis data spasial ditugaskan menyusun peta potensi wilayah.\n(3) Tidak ada staf magang yang ditugaskan menyusun peta potensi wilayah.\nKesimpulan yang PASTI benar berdasarkan premis-premis di atas adalah ....",
    options: [
      "Semua pegawai di Bidang Perencanaan ditugaskan menyusun peta potensi wilayah.",
      "Tidak ada pegawai di Bidang Perencanaan yang merupakan staf magang.",
      "Sebagian staf magang menguasai analisis data spasial.",
      "Semua staf magang tidak menguasai analisis data spasial.",
      "Sebagian pegawai yang menguasai analisis data spasial bukan staf magang."
    ],
    answer: 4,
    explanation:
      "Dari premis (2), terdapat sebagian orang yang menguasai analisis data spasial (sebut kelompok X) yang ditugaskan menyusun peta potensi wilayah. Dari premis (3), tidak ada staf magang yang menyusun peta potensi wilayah, sehingga kelompok X tersebut pasti bukan staf magang. Oleh karena itu, kesimpulan yang pasti sah adalah 'Sebagian pegawai yang menguasai analisis data spasial bukan staf magang' (Opsi E). Opsi A–D melampaui informasi premis."
  },

  // =========================================================================
  // PENALARAN ANALITIS (4 Soal: TIU-254 .. TIU-257)
  // =========================================================================
  {
    id: "TIU-254",
    subtest: "TIU",
    topic: "Penalaran Analitis",
    paket: 8,
    source: "FR SKD CPNS 2025",
    question:
      "Sebuah gedung kementerian berlantai 1 sampai 6 ditempati oleh enam unit berbeda: Arsip, Data, Hukum, Kepegawaian, Keuangan, dan Perencanaan (satu unit per lantai).\nKetentuan penempatan:\n• Data berada tepat satu lantai di atas Hukum.\n• Keuangan berada di lantai 6 atau lantai 1, tetapi tidak bersebelahan dengan Perencanaan.\n• Arsip berada tepat dua lantai di bawah Kepegawaian.\n• Perencanaan berada di lantai 5.\n• Hukum berada di lantai 2.\nUnit manakah yang menempati lantai 4?",
    options: ["Data", "Hukum", "Kepegawaian", "Arsip", "Keuangan"],
    answer: 3,
    explanation:
      "Tetapkan posisi pasti: Lantai 5 = Perencanaan, Lantai 2 = Hukum. Karena Data tepat satu lantai di atas Hukum, maka Lantai 3 = Data. Keuangan berada di lantai 6 atau 1 dan tidak bersebelahan dengan Perencanaan (lantai 5), sehingga Keuangan wajib di Lantai 1. Lantai yang tersisa adalah lantai 4 dan lantai 6 untuk Arsip dan Kepegawaian. Karena Arsip berada tepat dua lantai di bawah Kepegawaian (6 − 4 = 2), maka Lantai 4 = Arsip dan Lantai 6 = Kepegawaian (Opsi D)."
  },
  {
    id: "TIU-255",
    subtest: "TIU",
    topic: "Penalaran Analitis",
    paket: 8,
    source: "FR SKD CPNS 2024",
    question:
      "Enam jadwal piket layanan terpadu dibagi ke dalam 3 hari (Senin, Selasa, Rabu) yang masing-masing terdiri atas Sesi Pagi dan Sesi Siang. Enam petugas (Fajar, Gita, Hadi, Intan, Joko, Kartika) masing-masing bertugas tepat satu sesi.\n• Intan bertugas pada hari Rabu Sesi Siang.\n• Kartika bertugas pada Sesi Siang, tetapi bukan pada hari Senin.\n• Fajar (Sesi Pagi) dan Gita (Sesi Siang) bertugas pada hari yang sama.\n• Hadi bertugas tepat satu hari setelah Joko, dan keduanya bertugas pada Sesi Pagi.\nSiapakah yang bertugas pada hari Selasa Sesi Pagi?",
    options: ["Fajar", "Gita", "Hadi", "Joko", "Kartika"],
    answer: 3,
    explanation:
      "Slot Sesi Siang ada tiga (Senin, Selasa, Rabu). Rabu Siang = Intan. Karena Kartika bertugas pada Sesi Siang dan bukan hari Senin, maka Selasa Siang = Kartika. Sisa Sesi Siang tinggal Senin Siang, yang pasti diisi Gita bersama Fajar pada Senin Pagi (hari yang sama). Sisa slot Sesi Pagi tinggal Selasa Pagi dan Rabu Pagi untuk Joko dan Hadi. Karena Hadi bertugas tepat satu hari setelah Joko, maka Selasa Pagi = Joko dan Rabu Pagi = Hadi (Opsi D)."
  },
  {
    id: "TIU-256",
    subtest: "TIU",
    topic: "Penalaran Analitis",
    paket: 8,
    source: "Grand Tryout Super HOTS",
    question:
      "Lima pos pelayanan publik (Pos 1, Pos 2, Pos 3, Pos 4, Pos 5) berjajar lurus dari barat ke timur dan masing-masing dijaga oleh satu koordinator: Adi, Bela, Ciko, Dini, dan Eka.\nKetentuan penempatan:\n• Adi tidak boleh berada di Pos 1 maupun Pos 5.\n• Bela harus berada tepat di sebelah timur Ciko (nomor pos Bela = nomor pos Ciko + 1).\n• Dini harus berada di Pos 5.\n• Eka tidak boleh bersebelahan dengan Bela.\n• Adi berada tepat di sebelah barat Dini.\nSiapakah koordinator yang menjaga Pos 2?",
    options: ["Adi", "Bela", "Dini", "Ciko", "Eka"],
    answer: 3,
    explanation:
      "Kunci posisi pasti: Pos 5 = Dini. Adi tepat di sebelah barat Dini → Pos 4 = Adi (memenuhi syarat Adi bukan Pos 1 atau 5). Sisa pos adalah Pos 1, Pos 2, dan Pos 3 untuk Ciko, Bela, dan Eka. Karena Bela tepat di sebelah timur Ciko, pasangan (Ciko, Bela) hanya mungkin di (Pos 1, Pos 2) atau (Pos 2, Pos 3). Jika (Pos 1, Pos 2), maka Eka di Pos 3 bersebelahan dengan Bela (melanggar syarat). Jadi pasangan (Ciko, Bela) WAJIB di (Pos 2, Pos 3) dan Eka di Pos 1. Urutan Pos 1–5 adalah Eka, Ciko, Bela, Adi, Dini. Koordinator Pos 2 adalah Ciko (Opsi D)."
  },
  {
    id: "TIU-257",
    subtest: "TIU",
    topic: "Penalaran Analitis",
    paket: 8,
    source: "FR SKD CPNS 2025",
    question:
      "Sebuah kementerian memilih tepat 3 dari 5 usulan proyek digitalisasi (P, Q, R, S, T) dengan ketentuan:\n• Jika P dipilih, maka S harus dipilih.\n• Jika T dipilih, maka S harus dipilih.\n• Q dan R tidak boleh dipilih bersama-sama.\nProyek manakah yang PASTI terpilih dalam setiap kombinasi yang memenuhi seluruh aturan tersebut?",
    options: ["P", "Q", "R", "S", "T"],
    answer: 3,
    explanation:
      "Uji andaikata S tidak dipilih: kita harus memilih 3 proyek dari {P, Q, R, T}. Namun dari syarat 1 dan 2, jika S tidak dipilih maka baik P maupun T tidak boleh dipilih (kontraposisi), sehingga tersisa hanya {Q, R} yang jumlahnya cuma 2 (tidak cukup 3 proyek, apalagi Q dan R dilarang bersama!). Jadi S WAJIB selalu terpilih. Adapun kombinasi sahnya ada 5 ({P,Q,S}, {P,R,S}, {P,T,S}, {Q,T,S}, {R,T,S}), sehingga hanya proyek S yang pasti hadir di setiap kombinasi sah (Opsi D)."
  },

  // =========================================================================
  // BERHITUNG CEPAT (3 Soal: TIU-258 .. TIU-260)
  // =========================================================================
  {
    id: "TIU-258",
    subtest: "TIU",
    topic: "Berhitung Cepat",
    paket: 8,
    source: "FR SKD CPNS 2025",
    question: "Nilai dari (998² − 2²) ÷ (500 × 249) adalah ...",
    table: null,
    options: ["4", "6", "8", "10", "12"],
    answer: 2,
    explanation:
      "Gunakan identitas selisih dua kuadrat a² − b² = (a + b)(a − b): 998² − 2² = (998 + 2)(998 − 2) = 1.000 × 996. Maka (1.000 × 996) ÷ (500 × 249) = (1.000 ÷ 500) × (996 ÷ 249) = 2 × 4 = 8 (Opsi C)."
  },
  {
    id: "TIU-259",
    subtest: "TIU",
    topic: "Berhitung Cepat",
    paket: 8,
    source: "FR SKD CPNS 2024",
    question: "Hasil dari 87,5% × 320 − 16 2/3% × 540 + 33 1/3% × 270 adalah ...",
    table: null,
    options: ["250", "260", "270", "280", "290"],
    answer: 3,
    explanation:
      "Konversi persen istimewa ke pecahan: 87,5% = 7/8, 16 2/3% = 1/6, dan 33 1/3% = 1/3. Hitung tiap suku: (7/8 × 320) = 280; (1/6 × 540) = 90; (1/3 × 270) = 90. Maka 280 − 90 + 90 = 280 (Opsi D)."
  },
  {
    id: "TIU-260",
    subtest: "TIU",
    topic: "Berhitung Cepat",
    paket: 8,
    source: "Grand Tryout Super HOTS",
    question: "Hasil dari (1/(1×2)) + (1/(2×3)) + (1/(3×4)) + ... + (1/(19×20)) adalah ...",
    table: null,
    options: ["17/20", "9/10", "18/21", "20/21", "19/20"],
    answer: 4,
    explanation:
      "Gunakan sifat deret teleskopik: 1/[n(n+1)] = 1/n − 1/(n+1). Maka jumlahnya menjadi (1 − 1/2) + (1/2 − 1/3) + (1/3 − 1/4) + ... + (1/19 − 1/20). Semua suku tengah saling meniadakan sehingga tersisa 1 − 1/20 = 19/20 (Opsi E)."
  },

  // =========================================================================
  // DERET BILANGAN (4 Soal: TIU-261 .. TIU-264)
  // =========================================================================
  {
    id: "TIU-261",
    subtest: "TIU",
    topic: "Deret Bilangan",
    paket: 8,
    source: "FR SKD CPNS 2025",
    question: "Tentukan suku berikutnya dari deret bilangan berikut:\n4, 6, 9, 14, 21, 32, 45, ...",
    table: null,
    options: ["58", "60", "62", "64", "66"],
    answer: 2,
    explanation:
      "Hitung selisih antar-suku berurutan: 6−4 = +2, 9−6 = +3, 14−9 = +5, 21−14 = +7, 32−21 = +11, 45−32 = +13. Pola selisihnya adalah barisan bilangan prima berurutan (2, 3, 5, 7, 11, 13, 17). Maka suku berikutnya adalah 45 + 17 = 62 (Opsi C)."
  },
  {
    id: "TIU-262",
    subtest: "TIU",
    topic: "Deret Bilangan",
    paket: 8,
    source: "FR SKD CPNS 2024",
    question: "Dua bilangan yang tepat untuk melengkapi deret berikut adalah ...\n5, 100, 11, 91, 19, 82, 29, 73, ..., ...",
    table: null,
    options: ["41, 64", "39, 64", "41, 65", "43, 64", "40, 63"],
    answer: 0,
    explanation:
      "Deret terdiri atas 2 larik berselang:\n• Larik ganjil (suku 1, 3, 5, 7, 9): 5, 11, 19, 29, ... dengan selisih +6, +8, +10, +12 → suku ke-9 = 29 + 12 = 41.\n• Larik genap (suku 2, 4, 6, 8, 10): 100, 91, 82, 73, ... dengan selisih tetap −9 → suku ke-10 = 73 − 9 = 64.\nJadi dua bilangan berikutnya adalah 41, 64 (Opsi A)."
  },
  {
    id: "TIU-263",
    subtest: "TIU",
    topic: "Deret Bilangan",
    paket: 8,
    source: "Grand Tryout Super HOTS",
    question: "Angka yang tepat untuk melanjutkan deret berikut adalah ...\n2, 5, 10, 21, 42, 85, ...",
    table: null,
    options: ["168", "170", "171", "172", "174"],
    answer: 1,
    explanation:
      "Pola operasi berselang secara teratur: (×2 + 1), (×2), (×2 + 1), (×2), (×2 + 1), (×2).\nCek: 2×2+1 = 5; 5×2 = 10; 10×2+1 = 21; 21×2 = 42; 42×2+1 = 85. Maka langkah berikutnya adalah 85 × 2 = 170 (Opsi B)."
  },
  {
    id: "TIU-264",
    subtest: "TIU",
    topic: "Deret Bilangan",
    paket: 8,
    source: "FR SKD CPNS 2025",
    question: "Tentukan bilangan berikutnya pada deret bertingkat berikut:\n1, 3, 9, 21, 41, 71, ...",
    table: null,
    options: ["109", "111", "113", "115", "117"],
    answer: 2,
    explanation:
      "Hitung selisih tingkat 1: +2, +6, +12, +20, +30. Hitung selisih tingkat 2: +4, +6, +8, +10 (selisih tingkat 3 tetap +2). Maka selisih tingkat 2 berikutnya adalah +12 → selisih tingkat 1 berikutnya = 30 + 12 = +42 → suku berikutnya = 71 + 42 = 113 (Opsi C)."
  },

  // =========================================================================
  // PERBANDINGAN KUANTITATIF (4 Soal: TIU-265 .. TIU-268)
  // =========================================================================
  {
    id: "TIU-265",
    subtest: "TIU",
    topic: "Perbandingan Kuantitatif",
    paket: 8,
    source: "FR SKD CPNS 2025",
    question:
      "Diketahui x dan y adalah bilangan real yang memenuhi −1 < x < 0 dan y = x². Berdasarkan tabel berikut, hubungan yang tepat antara kuantitas P dan Q adalah ...",
    table: {
      headers: ["P", "Q"],
      rows: [["x³", "y"]]
    },
    options: [
      "P > Q",
      "P < Q",
      "P = Q",
      "P = 2Q",
      "Hubungan P dan Q tidak dapat ditentukan"
    ],
    answer: 1,
    explanation:
      "Karena −1 < x < 0 (x bernilai negatif), maka pangkat ganjil P = x³ selalu bernilai NEGATIF (misal x = −1/2 → P = −1/8), sedangkan pangkat genap Q = y = x² selalu bernilai POSITIF (Q = +1/4). Bilangan negatif selalu lebih kecil daripada bilangan positif, sehingga pasti P < Q (Opsi B)."
  },
  {
    id: "TIU-266",
    subtest: "TIU",
    topic: "Perbandingan Kuantitatif",
    paket: 8,
    source: "FR SKD CPNS 2024",
    question:
      "Tabel berikut menyajikan data realisasi anggaran (miliar rupiah) dan jumlah layanan terselesaikan di lima balai pelatihan. Balai manakah yang paling efisien (biaya rata-rata per layanan paling rendah)?",
    table: {
      headers: ["Balai", "Anggaran (Rp juta)", "Jumlah Layanan"],
      rows: [
        ["Balai A", "360", "1.200"],
        ["Balai B", "420", "1.500"],
        ["Balai C", "325", "1.300"],
        ["Balai D", "480", "1.600"],
        ["Balai E", "396", "1.440"]
      ]
    },
    options: ["Balai A", "Balai B", "Balai C", "Balai D", "Balai E"],
    answer: 2,
    explanation:
      "Hitung biaya rata-rata per layanan (Anggaran ÷ Jumlah Layanan): Balai A = 360jt/1.200 = Rp300.000; Balai B = 420jt/1.500 = Rp280.000; Balai C = 325jt/1.300 = Rp250.000; Balai D = 480jt/1.600 = Rp300.000; Balai E = 396jt/1.440 = Rp275.000. Biaya terendah (paling efisien) adalah Balai C (Rp250.000/layanan)."
  },
  {
    id: "TIU-267",
    subtest: "TIU",
    topic: "Perbandingan Kuantitatif",
    paket: 8,
    source: "Grand Tryout Super HOTS",
    question:
      "Diketahui m adalah bilangan bulat dengan syarat m² = 25 dan n adalah bilangan bulat positif dengan syarat n < 6. Berdasarkan tabel berikut, hubungan yang benar antara P dan Q adalah ...",
    table: {
      headers: ["P", "Q"],
      rows: [["m + n", "0"]]
    },
    options: [
      "P > Q",
      "P < Q",
      "P = Q",
      "P + Q = 10",
      "Hubungan P dan Q tidak dapat ditentukan"
    ],
    answer: 4,
    explanation:
      "Dari m² = 25 diperoleh dua kemungkinan: m = 5 atau m = −5. Sementara n ∈ {1, 2, 3, 4, 5}. Jika m = 5 dan n = 2, maka P = 7 > Q = 0. Namun jika m = −5 dan n = 2, maka P = −3 < Q = 0 (bahkan jika m = −5 dan n = 5, P = 0 = Q). Karena tanda perbandingan dapat berubah, hubungan P dan Q tidak dapat ditentukan (Opsi E)."
  },
  {
    id: "TIU-268",
    subtest: "TIU",
    topic: "Perbandingan Kuantitatif",
    paket: 8,
    source: "FR SKD CPNS 2025",
    question:
      "Tabel berikut menampilkan konsumsi bahan bakar dan jarak tempuh lima kendaraan dinas operasional. Kendaraan manakah yang paling hemat bahan bakar (jarak tempuh per liter terbesar)?",
    table: {
      headers: ["Kendaraan", "Jarak Tempuh (km)", "Bahan Bakar (liter)"],
      rows: [
        ["Unit 1", "336", "24"],
        ["Unit 2", "405", "27"],
        ["Unit 3", "352", "22"],
        ["Unit 4", "432", "27"],
        ["Unit 5", "459", "27"]
      ]
    },
    options: ["Unit 1", "Unit 2", "Unit 3", "Unit 4", "Unit 5"],
    answer: 4,
    explanation:
      "Hitung efisiensi (km/liter): Unit 1 = 336/24 = 14 km/L; Unit 2 = 405/27 = 15 km/L; Unit 3 = 352/22 = 16 km/L; Unit 4 = 432/27 = 16 km/L; Unit 5 = 459/27 = 17 km/L. Jadi kendaraan paling hemat adalah Unit 5 (17 km/liter)."
  },

  // =========================================================================
  // SOAL CERITA NUMERIK (4 Soal: TIU-269 .. TIU-272)
  // =========================================================================
  {
    id: "TIU-269",
    subtest: "TIU",
    topic: "Soal Cerita Numerik",
    paket: 8,
    source: "FR SKD CPNS 2025",
    question:
      "Lima tahun yang lalu, perbandingan usia Ayah dan usia Bima adalah 7 : 2. Sepuluh tahun yang akan datang, perbandingan usia Ayah dan Bima menjadi 2 : 1. Berapakah jumlah usia Ayah dan Bima saat ini?",
    table: null,
    options: ["50 tahun", "55 tahun", "60 tahun", "65 tahun", "70 tahun"],
    answer: 1,
    explanation:
      "Misalkan 5 tahun lalu usia Ayah = 7k dan usia Bima = 2k. Maka saat ini usia Ayah = 7k + 5 dan Bima = 2k + 5. Sepuluh tahun mendatang (15 tahun dari kondisi awal): (7k + 15) / (2k + 15) = 2 / 1 → 7k + 15 = 4k + 30 → 3k = 15 → k = 5. Jadi usia saat ini: Ayah = 7(5) + 5 = 40 tahun dan Bima = 2(5) + 5 = 15 tahun. Jumlah usia mereka saat ini adalah 40 + 15 = 55 tahun (Opsi B)."
  },
  {
    id: "TIU-270",
    subtest: "TIU",
    topic: "Soal Cerita Numerik",
    paket: 8,
    source: "FR SKD CPNS 2024",
    question:
      "Sebuah koperasi membeli laptop seharga Rp8.000.000,00. Laptop tersebut diberi diskon 15% saat dijual kepada anggota, lalu dikenai PPN 10% dari harga setelah diskon. Berapakah total yang harus dibayar anggota?",
    table: null,
    options: [
      "Rp7.280.000,00",
      "Rp7.480.000,00",
      "Rp7.560.000,00",
      "Rp7.600.000,00",
      "Rp7.680.000,00"
    ],
    answer: 1,
    explanation:
      "Harga setelah diskon 15% = 85% × Rp8.000.000 = Rp6.800.000. Kemudian ditambah PPN 10% dari harga setelah diskon = 110% × Rp6.800.000 = Rp6.800.000 + Rp680.000 = Rp7.480.000,00 (Opsi B)."
  },
  {
    id: "TIU-271",
    subtest: "TIU",
    topic: "Soal Cerita Numerik",
    paket: 8,
    source: "Grand Tryout Super HOTS",
    question:
      "Dalam sebuah kotak terdapat 6 bola hijau dan 4 bola biru. Jika diambil 2 bola secara acak sekaligus tanpa pengembalian, berapakah peluang terambilnya 1 bola hijau dan 1 bola biru?",
    table: null,
    options: ["4/15", "7/15", "8/15", "3/5", "2/3"],
    answer: 2,
    explanation:
      "Total cara mengambil 2 bola dari 10 bola: C(10, 2) = (10 × 9) / 2 = 45. Banyak cara mengambil 1 hijau dari 6 dan 1 biru dari 4: C(6, 1) × C(4, 1) = 6 × 4 = 24. Maka peluangnya = 24 / 45 = 8 / 15 (Opsi C)."
  },
  {
    id: "TIU-272",
    subtest: "TIU",
    topic: "Soal Cerita Numerik",
    paket: 8,
    source: "FR SKD CPNS 2025",
    question:
      "Sebanyak 12 liter larutan disinfektan berkadar 20% dicampurkan dengan 8 liter larutan sejenis berkadar 45%. Berapakah kadar konsentrasi larutan campuran yang dihasilkan?",
    table: null,
    options: ["28%", "30%", "32%", "32,5%", "35%"],
    answer: 1,
    explanation:
      "Gunakan konsep rata-rata berbobot: total zat aktif = (12 × 20%) + (8 × 45%) = 2,4 + 3,6 = 6 liter. Total volume campuran = 12 + 8 = 20 liter. Maka kadar konsentrasi campuran = (6 / 20) × 100% = 30% (Opsi B)."
  },

  // =========================================================================
  // FIGURAL SERIAL (2 Soal: TIU-273 .. TIU-274)
  // =========================================================================
  {
    id: "TIU-273",
    subtest: "TIU",
    topic: "Figural Serial",
    paket: 8,
    source: "FR SKD CPNS 2025",
    question:
      "Perhatikan pergerakan jarum pendek (tebal) dan jarum panjang (tipis) pada deret lingkaran jam berikut. Gambar yang tepat untuk menggantikan tanda tanya (?) adalah ....",
    figural: {
      type: "serial",
      promptCells: [
        { items: [{ shape: "clock", x: 50, y: 50, size: 32, hourDeg: 0, minDeg: 0, fill: "none" }] },
        { items: [{ shape: "clock", x: 50, y: 50, size: 32, hourDeg: 45, minDeg: 270, fill: "none" }] },
        { items: [{ shape: "clock", x: 50, y: 50, size: 32, hourDeg: 90, minDeg: 180, fill: "none" }] },
        { items: [{ shape: "clock", x: 50, y: 50, size: 32, hourDeg: 135, minDeg: 90, fill: "none" }] },
        "?"
      ],
      optionCells: [
        { items: [{ shape: "clock", x: 50, y: 50, size: 32, hourDeg: 180, minDeg: 0, fill: "none" }] },
        { items: [{ shape: "clock", x: 50, y: 50, size: 32, hourDeg: 180, minDeg: 90, fill: "none" }] },
        { items: [{ shape: "clock", x: 50, y: 50, size: 32, hourDeg: 180, minDeg: 180, fill: "none" }] },
        { items: [{ shape: "clock", x: 50, y: 50, size: 32, hourDeg: 225, minDeg: 0, fill: "none" }] },
        { items: [{ shape: "clock", x: 50, y: 50, size: 32, hourDeg: 135, minDeg: 0, fill: "none" }] }
      ]
    },
    options: ["Gambar A", "Gambar B", "Gambar C", "Gambar D", "Gambar E"],
    answer: 0,
    explanation:
      "Kedua jarum berputar dengan arah berlawanan: (1) jarum pendek tebal berputar +45° searah jarum jam tiap langkah (0° → 45° → 90° → 135° → 180°, menunjuk ke bawah), sedangkan (2) jarum panjang tipis berputar −90° berlawanan arah jarum jam tiap langkah (0° → 270° → 180° → 90° → 0°, menunjuk ke atas). Maka gambar ke-5 adalah jarum pendek ke bawah (180°) dan jarum panjang ke atas (0°) (Gambar A)."
  },
  {
    id: "TIU-274",
    subtest: "TIU",
    topic: "Figural Serial",
    paket: 8,
    source: "Grand Tryout Super HOTS",
    question:
      "Amati rotasi juring 270° dan pergerakan titik hitam di sudut-sudut kotak berikut. Gambar lanjutan yang paling sesuai adalah ....",
    figural: {
      type: "serial",
      promptCells: [
        { items: [{ shape: "sector", x: 50, y: 50, size: 22, rot: 0, fill: "hatch" }, { shape: "dot", x: 18, y: 18, size: 5.5, fill: "solid" }] },
        { items: [{ shape: "sector", x: 50, y: 50, size: 22, rot: 90, fill: "solid" }, { shape: "dot", x: 82, y: 18, size: 5.5, fill: "solid" }] },
        { items: [{ shape: "sector", x: 50, y: 50, size: 22, rot: 180, fill: "none" }, { shape: "dot", x: 82, y: 82, size: 5.5, fill: "solid" }] },
        { items: [{ shape: "sector", x: 50, y: 50, size: 22, rot: 270, fill: "hatch" }, { shape: "dot", x: 18, y: 82, size: 5.5, fill: "solid" }] },
        "?"
      ],
      optionCells: [
        { items: [{ shape: "sector", x: 50, y: 50, size: 22, rot: 0, fill: "hatch" }, { shape: "dot", x: 18, y: 18, size: 5.5, fill: "solid" }] },
        { items: [{ shape: "sector", x: 50, y: 50, size: 22, rot: 0, fill: "none" }, { shape: "dot", x: 18, y: 18, size: 5.5, fill: "solid" }] },
        { items: [{ shape: "sector", x: 50, y: 50, size: 22, rot: 90, fill: "solid" }, { shape: "dot", x: 18, y: 18, size: 5.5, fill: "solid" }] },
        { items: [{ shape: "sector", x: 50, y: 50, size: 22, rot: 0, fill: "solid" }, { shape: "dot", x: 82, y: 18, size: 5.5, fill: "solid" }] },
        { items: [{ shape: "sector", x: 50, y: 50, size: 22, rot: 0, fill: "solid" }, { shape: "dot", x: 18, y: 18, size: 5.5, fill: "solid" }] }
      ]
    },
    options: ["Gambar A", "Gambar B", "Gambar C", "Gambar D", "Gambar E"],
    answer: 4,
    explanation:
      "Terdapat tiga pola simultan: (1) juring berputar 90° searah jarum jam tiap langkah (0° → 90° → 180° → 270° → kembali 0°), (2) corak isi bergantian siklus 3 langkah: arsir → hitam → kosong → arsir → hitam, dan (3) titik sudut bergerak searah jarum jam (kiri atas → kanan atas → kanan bawah → kiri bawah → kembali kiri atas). Jadi gambar ke-5 adalah juring rotasi 0° berwarna hitam penuh dengan titik di kiri atas (Gambar E)."
  },

  // =========================================================================
  // FIGURAL ANALOGI (2 Soal: TIU-275 .. TIU-276)
  // =========================================================================
  {
    id: "TIU-275",
    subtest: "TIU",
    topic: "Figural Analogi",
    paket: 8,
    source: "FR SKD CPNS 2025",
    question:
      "Perhatikan perubahan pasangan gambar di sebelah kiri tanda (::), lalu terapkan aturan transformasi yang sama untuk menemukan gambar pengganti tanda tanya (?).",
    figural: {
      type: "analogi",
      promptCells: [
        { items: [{ shape: "Tshape", x: 50, y: 50, size: 24, rot: 0, fill: "none" }, { shape: "dot", x: 50, y: 16, size: 5, fill: "solid" }] },
        { items: [{ shape: "Tshape", x: 50, y: 50, size: 24, rot: 180, fill: "solid" }, { shape: "dot", x: 50, y: 84, size: 5, fill: "none" }] },
        { items: [{ shape: "crescent", x: 50, y: 50, size: 24, rot: 90, fill: "none" }, { shape: "dot", x: 84, y: 50, size: 5, fill: "solid" }] },
        "?"
      ],
      optionCells: [
        { items: [{ shape: "crescent", x: 50, y: 50, size: 24, rot: 270, fill: "solid" }, { shape: "dot", x: 16, y: 50, size: 5, fill: "none" }] },
        { items: [{ shape: "crescent", x: 50, y: 50, size: 24, rot: 270, fill: "solid" }, { shape: "dot", x: 84, y: 50, size: 5, fill: "none" }] },
        { items: [{ shape: "crescent", x: 50, y: 50, size: 24, rot: 270, fill: "none" }, { shape: "dot", x: 16, y: 50, size: 5, fill: "solid" }] },
        { items: [{ shape: "crescent", x: 50, y: 50, size: 24, rot: 180, fill: "solid" }, { shape: "dot", x: 16, y: 50, size: 5, fill: "none" }] },
        { items: [{ shape: "crescent", x: 50, y: 50, size: 24, rot: 90, fill: "solid" }, { shape: "dot", x: 16, y: 50, size: 5, fill: "none" }] }
      ]
    },
    options: ["Gambar A", "Gambar B", "Gambar C", "Gambar D", "Gambar E"],
    answer: 0,
    explanation:
      "Dari gambar 1 ke gambar 2 terjadi rotasi keseluruhan 180° sekaligus pertukaran warna (bangun utama putih → hitam, titik hitam → putih; posisi titik ikut berputar 180° dari atas ke bawah). Diterapkan pada gambar 3 (bulan sabit rotasi 90° putih + titik hitam di kanan): berputar 180° menjadi bulan sabit rotasi 270° berwarna hitam dengan titik putih di sisi kiri (Gambar A)."
  },
  {
    id: "TIU-276",
    subtest: "TIU",
    topic: "Figural Analogi",
    paket: 8,
    source: "Grand Tryout Super HOTS",
    question:
      "Tentukan gambar yang paling tepat menggantikan tanda tanya (?) berdasarkan pola perubahan jumlah sisi dan posisi elemen pada pasangan pertama.",
    figural: {
      type: "analogi",
      promptCells: [
        { items: [{ shape: "triangle", x: 50, y: 50, size: 26, fill: "solid" }, { shape: "square", x: 50, y: 50, size: 11, fill: "none" }] },
        { items: [{ shape: "square", x: 50, y: 50, size: 26, fill: "none" }, { shape: "pentagon", x: 50, y: 50, size: 12, fill: "solid" }] },
        { items: [{ shape: "pentagon", x: 50, y: 50, size: 26, fill: "solid" }, { shape: "hexagon", x: 50, y: 50, size: 12, fill: "none" }] },
        "?"
      ],
      optionCells: [
        { items: [{ shape: "hexagon", x: 50, y: 50, size: 26, fill: "solid" }, { shape: "octagon", x: 50, y: 50, size: 12, fill: "none" }] },
        { items: [{ shape: "hexagon", x: 50, y: 50, size: 26, fill: "none" }, { shape: "octagon", x: 50, y: 50, size: 12, fill: "solid" }] },
        { items: [{ shape: "pentagon", x: 50, y: 50, size: 26, fill: "none" }, { shape: "hexagon", x: 50, y: 50, size: 12, fill: "solid" }] },
        { items: [{ shape: "octagon", x: 50, y: 50, size: 26, fill: "none" }, { shape: "hexagon", x: 50, y: 50, size: 12, fill: "solid" }] },
        { items: [{ shape: "hexagon", x: 50, y: 50, size: 26, fill: "none" }, { shape: "square", x: 50, y: 50, size: 12, fill: "solid" }] }
      ]
    },
    options: ["Gambar A", "Gambar B", "Gambar C", "Gambar D", "Gambar E"],
    answer: 1,
    explanation:
      "Aturan transformasi dari gambar 1 ke gambar 2: (1) bangun dalam (persegi) berpindah menjadi bangun luar dengan warna kosong, dan (2) di bagian dalam muncul bangun baru bersisi lebih banyak yang berwarna hitam penuh (segitiga→persegi→segilima). Pada gambar 3 (luar segilima hitam, dalam segienam putih): segienam berpindah menjadi bangun luar kosong, dan bangun baru di dalam menjadi segidelapan hitam penuh (Gambar B)."
  },

  // =========================================================================
  // FIGURAL KETIDAKSAMAAN (2 Soal: TIU-277 .. TIU-278)
  // =========================================================================
  {
    id: "TIU-277",
    subtest: "TIU",
    topic: "Figural Ketidaksamaan",
    paket: 8,
    source: "FR SKD CPNS 2025",
    question:
      "Empat dari lima gambar huruf Z berikut merupakan hasil rotasi dari bangun yang sama. Tentukan satu gambar yang berbeda (hasil pencerminan).",
    figural: {
      type: "odd",
      promptCells: [],
      optionCells: [
        { items: [{ shape: "Zshape", x: 50, y: 50, size: 28, rot: 0, fill: "solid" }] },
        { items: [{ shape: "Zshape", x: 50, y: 50, size: 28, rot: 90, fill: "solid" }] },
        { items: [{ shape: "Zshape", x: 50, y: 50, size: 28, rot: 45, fill: "solid" }] },
        { items: [{ shape: "Zshape", x: 50, y: 50, size: 28, rot: 135, fill: "solid" }] },
        { items: [{ shape: "Zshape", x: 50, y: 50, size: 28, rot: 0, flipX: true, fill: "solid" }] }
      ]
    },
    options: ["Gambar A", "Gambar B", "Gambar C", "Gambar D", "Gambar E"],
    answer: 4,
    explanation:
      "Gambar A (0°), B (90°), C (45°), dan D (135°) seluruhnya adalah rotasi murni dari bentuk Z yang sama (bagian atas menjulur ke kiri, bagian bawah menjulur ke kanan). Hanya Gambar E yang telah dicerminkan secara horizontal (flipX) sehingga menyerupai bentuk S terbalik dan tidak dapat diperoleh hanya lewat rotasi bidang datar."
  },
  {
    id: "TIU-278",
    subtest: "TIU",
    topic: "Figural Ketidaksamaan",
    paket: 8,
    source: "Grand Tryout Super HOTS",
    question:
      "Perhatikan susunan empat lingkaran hitam di dalam petak 3×3 pada kelima gambar berikut. Gambar manakah yang memiliki pola simetri berbeda dari empat gambar lainnya?",
    figural: {
      type: "odd",
      promptCells: [],
      optionCells: [
        { grid3: [1, 0, 1, 0, 0, 0, 1, 0, 1] },
        { grid3: [0, 1, 0, 1, 0, 1, 0, 1, 0] },
        { grid3: [1, 1, 0, 0, 0, 0, 0, 1, 1] },
        { grid3: [1, 0, 0, 1, 0, 1, 0, 0, 1] },
        { grid3: [1, 1, 0, 1, 0, 0, 0, 0, 1] }
      ]
    },
    options: ["Gambar A", "Gambar B", "Gambar C", "Gambar D", "Gambar E"],
    answer: 4,
    explanation:
      "Pada Gambar A, B, C, dan D, setiap lingkaran hitam memiliki pasangan simetris terhadap pusat petak 3×3 (simetri putar 180°: jika diputar setengah lingkaran, posisi seluruh titik tetap tepat sama). Hanya pada Gambar E simetri pusat 180° rusak karena petak kiri tengah terisi tetapi petak kanan tengah kosong, dan tengah atas terisi tetapi tengah bawah kosong."
  },

  // =========================================================================
  // FIGURAL MATRIKS 3x3 (2 Soal: TIU-279 .. TIU-280)
  // =========================================================================
  {
    id: "TIU-279",
    subtest: "TIU",
    topic: "Figural Matriks 3x3",
    paket: 8,
    source: "FR SKD CPNS 2025",
    question:
      "Cermati pola distribusi bentuk bangun, corak isi, dan posisi titik sudut pada matriks 3×3 berikut. Gambar yang tepat untuk mengisi kotak (?) adalah ....",
    figural: {
      type: "matrix",
      promptCells: [
        { items: [{ shape: "octagon", x: 50, y: 50, size: 22, fill: "none" }, { shape: "dot", x: 18, y: 18, size: 5, fill: "solid" }] },
        { items: [{ shape: "crescent", x: 50, y: 50, size: 22, fill: "hatch" }, { shape: "dot", x: 82, y: 18, size: 5, fill: "solid" }] },
        { items: [{ shape: "Tshape", x: 50, y: 50, size: 22, fill: "solid" }, { shape: "dot", x: 82, y: 82, size: 5, fill: "solid" }] },
        { items: [{ shape: "crescent", x: 50, y: 50, size: 22, fill: "solid" }, { shape: "dot", x: 82, y: 18, size: 5, fill: "solid" }] },
        { items: [{ shape: "Tshape", x: 50, y: 50, size: 22, fill: "none" }, { shape: "dot", x: 82, y: 82, size: 5, fill: "solid" }] },
        { items: [{ shape: "octagon", x: 50, y: 50, size: 22, fill: "hatch" }, { shape: "dot", x: 18, y: 18, size: 5, fill: "solid" }] },
        { items: [{ shape: "Tshape", x: 50, y: 50, size: 22, fill: "hatch" }, { shape: "dot", x: 82, y: 82, size: 5, fill: "solid" }] },
        { items: [{ shape: "octagon", x: 50, y: 50, size: 22, fill: "solid" }, { shape: "dot", x: 18, y: 18, size: 5, fill: "solid" }] },
        "?"
      ],
      optionCells: [
        { items: [{ shape: "crescent", x: 50, y: 50, size: 22, fill: "none" }, { shape: "dot", x: 18, y: 18, size: 5, fill: "solid" }] },
        { items: [{ shape: "crescent", x: 50, y: 50, size: 22, fill: "hatch" }, { shape: "dot", x: 82, y: 18, size: 5, fill: "solid" }] },
        { items: [{ shape: "crescent", x: 50, y: 50, size: 22, fill: "solid" }, { shape: "dot", x: 82, y: 18, size: 5, fill: "solid" }] },
        { items: [{ shape: "crescent", x: 50, y: 50, size: 22, fill: "none" }, { shape: "dot", x: 82, y: 18, size: 5, fill: "solid" }] },
        { items: [{ shape: "octagon", x: 50, y: 50, size: 22, fill: "none" }, { shape: "dot", x: 82, y: 18, size: 5, fill: "solid" }] }
      ]
    },
    options: ["Gambar A", "Gambar B", "Gambar C", "Gambar D", "Gambar E"],
    answer: 3,
    explanation:
      "Matriks mengikuti pola Latin-Square tiga atribut sekaligus pada tiap baris & kolom: (1) bentuk bangun: segidelapan, bulan sabit, bentuk-T → baris 3 kurang bulan sabit; (2) corak isi: kosong, arsir, hitam → baris 3 sudah arsir & hitam, jadi kurang kosong; (3) posisi titik sudut: kiri atas, kanan atas, kanan bawah → baris 3 sudah kanan bawah & kiri atas, jadi kurang kanan atas. Jadi jawaban tepat adalah bulan sabit kosong dengan titik di kanan atas (Gambar D)."
  },
  {
    id: "TIU-280",
    subtest: "TIU",
    topic: "Figural Matriks 3x3",
    paket: 8,
    source: "Grand Tryout Super HOTS",
    question:
      "Temukan hubungan operasi antara Kolom 1 dan Kolom 2 untuk menghasilkan Kolom 3 pada setiap baris matriks 3×3 berikut.",
    figural: {
      type: "matrix",
      promptCells: [
        { grid3: [1, 1, 0, 1, 1, 0, 0, 0, 0] },
        { grid3: [0, 1, 1, 0, 1, 1, 0, 0, 0] },
        { grid3: [0, 1, 0, 0, 1, 0, 0, 0, 0] },
        { grid3: [0, 0, 0, 1, 1, 1, 1, 0, 1] },
        { grid3: [1, 0, 1, 1, 0, 1, 0, 0, 1] },
        { grid3: [0, 0, 0, 1, 0, 1, 0, 0, 1] },
        { grid3: [1, 0, 1, 0, 1, 0, 1, 1, 0] },
        { grid3: [1, 1, 0, 0, 1, 1, 0, 1, 1] },
        "?"
      ],
      optionCells: [
        { grid3: [1, 0, 0, 0, 1, 0, 0, 1, 0] },
        { grid3: [1, 1, 1, 0, 1, 1, 1, 1, 1] },
        { grid3: [0, 1, 1, 0, 0, 1, 1, 0, 1] },
        { grid3: [1, 0, 1, 0, 1, 0, 0, 1, 0] },
        { grid3: [1, 0, 0, 0, 0, 0, 0, 1, 0] }
      ]
    },
    options: ["Gambar A", "Gambar B", "Gambar C", "Gambar D", "Gambar E"],
    answer: 0,
    explanation:
      "Setiap baris mengikuti aturan IRISAN (AND): hanya titik hitam yang hadir di POSISI YANG SAMA pada Kolom 1 dan Kolom 2 yang dipertahankan pada Kolom 3. Pada baris ke-3, posisi yang sama-sama berisi titik hitam di Kolom 1 [0,2,4,6,7] dan Kolom 2 [0,1,4,5,7,8] adalah kiri atas (0), pusat (4), dan tengah bawah (7) — yaitu Gambar A."
  }
]);
