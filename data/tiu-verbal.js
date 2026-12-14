// Bank Soal SKD CPNS - TIU Verbal (Analogi Verbal, Silogisme, Penalaran Analitis)
// Total: 48 soal (16 Analogi Verbal, 16 Silogisme, 16 Penalaran Analitis) | 4 Paket x 12 soal
window.registerCPNSQuestions([
  // =========================================================================
  // ANALOGI VERBAL (TIU-001 .. TIU-016)
  // Paket 1: TIU-001..004 | Paket 2: TIU-005..008 | Paket 3: TIU-009..012 | Paket 4: TIU-013..016
  // =========================================================================
  {
    id: "TIU-001",
    subtest: "TIU",
    topic: "Analogi Verbal",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Dokter menggunakan stetoskop untuk memeriksa detak jantung pasien di klinik.\nKalimat yang memiliki pola hubungan setara dengan kalimat di atas adalah ....",
    options: [
      "Penjahit menyimpan kain batik dan benang sutra di dalam lemari kayu di butik.",
      "Arsitek mempresentasikan maket gedung bertingkat di hadapan klien di ruang rapat.",
      "Mekanik menggunakan kunci pas untuk mengencangkan baut mesin kendaraan di bengkel.",
      "Pustakawan menata ribuan buku referensi berdasarkan kode katalog secara rutin setiap pagi.",
      "Petani menanam benih padi unggul agar memperoleh hasil panen melimpah saat musim hujan."
    ],
    answer: 2,
    explanation: "Pola kalimat asal adalah [Profesi] + menggunakan [alat kerja spesifik] + untuk [tindakan teknis pada objek sasaran] + di [tempat kerja]: Dokter -> stetoskop -> memeriksa detak jantung pasien -> di klinik. Pola yang persis setara adalah opsi C: Mekanik (profesi) -> kunci pas (alat kerja spesifik) -> mengencangkan baut mesin kendaraan (tindakan teknis pada objek) -> di bengkel (tempat kerja). Opsi A, B, D, dan E tidak memuat unsur penggunaan alat kerja spesifik untuk memproses objek di tempat kerja."
  },
  {
    id: "TIU-002",
    subtest: "TIU",
    topic: "Analogi Verbal",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Ketergantungan tinggi terhadap gawai menyebabkan penurunan kualitas tidur pada remaja.\nHubungan sebab-akibat yang setara dengan kalimat tersebut adalah ....",
    options: [
      "Konsumsi gula berlebih memicu peningkatan risiko diabetes melitus pada orang dewasa.",
      "Penurunan harga bahan bakar mendorong kenaikan minat perjalanan wisata pada masyarakat.",
      "Pembangunan jalan tol mempercepat distribusi logistik antarprovinsi secara signifikan.",
      "Latihan fisik yang teratur meningkatkan daya tahan jantung dan paru-paru bagi atlet.",
      "Kerusakan ekosistem terumbu karang terjadi akibat penangkapan ikan dengan bahan peledak."
    ],
    answer: 0,
    explanation: "Kalimat asal berpola aktif sebab-akibat negatif: [Kebiasaan/perilaku berlebih] + menyebabkan/memicu + [dampak negatif pada kondisi kesehatan] + pada [kelompok usia/subjek]. Opsi A memiliki pola dan arah hubungan yang persis sama: Konsumsi gula berlebih (perilaku berlebih) -> memicu peningkatan risiko diabetes melitus (dampak negatif kesehatan) -> pada orang dewasa (kelompok subjek). Opsi B, C, dan D menyajikan dampak positif, sedangkan opsi E polanya terbalik (akibat disebutkan terlebih dahulu, baru sebabnya)."
  },
  {
    id: "TIU-003",
    subtest: "TIU",
    topic: "Analogi Verbal",
    paket: 1,
    source: "FR SKD CPNS 2023",
    question: "BAROMETER : TEKANAN UDARA = ....",
    options: [
      "Kecepatan : Spidometer",
      "Voltmeter : Ampere",
      "Mikroskop : Bakteri",
      "Kalorimeter : Derajat",
      "Higrometer : Kelembapan udara"
    ],
    answer: 4,
    explanation: "Jembatan relasinya adalah [Alat ukur] : [Besaran yang diukur]. Barometer adalah alat untuk mengukur tekanan udara. Pasangan yang tepat dan searah adalah Higrometer : Kelembapan udara (higrometer adalah alat untuk mengukur kelembapan udara). Opsi A terbalik urutannya; opsi B dan D memasangkan alat ukur dengan satuan yang keliru; opsi C adalah alat bantu melihat dan objeknya, bukan besaran ukur."
  },
  {
    id: "TIU-004",
    subtest: "TIU",
    topic: "Analogi Verbal",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "GANDUM : TEPUNG : ROTI = ....",
    options: [
      "Kayu : Hutan : Meja",
      "Kapas : Benang : Kain",
      "Susu : Sapi : Keju",
      "Padi : Beras : Sawah",
      "Kertas : Buku : Perpustakaan"
    ],
    answer: 1,
    explanation: "Jembatan relasi tiga kata tersebut adalah tahapan pengolahan berurutan: [Bahan mentah alami] -> [Bahan setengah jadi] -> [Produk jadi]. Gandum diolah menjadi tepung, lalu tepung diolah menjadi roti. Hubungan yang persis sama adalah Kapas : Benang : Kain (kapas dipintal menjadi benang, lalu benang ditenun menjadi kain). Opsi lainnya mencampurkan tempat (hutan, sawah, perpustakaan) atau membalik urutan sumber bahan (susu : sapi)."
  },
  {
    id: "TIU-005",
    subtest: "TIU",
    topic: "Analogi Verbal",
    paket: 2,
    source: "FR SKD CPNS 2024",
    question: "Pustakawan mengelompokkan buku berdasarkan nomor klasifikasi agar pengunjung mudah menemukannya.\nKalimat yang memiliki pola hubungan yang sama dengan kalimat tersebut adalah ....",
    options: [
      "Pedagang menurunkan harga buah segar menjelang malam karena khawatir buah cepat membusuk.",
      "Satpam mencatat nomor pelat setiap kendaraan yang masuk sebagai bentuk kepatuhan terhadap aturan.",
      "Siswa menghafalkan rumus matematika sepanjang malam supaya memperoleh nilai ujian yang tinggi.",
      "Arsiparis menyusun berkas pegawai berdasarkan tahun pengangkatan agar pimpinan cepat menelusurinya.",
      "Kepala desa membangun jembatan beton di atas sungai sehingga hasil panen warga dapat diangkut truk."
    ],
    answer: 3,
    explanation: "Pola kalimat asal adalah [Petugas/profesi] + [tindakan menata/mengklasifikasikan objek jamak] + berdasarkan [kriteria sistematis] + agar [pihak pengguna] + mudah [menemukan/mengakses objek tersebut]. Opsi D sejajar penuh: Arsiparis -> menyusun berkas pegawai -> berdasarkan tahun pengangkatan -> agar pimpinan cepat menelusurinya. Opsi A, B, C, dan E tidak memuat pola klasifikasi objek berdasarkan kriteria sistematis demi kemudahan temu kembali oleh pihak lain."
  },
  {
    id: "TIU-006",
    subtest: "TIU",
    topic: "Analogi Verbal",
    paket: 2,
    source: "FR SKD CPNS 2024",
    question: "Meskipun anggaran operasional terbatas, dinas kesehatan tetap melaksanakan program imunisasi balita di wilayah terpencil.\nHubungan konsesif yang setara dengan kalimat tersebut adalah ....",
    options: [
      "Karena cuaca buruk melanda perairan, syahbandar menunda keberangkatan kapal penyeberangan antarpulau.",
      "Walaupun akses jalan menuju desa rusak berat, tim relawan tetap menyalurkan bantuan logistik kepada penyintas bencana.",
      "Apabila peserta tidak membawa kartu ujian asli, panitia seleksi berhak membatalkan keikutsertaannya.",
      "Setelah proses verifikasi dokumen rampung, instansi mengumumkan daftar pelamar yang lolos tahap administrasi.",
      "Selain menyediakan layanan tatap muka, kantor pajak juga membuka kanal pelaporan tahunan secara daring."
    ],
    answer: 1,
    explanation: "Kalimat asal menggunakan hubungan konsesif (pertentangan antara kendala dan tindakan yang tetap dijalankan): Meskipun [kendala/hambatan], [pelaku] tetap [menjalankan kewajiban/misi sosial] kepada/di [sasaran]. Opsi B berpola konsesif yang persis setara (Walaupun akses jalan rusak berat, tim relawan tetap menyalurkan bantuan logistik). Opsi A adalah sebab-akibat, C adalah syarat/kondisional, D adalah urutan waktu, dan E adalah penambahan."
  },
  {
    id: "TIU-007",
    subtest: "TIU",
    topic: "Analogi Verbal",
    paket: 2,
    source: "FR SKD CPNS 2023",
    question: "KERING : GERSANG = ....",
    options: [
      "Dingin : Hangat",
      "Banjir : Hujan",
      "Marah : Murka",
      "Raksasa : Besar",
      "Terang : Lampu"
    ],
    answer: 2,
    explanation: "Jembatan relasinya adalah gradasi intensitas adjektiva dari tingkat normal menuju tingkat sangat ekstrem: gersang berarti sangat kering. Pasangan yang searah dan setara adalah Marah : Murka (murka berarti sangat marah). Opsi A adalah antonim, opsi B adalah akibat : sebab, opsi D terbalik arah gradasinya (sangat besar -> besar), dan opsi E adalah sifat : sumber."
  },
  {
    id: "TIU-008",
    subtest: "TIU",
    topic: "Analogi Verbal",
    paket: 2,
    source: "FR SKD CPNS 2021",
    question: "NAKHODA : KAPAL : PELABUHAN = ....",
    options: [
      "Masinis : Kereta api : Stasiun",
      "Pilot : Bandara : Pesawat",
      "Sopir : Terminal : Penumpang",
      "Pramugari : Pesawat : Landasan",
      "Kusir : Kuda : Jalan raya"
    ],
    answer: 0,
    explanation: "Jembatan relasinya adalah [Pengemudi/pengendali moda] : [Kendaraan yang dikendalikan] : [Tempat pemberhentian/pangkalan resmi]. Nakhoda mengendalikan kapal yang bersandar di pelabuhan. Relasi dan urutan yang persis setara adalah Masinis : Kereta api : Stasiun. Opsi B urutannya terbalik pada kata kedua dan ketiga; opsi C tidak mencantumkan kendaraannya; opsi D pramugari bukan pengendali pesawat; opsi E kuda adalah hewan penarik, bukan kendaraannya (delman), dan jalan raya bukan pangkalan."
  },
  {
    id: "TIU-009",
    subtest: "TIU",
    topic: "Analogi Verbal",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "Penjaga mercusuar menyalakan lampu sorot pada malam hari untuk memberi panduan arah bagi kapal yang melintas.\nKalimat yang memiliki pola hubungan setara dengan kalimat di atas adalah ....",
    options: [
      "Petugas kebersihan menyapu halaman kantor setiap pagi sebelum seluruh pegawai tiba di lokasi.",
      "Guru membagikan lembar soal ujian kepada siswa tepat setelah bel masuk berbunyi.",
      "Teknisi mengganti komponen mesin yang aus agar pabrik dapat kembali berproduksi secara optimal.",
      "Pemadam kebakaran menyemprotkan air bertekanan tinggi untuk memadamkan kobaran api di permukiman.",
      "Petugas menara pengawas mengirimkan sinyal radio saat cuaca berkabut untuk memandu pendaratan pesawat yang melintas."
    ],
    answer: 4,
    explanation: "Pola hubungan pada kalimat asal adalah [Petugas keselamatan navigasi] + [mengaktifkan/mengirimkan isyarat/sinyal] + pada [kondisi jarak pandang terbatas] + untuk [memandu keselamatan pergerakan] + [armada transportasi yang melintas]. Opsi E memiliki kesepadanan struktural dan fungsional yang utuh: petugas menara pengawas -> mengirimkan sinyal radio -> saat cuaca berkabut -> untuk memandu pendaratan pesawat yang melintas."
  },
  {
    id: "TIU-010",
    subtest: "TIU",
    topic: "Analogi Verbal",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "Tidak hanya memperbaiki saluran drainase yang tersumbat, pemerintah kota juga membangun kolam retensi untuk mencegah banjir.\nKalimat yang memiliki struktur hubungan makna yang setara adalah ....",
    options: [
      "Pemerintah daerah menertibkan pedagang kaki lima karena trotoar di pusat kota menjadi sempit dan macet.",
      "Alih-alih menambah jumlah loket pelayanan, kantor imigrasi memilih menutup layanan tatap muka sepenuhnya.",
      "Tidak hanya merehabilitasi lahan hutan yang gundul, dinas kehutanan juga menanam vegetasi penahan erosi untuk mencegah tanah longsor.",
      "Warga desa bekerja bakti membersihkan sungai meskipun hujan deras mengguyur wilayah tersebut sejak subuh.",
      "Baik pegawai senior maupun pegawai baru diwajibkan mengikuti pelatihan keamanan siber pada akhir bulan ini."
    ],
    answer: 2,
    explanation: "Kalimat asal menggunakan konjungsi korelatif penambahan dua upaya komplementer ('Tidak hanya ..., ... juga ...'), yakni tindakan korektif terhadap kondisi rusak (memperbaiki saluran drainase tersumbat) dan tindakan preventif baru (membangun kolam retensi) untuk mencegah bencana (banjir). Opsi C persis setara: tidak hanya merehabilitasi lahan hutan gundul (korektif), dinas kehutanan juga menanam vegetasi penahan erosi (preventif baru) untuk mencegah tanah longsor."
  },
  {
    id: "TIU-011",
    subtest: "TIU",
    topic: "Analogi Verbal",
    paket: 3,
    source: "FR SKD CPNS 2023",
    question: "VAKSIN : PENYAKIT = ....",
    options: [
      "Banjir : Tanggul",
      "Perban : Luka",
      "Asap : Api",
      "Pengawet : Pembusukan",
      "Sakit : Istirahat"
    ],
    answer: 3,
    explanation: "Jembatan relasinya adalah [Substansi/zat pencegah (preventif)] : [Kondisi merugikan yang dicegah timbulnya]. Vaksin diberikan untuk mencegah timbulnya penyakit. Pasangan yang paling setara dan searah adalah Pengawet : Pembusukan (pengawet digunakan untuk mencegah terjadinya pembusukan). Opsi A terbalik urutannya; opsi B bersifat perawatan setelah luka terjadi (bukan pencegahan sebelum terjadi); opsi C adalah akibat : penyebab; opsi E terbalik dan berupa pemulihan."
  },
  {
    id: "TIU-012",
    subtest: "TIU",
    topic: "Analogi Verbal",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "KATA : KALIMAT : PARAGRAF = ....",
    options: [
      "Buku : Perpustakaan : Halaman",
      "Sel : Jaringan : Organ",
      "Provinsi : Kabupaten : Kecamatan",
      "Detik : Jam : Menit",
      "Akar : Batang : Daun"
    ],
    answer: 1,
    explanation: "Jembatan relasinya adalah hierarki penyusunan satuan dari kecil ke besar secara bertingkat: kumpulan kata menyusun kalimat, dan kumpulan kalimat menyusun paragraf. Relasi dan arah yang persis sama adalah Sel : Jaringan : Organ (kumpulan sel menyusun jaringan, dan kumpulan jaringan menyusun organ). Opsi C arahnya terbalik (besar ke kecil), opsi A dan D urutannya acak, sedangkan opsi E merupakan bagian-bagian sejajar dari tumbuhan."
  },
  {
    id: "TIU-013",
    subtest: "TIU",
    topic: "Analogi Verbal",
    paket: 4,
    source: "FR SKD CPNS 2024",
    question: "Semakin tinggi transparansi pengelolaan anggaran daerah, semakin kuat tingkat kepercayaan publik terhadap pemerintah.\nKalimat yang memiliki pola hubungan proporsional yang setara adalah ....",
    options: [
      "Semakin cepat respons petugas layanan pengaduan, semakin tinggi tingkat kepuasan masyarakat terhadap instansi.",
      "Semakin tinggi intensitas curah hujan di hulu sungai, semakin kecil peluang warga menjemur hasil panen.",
      "Semakin lama bahan pangan disimpan tanpa pendingin, semakin rendah mutu kesegarannya.",
      "Apabila pengelolaan anggaran daerah berjalan transparan, pemerintah wajib menyusun laporan tahunan secara terbuka.",
      "Semakin mahal harga tiket pesawat terbang, semakin sedikit jumlah penumpang pada rute tersebut."
    ],
    answer: 0,
    explanation: "Kalimat asal menunjukkan hubungan proporsional berbanding lurus (korelasi searah positif): semakin meningkat kualitas tata kelola (transparansi), semakin meningkat respons positif publik (kepercayaan). Opsi A memiliki pola korelasi searah positif yang persis sama: semakin cepat respons petugas, semakin tinggi kepuasan masyarakat. Opsi B, C, dan E berpola berbanding terbalik (satu naik, yang lain turun), sedangkan opsi D adalah hubungan syarat/kondisional."
  },
  {
    id: "TIU-014",
    subtest: "TIU",
    topic: "Analogi Verbal",
    paket: 4,
    source: "FR SKD CPNS 2024",
    question: "Auditor memeriksa laporan keuangan instansi secara independen untuk memastikan tidak terjadi penyimpangan anggaran.\nKalimat yang memiliki hubungan peran dan tujuan yang setara adalah ....",
    options: [
      "Wartawan mewawancarai narasumber di lokasi kejadian agar berita dapat ditayangkan tepat waktu.",
      "Bendahara mencairkan dana operasional kegiatan sesuai jadwal yang telah ditetapkan oleh kepala kantor.",
      "Kurir mengantarkan paket dokumen penting ke alamat tujuan agar segera diterima oleh pemohon.",
      "Inspektor mutu menguji sampel produk obat secara objektif untuk memastikan tidak terdapat kontaminasi bahan berbahaya.",
      "Pelatih menyusun strategi pertandingan secara rahasia supaya tim lawan kesulitan membaca pola permainan."
    ],
    answer: 3,
    explanation: "Pola hubungan kalimat asal adalah [Profesi pengawas/pemeriksa] + [memeriksa/menguji objek evaluasi] + secara [prinsip objektivitas/independensi] + untuk memastikan tidak terdapat [cacat/penyimpangan]. Opsi D sejajar penuh: Inspektor mutu (pemeriksa) -> menguji sampel produk obat (objek evaluasi) -> secara objektif -> untuk memastikan tidak terdapat kontaminasi bahan berbahaya (pencegahan cacat/penyimpangan)."
  },
  {
    id: "TIU-015",
    subtest: "TIU",
    topic: "Analogi Verbal",
    paket: 4,
    source: "FR SKD CPNS 2023",
    question: "IJAZAH : KELULUSAN = ....",
    options: [
      "Kampus : Perkuliahan",
      "Kepemilikan : Sertifikat",
      "Pelanggaran : Tilang",
      "Ujian : Belajar",
      "Kuitansi : Pembayaran"
    ],
    answer: 4,
    explanation: "Jembatan relasinya adalah [Dokumen/bukti tertulis yang sah] : [Status atau transaksi yang dibuktikan]. Ijazah merupakan dokumen resmi sebagai bukti sah atas kelulusan. Pasangan yang persis setara dan searah adalah Kuitansi : Pembayaran (kuitansi merupakan dokumen resmi sebagai bukti sah atas pembayaran). Opsi B dan C terbalik urutannya, opsi A adalah tempat : kegiatan, dan opsi D adalah evaluasi : persiapan."
  },
  {
    id: "TIU-016",
    subtest: "TIU",
    topic: "Analogi Verbal",
    paket: 4,
    source: "FR SKD CPNS 2021",
    question: "HAKIM : PALU : PENGADILAN = ....",
    options: [
      "Guru : Siswa : Sekolah",
      "Dokter : Rumah sakit : Stetoskop",
      "Koki : Pisau : Dapur",
      "Polisi : Penjahat : Kantor polisi",
      "Petani : Panen : Sawah"
    ],
    answer: 2,
    explanation: "Jembatan relasinya adalah [Profesi] : [Alat kerja khas] : [Tempat bertugas]. Hakim menggunakan palu di pengadilan. Pasangan dengan pola dan urutan yang persis sama adalah Koki : Pisau : Dapur (koki menggunakan pisau di dapur). Opsi A dan D mencantumkan objek orang (siswa, penjahat) bukan alat; opsi B urutannya terbalik antara tempat dan alat; opsi E mencantumkan aktivitas/hasil (panen) bukan alat."
  },

  // =========================================================================
  // SILOGISME (TIU-017 .. TIU-032)
  // Paket 1: TIU-017..020 | Paket 2: TIU-021..024 | Paket 3: TIU-025..028 | Paket 4: TIU-029..032
  // =========================================================================
  {
    id: "TIU-017",
    subtest: "TIU",
    topic: "Silogisme",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Premis 1: Jika suatu instansi menerapkan sistem pemerintahan berbasis elektronik secara penuh, maka pelayanan publik menjadi transparan dan waktu penyelesaian berkas menjadi singkat.\nPremis 2: Pada Instansi X, waktu penyelesaian berkas tidak singkat.\nKesimpulan yang sah berdasarkan kedua premis tersebut adalah ....",
    options: [
      "Pelayanan publik pada Instansi X tidak transparan.",
      "Pelayanan publik pada Instansi X tetap transparan.",
      "Instansi X menerapkan sistem pemerintahan berbasis elektronik secara penuh meskipun berkasnya lambat.",
      "Instansi X tidak menerapkan sistem pemerintahan berbasis elektronik secara penuh.",
      "Instansi X belum memiliki pegawai yang memahami sistem pemerintahan berbasis elektronik."
    ],
    answer: 3,
    explanation: "Misalkan P = menerapkan SPBE secara penuh, Q = pelayanan publik transparan, R = waktu penyelesaian berkas singkat. Premis 1: P -> (Q ∧ R). Premis 2: ~R. Karena ~R bernilai benar, maka konjungsi (Q ∧ R) bernilai salah (~(Q ∧ R)). Berdasarkan aturan Modus Tollens, diperoleh ~P: Instansi X tidak menerapkan SPBE secara penuh. Perhatikan bahwa status Q (transparan atau tidak) tidak dapat ditentukan, sehingga opsi A dan B tidak sah."
  },
  {
    id: "TIU-018",
    subtest: "TIU",
    topic: "Silogisme",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Premis 1: Jika curah hujan di wilayah hulu meningkat drastis, maka debit air sungai meluap.\nPremis 2: Jika debit air sungai meluap, maka pintu air bendungan utama dibuka.\nPremis 3: Hari ini pintu air bendungan utama tidak dibuka.\nKesimpulan yang paling tepat adalah ....",
    options: [
      "Hari ini curah hujan di wilayah hulu tidak meningkat drastis.",
      "Hari ini curah hujan di wilayah hulu tetap meningkat drastis.",
      "Hari ini debit air sungai meluap meskipun pintu air tidak dibuka.",
      "Hari ini tidak turun hujan sama sekali di wilayah hulu.",
      "Besok pintu air bendungan utama pasti akan dibuka."
    ],
    answer: 0,
    explanation: "Misalkan P = curah hujan hulu meningkat drastis, Q = debit air sungai meluap, R = pintu air dibuka. Dari Premis 1 (P -> Q) dan Premis 2 (Q -> R), silogisme hipotetis menghasilkan P -> R. Dengan Premis 3 (~R), Modus Tollens menghasilkan ~P: hari ini curah hujan di wilayah hulu tidak meningkat drastis. Opsi D terlalu ekstrem (jebakan), karena 'tidak meningkat drastis' tidak berarti 'tidak turun hujan sama sekali'."
  },
  {
    id: "TIU-019",
    subtest: "TIU",
    topic: "Silogisme",
    paket: 1,
    source: "FR SKD CPNS 2023",
    question: "Premis 1: Semua peserta pelatihan kepemimpinan adalah pegawai negeri sipil golongan III.\nPremis 2: Sebagian pegawai dinas pariwisata adalah peserta pelatihan kepemimpinan.\nKesimpulan yang sah adalah ....",
    options: [
      "Semua pegawai dinas pariwisata adalah pegawai negeri sipil golongan III.",
      "Semua pegawai negeri sipil golongan III adalah peserta pelatihan kepemimpinan.",
      "Sebagian pegawai dinas pariwisata adalah pegawai negeri sipil golongan III.",
      "Sebagian pegawai dinas pariwisata bukan pegawai negeri sipil golongan III.",
      "Tidak ada pegawai dinas pariwisata yang bukan peserta pelatihan kepemimpinan."
    ],
    answer: 2,
    explanation: "Premis 1 menyatakan himpunan peserta pelatihan kepemimpinan (P) merupakan himpunan bagian dari PNS golongan III (G), ditulis ∀x (P(x) -> G(x)). Premis 2 menyatakan ada pegawai dinas pariwisata (D) yang termasuk P, ditulis ∃x (D(x) ∧ P(x)). Maka pasti ada anggota D yang juga anggota G: Sebagian pegawai dinas pariwisata adalah PNS golongan III (opsi C). Opsi D tidak sah karena dalam logika formal 'sebagian' bermakna minimal satu dan tidak otomatis berarti sisanya bukan."
  },
  {
    id: "TIU-020",
    subtest: "TIU",
    topic: "Silogisme",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Negasi (ingkaran) yang benar dari pernyataan \"Jika anggaran desa disetujui hari ini, maka proyek perbaikan jembatan dimulai pekan depan\" adalah ....",
    options: [
      "Jika anggaran desa tidak disetujui hari ini, maka proyek perbaikan jembatan tidak dimulai pekan depan.",
      "Jika proyek perbaikan jembatan tidak dimulai pekan depan, maka anggaran desa tidak disetujui hari ini.",
      "Anggaran desa tidak disetujui hari ini dan proyek perbaikan jembatan dimulai pekan depan.",
      "Anggaran desa tidak disetujui hari ini atau proyek perbaikan jembatan tidak dimulai pekan depan.",
      "Anggaran desa disetujui hari ini, tetapi proyek perbaikan jembatan tidak dimulai pekan depan."
    ],
    answer: 4,
    explanation: "Ingkaran (negasi) dari pernyataan implikasi (P -> Q) secara formal adalah ~(P -> Q) ≡ P ∧ ~Q. Dengan P = anggaran desa disetujui hari ini dan Q = proyek perbaikan jembatan dimulai pekan depan, maka negasinya adalah P ∧ ~Q: 'Anggaran desa disetujui hari ini, tetapi proyek perbaikan jembatan tidak dimulai pekan depan' (kata hubung 'tetapi' setara secara logika dengan konjungsi 'dan'). Opsi B adalah kontraposisi yang ekuivalen dengan pernyataan asal, bukan negasinya."
  },
  {
    id: "TIU-021",
    subtest: "TIU",
    topic: "Silogisme",
    paket: 2,
    source: "FR SKD CPNS 2024",
    question: "Pernyataan yang secara logis ekuivalen (setara) dengan kalimat \"Jika pegawai datang terlambat atau pulang sebelum waktunya, maka ia menerima teguran tertulis\" adalah ....",
    options: [
      "Jika pegawai tidak menerima teguran tertulis, maka ia tidak datang terlambat atau tidak pulang sebelum waktunya.",
      "Jika pegawai tidak menerima teguran tertulis, maka ia tidak datang terlambat dan tidak pulang sebelum waktunya.",
      "Jika pegawai tidak datang terlambat dan tidak pulang sebelum waktunya, maka ia tidak menerima teguran tertulis.",
      "Jika pegawai menerima teguran tertulis, maka ia datang terlambat atau pulang sebelum waktunya.",
      "Pegawai datang terlambat atau pulang sebelum waktunya, dan ia tidak menerima teguran tertulis."
    ],
    answer: 1,
    explanation: "Pernyataan asal berbentuk (P ∨ Q) -> R. Bentuk yang ekuivalen adalah kontraposisinya: ~R -> ~(P ∨ Q). Dengan Hukum De Morgan, ~(P ∨ Q) ≡ (~P ∧ ~Q), sehingga diperoleh ~R -> (~P ∧ ~Q): 'Jika pegawai tidak menerima teguran tertulis, maka ia tidak datang terlambat dan tidak pulang sebelum waktunya' (opsi B). Opsi A keliru karena lupa mengubah 'atau' menjadi 'dan'; opsi C adalah invers, opsi D adalah konvers, dan opsi E adalah negasinya."
  },
  {
    id: "TIU-022",
    subtest: "TIU",
    topic: "Silogisme",
    paket: 2,
    source: "FR SKD CPNS 2024",
    question: "Premis 1: Semua analis kebijakan adalah lulusan perguruan tinggi.\nPremis 2: Semua lulusan perguruan tinggi mampu menyusun karya ilmiah.\nPremis 3: Sebagian staf sekretariat tidak mampu menyusun karya ilmiah.\nKesimpulan yang pasti benar adalah ....",
    options: [
      "Semua staf sekretariat bukan analis kebijakan.",
      "Sebagian analis kebijakan adalah staf sekretariat.",
      "Sebagian staf sekretariat adalah lulusan perguruan tinggi.",
      "Semua orang yang mampu menyusun karya ilmiah adalah analis kebijakan.",
      "Sebagian staf sekretariat bukan analis kebijakan."
    ],
    answer: 4,
    explanation: "Dari Premis 1 (∀x: K(x) -> L(x)) dan Premis 2 (∀x: L(x) -> I(x)), diperoleh semua analis kebijakan mampu menyusun karya ilmiah (∀x: K(x) -> I(x)), dengan kontraposisi siapa pun yang tidak mampu menyusun karya ilmiah bukanlah analis kebijakan (~I(x) -> ~K(x)). Karena Premis 3 menyatakan sebagian staf sekretariat tidak mampu menyusun karya ilmiah (∃x: S(x) ∧ ~I(x)), maka pasti sebagian staf sekretariat bukan analis kebijakan (opsi E)."
  },
  {
    id: "TIU-023",
    subtest: "TIU",
    topic: "Silogisme",
    paket: 2,
    source: "FR SKD CPNS 2023",
    question: "Premis 1: Semua auditor inspektorat wajib menandatangani pakta integritas.\nPremis 2: Tidak ada pegawai yang menandatangani pakta integritas yang diperbolehkan menerima gratifikasi.\nKesimpulan yang sah berdasarkan kedua premis tersebut adalah ....",
    options: [
      "Tidak ada auditor inspektorat yang diperbolehkan menerima gratifikasi.",
      "Semua pegawai yang tidak diperbolehkan menerima gratifikasi adalah auditor inspektorat.",
      "Sebagian auditor inspektorat diperbolehkan menerima gratifikasi dengan izin atasan.",
      "Tidak ada pegawai di luar auditor inspektorat yang wajib menandatangani pakta integritas.",
      "Semua pegawai yang wajib menandatangani pakta integritas adalah auditor inspektorat."
    ],
    answer: 0,
    explanation: "Premis 1: ∀x (Auditor(x) -> Pakta(x)). Premis 2: ∀x (Pakta(x) -> ~Gratifikasi(x)). Dengan rantai implikasi (silogisme kategoris Barbara/Celarent), diperoleh ∀x (Auditor(x) -> ~Gratifikasi(x)), yakni 'Tidak ada auditor inspektorat yang diperbolehkan menerima gratifikasi' (opsi A). Opsi B dan E merupakan kesalahan konversi, opsi D merupakan kesalahan invers, dan opsi C bertentangan dengan premis."
  },
  {
    id: "TIU-024",
    subtest: "TIU",
    topic: "Silogisme",
    paket: 2,
    source: "FR SKD CPNS 2024",
    question: "Premis 1: Pada akhir pekan, Dinda mengikuti kursus bahasa asing atau mengikuti pelatihan analisis data.\nPremis 2: Jika Dinda mengikuti pelatihan analisis data, maka ia membawa laptop kantor ke rumah.\nPremis 3: Pada akhir pekan ini, Dinda tidak membawa laptop kantor ke rumah.\nKesimpulan yang sah adalah ....",
    options: [
      "Dinda mengikuti kursus bahasa asing dan pelatihan analisis data secara bersamaan.",
      "Dinda tidak mengikuti kursus bahasa asing maupun pelatihan analisis data.",
      "Dinda mengikuti kursus bahasa asing pada akhir pekan ini.",
      "Dinda meminjam laptop milik rekannya untuk mengikuti pelatihan analisis data.",
      "Jika Dinda mengikuti kursus bahasa asing, maka ia membawa laptop kantor ke rumah."
    ],
    answer: 2,
    explanation: "Misalkan B = mengikuti kursus bahasa asing, D = mengikuti pelatihan analisis data, L = membawa laptop kantor ke rumah. Premis 1: B ∨ D; Premis 2: D -> L; Premis 3: ~L. Dari Premis 2 dan 3 melalui Modus Tollens diperoleh ~D (Dinda tidak mengikuti pelatihan analisis data). Selanjutnya, dari Premis 1 (B ∨ D) dan ~D melalui Silogisme Disjungtif diperoleh B: Dinda mengikuti kursus bahasa asing pada akhir pekan ini (opsi C)."
  },
  {
    id: "TIU-025",
    subtest: "TIU",
    topic: "Silogisme",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "Premis 1: Jika rancangan peraturan disahkan bulan ini, maka tim sosialisasi dibentuk segera.\nPremis 2: Jika tim sosialisasi dibentuk segera, maka buku panduan dicetak dan laman informasi diluncurkan.\nPremis 3: Laman informasi tidak diluncurkan.\nKesimpulan yang pasti benar adalah ....",
    options: [
      "Buku panduan pasti tidak dicetak.",
      "Buku panduan tetap dicetak meskipun laman informasi tidak diluncurkan.",
      "Tim sosialisasi tetap dibentuk segera tanpa meluncurkan laman informasi.",
      "Rancangan peraturan tidak disahkan bulan ini.",
      "Rancangan peraturan disahkan bulan ini, tetapi pelaksanaannya ditunda."
    ],
    answer: 3,
    explanation: "Misalkan P = rancangan peraturan disahkan bulan ini, Q = tim sosialisasi dibentuk segera, R = buku panduan dicetak, S = laman informasi diluncurkan. Premis 1: P -> Q; Premis 2: Q -> (R ∧ S); Premis 3: ~S. Karena ~S benar, maka (R ∧ S) salah. Dengan Modus Tollens pada Premis 2 diperoleh ~Q, lalu dengan Modus Tollens pada Premis 1 diperoleh ~P: rancangan peraturan tidak disahkan bulan ini (opsi D). Status R (buku panduan dicetak atau tidak) tidak dapat dipastikan, sehingga opsi A dan B tidak sah."
  },
  {
    id: "TIU-026",
    subtest: "TIU",
    topic: "Silogisme",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "Ingkaran (negasi) dari pernyataan \"Semua peserta ujian CPNS yang datang tepat waktu memperoleh izin masuk ruang ujian\" adalah ....",
    options: [
      "Semua peserta ujian CPNS yang datang tepat waktu tidak memperoleh izin masuk ruang ujian.",
      "Sebagian peserta ujian CPNS yang datang tepat waktu tidak memperoleh izin masuk ruang ujian.",
      "Sebagian peserta ujian CPNS yang datang terlambat memperoleh izin masuk ruang ujian.",
      "Tidak ada peserta ujian CPNS yang datang tepat waktu yang memperoleh izin masuk ruang ujian.",
      "Semua peserta ujian CPNS yang tidak memperoleh izin masuk ruang ujian datang terlambat."
    ],
    answer: 1,
    explanation: "Pernyataan berkuantor universal berbentuk ∀x ((P(x) ∧ T(x)) -> I(x)). Ingkaran dari 'Semua A adalah B' adalah 'Ada/Sebagian A bukan B', yaitu ∃x (P(x) ∧ T(x) ∧ ~I(x)): 'Sebagian peserta ujian CPNS yang datang tepat waktu tidak memperoleh izin masuk ruang ujian' (opsi B). Opsi A dan D merupakan bentuk kontraris (terlalu kuat), sedangkan opsi E adalah kontraposisi yang ekuivalen dengan pernyataan asal."
  },
  {
    id: "TIU-027",
    subtest: "TIU",
    topic: "Silogisme",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "Premis 1: Jika seorang pegawai memperoleh predikat kinerja sangat baik selama dua tahun berturut-turut, maka ia diusulkan menerima penghargaan Satyalancana.\nPremis 2: Pada tahun ini, Bu Ratna diusulkan menerima penghargaan Satyalancana.\nKesimpulan yang tepat berdasarkan kedua premis di atas adalah ....",
    options: [
      "Bu Ratna pasti memperoleh predikat kinerja sangat baik selama dua tahun berturut-turut.",
      "Bu Ratna tidak memperoleh predikat kinerja sangat baik selama dua tahun berturut-turut.",
      "Bu Ratna memperoleh predikat kinerja sangat baik hanya pada satu tahun terakhir.",
      "Semua pegawai yang diusulkan menerima penghargaan Satyalancana berkinerja sangat baik selama dua tahun berturut-turut.",
      "Tidak dapat disimpulkan secara pasti apakah Bu Ratna memperoleh predikat kinerja sangat baik selama dua tahun berturut-turut."
    ],
    answer: 4,
    explanation: "Premis 1 berbentuk implikasi P -> Q dan Premis 2 menyatakan konsekuen Q benar. Dalam logika deduktif, menyimpulkan P dari P -> Q dan Q adalah sesat pikir affirming the consequent (penegasan konsekuen), sebab bisa saja Bu Ratna diusulkan karena kriteria lain di luar P, atau memang karena P. Oleh karena itu, baik P maupun ~P tidak dapat disimpulkan secara pasti (opsi E)."
  },
  {
    id: "TIU-028",
    subtest: "TIU",
    topic: "Silogisme",
    paket: 3,
    source: "FR SKD CPNS 2023",
    question: "Premis 1: Semua gedung arsip negara dilengkapi sistem pemadam api otomatis.\nPremis 2: Sebagian gedung arsip negara dibangun sebelum tahun 1990.\nKesimpulan yang sah adalah ....",
    options: [
      "Sebagian gedung yang dibangun sebelum tahun 1990 dilengkapi sistem pemadam api otomatis.",
      "Sebagian gedung arsip negara yang dibangun setelah tahun 1990 tidak dilengkapi sistem pemadam api otomatis.",
      "Semua gedung yang dibangun sebelum tahun 1990 adalah gedung arsip negara.",
      "Sebagian gedung yang dilengkapi sistem pemadam api otomatis tidak dibangun sebelum tahun 1990.",
      "Semua gedung arsip negara dibangun sebelum tahun 1990."
    ],
    answer: 0,
    explanation: "Premis 1: ∀x (G(x) -> S(x)). Premis 2: ∃x (G(x) ∧ T(x)), dengan G = gedung arsip negara, S = dilengkapi sistem pemadam api otomatis, T = dibangun sebelum 1990. Elemen x yang memenuhi G(x) dan T(x) pasti juga memenuhi S(x), sehingga ∃x (T(x) ∧ S(x)): 'Sebagian gedung yang dibangun sebelum tahun 1990 dilengkapi sistem pemadam api otomatis' (opsi A). Opsi D tidak sah karena 'sebagian' tidak mengimplikasikan adanya komplemen."
  },
  {
    id: "TIU-029",
    subtest: "TIU",
    topic: "Silogisme",
    paket: 4,
    source: "FR SKD CPNS 2024",
    question: "Pernyataan yang secara logis ekuivalen dengan kalimat \"Jika data kependudukan terintegrasi dan jaringan server stabil, maka verifikasi dokumen berlangsung kurang dari lima menit\" adalah ....",
    options: [
      "Jika verifikasi dokumen tidak berlangsung kurang dari lima menit, maka data kependudukan tidak terintegrasi dan jaringan server tidak stabil.",
      "Jika data kependudukan tidak terintegrasi atau jaringan server tidak stabil, maka verifikasi dokumen tidak berlangsung kurang dari lima menit.",
      "Jika verifikasi dokumen tidak berlangsung kurang dari lima menit, maka data kependudukan tidak terintegrasi atau jaringan server tidak stabil.",
      "Jika verifikasi dokumen berlangsung kurang dari lima menit, maka data kependudukan terintegrasi dan jaringan server stabil.",
      "Data kependudukan terintegrasi dan jaringan server stabil, tetapi verifikasi dokumen tidak berlangsung kurang dari lima menit."
    ],
    answer: 2,
    explanation: "Pernyataan asal berbentuk (P ∧ Q) -> R. Bentuk ekuivalennya adalah kontraposisi: ~R -> ~(P ∧ Q). Menurut Hukum De Morgan, ~(P ∧ Q) ≡ (~P ∨ ~Q), sehingga menjadi ~R -> (~P ∨ ~Q): 'Jika verifikasi dokumen tidak berlangsung kurang dari lima menit, maka data kependudukan tidak terintegrasi atau jaringan server tidak stabil' (opsi C). Opsi A salah menerapkan De Morgan (tetap memakai 'dan'); opsi B adalah invers, opsi D adalah konvers, dan opsi E adalah negasi."
  },
  {
    id: "TIU-030",
    subtest: "TIU",
    topic: "Silogisme",
    paket: 4,
    source: "FR SKD CPNS 2024",
    question: "Premis 1: Semua pegawai bidang akuntansi menguasai perangkat lunak pelaporan keuangan.\nPremis 2: Tidak ada pegawai yang menguasai perangkat lunak pelaporan keuangan yang ditugaskan di unit pengamanan.\nPremis 3: Sebagian anggota panitia upacara adalah pegawai bidang akuntansi.\nKesimpulan yang pasti benar adalah ....",
    options: [
      "Tidak ada anggota panitia upacara yang ditugaskan di unit pengamanan.",
      "Sebagian anggota panitia upacara tidak ditugaskan di unit pengamanan.",
      "Semua anggota panitia upacara adalah pegawai bidang akuntansi.",
      "Sebagian pegawai unit pengamanan adalah pegawai bidang akuntansi.",
      "Semua pegawai yang tidak ditugaskan di unit pengamanan menguasai perangkat lunak pelaporan keuangan."
    ],
    answer: 1,
    explanation: "Dari Premis 1 (∀x: K(x) -> A(x)) dan Premis 2 (∀x: A(x) -> ~U(x)), diperoleh tidak ada pegawai bidang akuntansi yang ditugaskan di unit pengamanan (∀x: K(x) -> ~U(x)). Digabungkan dengan Premis 3 (∃x: P(x) ∧ K(x)), terdapat anggota panitia upacara yang termasuk K sehingga pasti memenuhi ~U: 'Sebagian anggota panitia upacara tidak ditugaskan di unit pengamanan' (opsi B). Opsi A terlalu luas karena hanya sebagian anggota panitia yang diketahui berasal dari bidang akuntansi."
  },
  {
    id: "TIU-031",
    subtest: "TIU",
    topic: "Silogisme",
    paket: 4,
    source: "FR SKD CPNS 2024",
    question: "Premis 1: Jika seorang ASN melakukan pelanggaran disiplin berat, maka ia dijatuhi hukuman penurunan pangkat.\nPremis 2: Jika seorang ASN dijatuhi hukuman penurunan pangkat, maka tunjangan kinerjanya dipotong.\nPremis 3: Jika tunjangan kinerja seorang ASN dipotong, maka ia tidak dapat mengikuti seleksi jabatan pimpinan tinggi pada tahun berjalan.\nKesimpulan yang sah berdasarkan ketiga premis tersebut adalah ....",
    options: [
      "Jika seorang ASN tidak melakukan pelanggaran disiplin berat, maka ia pasti dapat mengikuti seleksi jabatan pimpinan tinggi pada tahun berjalan.",
      "Jika seorang ASN tidak dapat mengikuti seleksi jabatan pimpinan tinggi pada tahun berjalan, maka ia melakukan pelanggaran disiplin berat.",
      "Jika tunjangan kinerja seorang ASN tidak dipotong, maka ia dapat mengikuti seleksi jabatan pimpinan tinggi pada tahun berjalan.",
      "Jika seorang ASN dapat mengikuti seleksi jabatan pimpinan tinggi pada tahun berjalan, maka ia tidak melakukan pelanggaran disiplin berat.",
      "Jika seorang ASN tidak dijatuhi hukuman penurunan pangkat, maka tunjangan kinerjanya tidak dipotong."
    ],
    answer: 3,
    explanation: "Misalkan P = melakukan pelanggaran disiplin berat, Q = dijatuhi penurunan pangkat, R = tunjangan kinerja dipotong, S = dapat mengikuti seleksi JPT tahun berjalan. Premis: P -> Q, Q -> R, R -> ~S. Dengan silogisme hipotetis berantai diperoleh P -> ~S. Kontraposisi dari P -> ~S adalah S -> ~P: 'Jika seorang ASN dapat mengikuti seleksi jabatan pimpinan tinggi pada tahun berjalan, maka ia tidak melakukan pelanggaran disiplin berat' (opsi D). Opsi A, C, dan E adalah kesalahan invers, sedangkan opsi B adalah kesalahan konvers."
  },
  {
    id: "TIU-032",
    subtest: "TIU",
    topic: "Silogisme",
    paket: 4,
    source: "FR SKD CPNS 2023",
    question: "Premis 1: Hanya pelamar yang memiliki sertifikat kompetensi aktif yang dapat mengikuti tahap wawancara.\nPremis 2: Semua pelamar yang dinyatakan lulus seleksi akhir telah mengikuti tahap wawancara.\nPremis 3: Fajar tidak memiliki sertifikat kompetensi aktif.\nKesimpulan yang sah adalah ....",
    options: [
      "Fajar tidak dinyatakan lulus seleksi akhir.",
      "Semua pelamar yang memiliki sertifikat kompetensi aktif pasti lulus seleksi akhir.",
      "Fajar tetap dapat mengikuti tahap wawancara dengan syarat melengkapi sertifikat kemudian.",
      "Sebagian pelamar yang lulus seleksi akhir tidak memiliki sertifikat kompetensi aktif.",
      "Semua pelamar yang mengikuti tahap wawancara pasti dinyatakan lulus seleksi akhir."
    ],
    answer: 0,
    explanation: "Pernyataan 'Hanya X yang dapat Y' secara logika berarti ∀x (Y(x) -> X(x)). Jadi Premis 1: Wawancara -> Sertifikat (W -> S), dan Premis 2: Lulus -> Wawancara (L -> W). Dengan silogisme hipotetis diperoleh L -> S (semua yang lulus seleksi akhir memiliki sertifikat kompetensi aktif). Karena Premis 3 menyatakan ~S(Fajar), maka melalui Modus Tollens diperoleh ~L(Fajar): 'Fajar tidak dinyatakan lulus seleksi akhir' (opsi A)."
  },

  // =========================================================================
  // PENALARAN ANALITIS (TIU-033 .. TIU-048)
  // Paket 1: TIU-033..036 | Paket 2: TIU-037..040 | Paket 3: TIU-041..044 | Paket 4: TIU-045..048
  // =========================================================================
  {
    id: "TIU-033",
    subtest: "TIU",
    topic: "Penalaran Analitis",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Enam peserta seleksi CPNS, yaitu Andi, Bima, Citra, Dika, Elsa, dan Fani memperoleh skor SKD yang semuanya berbeda dengan ketentuan berikut:\n(1) Skor Citra lebih tinggi daripada skor Dika, tetapi lebih rendah daripada skor Bima.\n(2) Skor Elsa lebih tinggi daripada skor Bima.\n(3) Skor Andi lebih rendah daripada skor Citra, tetapi lebih tinggi daripada skor Dika.\n(4) Skor Fani lebih rendah daripada skor Dika.\nPeserta yang menempati peringkat ketiga dan keempat secara berturut-turut dari skor tertinggi adalah ....",
    options: [
      "Bima dan Citra",
      "Citra dan Andi",
      "Andi dan Dika",
      "Bima dan Andi",
      "Citra dan Dika"
    ],
    answer: 1,
    explanation: "Susun hubungan ketaksamaan dari skor tertinggi ke terendah:\n- Dari (1): Bima > Citra > Dika.\n- Dari (2): Elsa > Bima, sehingga Elsa > Bima > Citra > Dika.\n- Dari (3): Citra > Andi > Dika, sehingga Andi tepat di antara Citra dan Dika: Elsa > Bima > Citra > Andi > Dika.\n- Dari (4): Dika > Fani.\nUrutan lengkap yang unik dari peringkat 1 hingga 6 adalah: (1) Elsa, (2) Bima, (3) Citra, (4) Andi, (5) Dika, (6) Fani. Jadi peringkat ketiga dan keempat berturut-turut adalah Citra dan Andi (opsi B)."
  },
  {
    id: "TIU-034",
    subtest: "TIU",
    topic: "Penalaran Analitis",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Enam peserta rapat, yaitu Arman, Bella, Ciko, Dira, Ega, dan Farhan duduk mengelilingi meja bundar dengan enam kursi yang berjarak sama dan menghadap ke tengah meja.\n(1) Arman duduk tepat di hadapan Dira.\n(2) Bella duduk tepat di sebelah kanan Arman.\n(3) Ciko duduk tepat di sebelah kanan Dira.\n(4) Ega tidak duduk bersebelahan dengan Arman.\nBerdasarkan ketentuan tersebut, pernyataan manakah yang pasti benar?",
    options: [
      "Farhan duduk bersebelahan dengan Dira.",
      "Ega duduk tepat di hadapan Ciko.",
      "Bella duduk tepat di antara Arman dan Ciko.",
      "Farhan duduk tepat di antara Arman dan Ciko.",
      "Ciko duduk tepat di sebelah kiri Dira."
    ],
    answer: 3,
    explanation: "Beri nomor kursi 1 sampai 6 searah jarum jam (menghadap tengah meja, sehingga sebelah kanan kursi i adalah kursi i-1 dan sebelah kirinya adalah kursi i+1):\n- Tempatkan Arman di kursi 1 -> dari (1), Dira tepat di hadapannya di kursi 4.\n- Dari (2), Bella di sebelah kanan Arman -> kursi 6.\n- Dari (3), Ciko di sebelah kanan Dira -> kursi 3.\n- Kursi tersisa adalah kursi 2 (bersebelahan dengan Arman dan Ciko) serta kursi 5 (bersebelahan dengan Dira dan Bella).\n- Dari (4), Ega tidak bersebelahan dengan Arman -> Ega di kursi 5, sehingga Farhan pasti di kursi 2.\nSusunan melingkar: Arman(1) - Farhan(2) - Ciko(3) - Dira(4) - Ega(5) - Bella(6). Dengan demikian, Farhan duduk tepat di antara Arman dan Ciko (opsi D)."
  },
  {
    id: "TIU-035",
    subtest: "TIU",
    topic: "Penalaran Analitis",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Lima pegawai ASN, yaitu Galih, Hana, Irfan, Joko, dan Kartika mendapat jadwal piket pelayanan masing-masing satu hari berbeda dari hari Senin hingga Jumat.\n(1) Hana bertugas dua hari sebelum Irfan.\n(2) Joko bertugas tepat satu hari setelah Kartika.\n(3) Galih tidak bertugas pada hari Kamis.\nPegawai yang bertugas piket pada hari Selasa adalah ....",
    options: [
      "Galih",
      "Hana",
      "Irfan",
      "Joko",
      "Kartika"
    ],
    answer: 0,
    explanation: "Kodekan hari: Senin(1), Selasa(2), Rabu(3), Kamis(4), Jumat(5).\nPasangan berurutan (Kartika, Joko) dari syarat (2) dapat menempati (1,2), (2,3), (3,4), atau (4,5):\n- Jika (K, J) = (2,3) -> sisa {1,4,5}, tidak ada selisih 2 untuk Hana dan Irfan.\n- Jika (K, J) = (3,4) -> sisa {1,2,5}, tidak ada selisih 2 untuk Hana dan Irfan.\n- Jika (K, J) = (1,2) -> sisa {3,4,5}, maka Hana=3, Irfan=5, dan Galih=4 (Kamis). Ini melanggar syarat (3).\n- Jika (K, J) = (4,5) -> sisa {1,2,3}, maka Hana=1 (Senin), Irfan=3 (Rabu), dan Galih=2 (Selasa). Memenuhi seluruh syarat!\nJadi jadwal uniknya adalah Senin: Hana, Selasa: Galih, Rabu: Irfan, Kamis: Kartika, Jumat: Joko. Pegawai hari Selasa adalah Galih (opsi A)."
  },
  {
    id: "TIU-036",
    subtest: "TIU",
    topic: "Penalaran Analitis",
    paket: 1,
    source: "FR SKD CPNS 2023",
    question: "Sebuah kementerian akan memilih tepat 4 pegawai dari 6 kandidat (A, B, C, D, E, dan F) untuk membentuk tim delegasi dengan syarat berikut:\n(1) Jika A dipilih, maka B harus dipilih.\n(2) B dan C tidak dapat dipilih secara bersamaan.\n(3) Jika D dipilih, maka F tidak dapat dipilih.\n(4) Jika E dipilih, maka D harus dipilih.\nKombinasi tim delegasi yang pasti terbentuk berdasarkan seluruh ketentuan tersebut adalah ....",
    options: [
      "A, B, C, dan D",
      "A, B, E, dan F",
      "B, C, D, dan E",
      "C, D, E, dan F",
      "A, B, D, dan E"
    ],
    answer: 4,
    explanation: "Kita harus memilih 4 dari 6 orang. Perhatikan dua pasangan saling meniadakan:\n- Dari (2), dari {B, C} maksimal terpilih 1 orang.\n- Dari (3), dari {D, F} maksimal terpilih 1 orang.\nArtinya, dari 4 kandidat {B, C, D, F}, paling banyak hanya 2 orang yang dapat masuk tim. Agar total anggota mencapai 4 orang, kedua kandidat sisanya yaitu A dan E PASTI terpilih!\n- Karena A terpilih, syarat (1) mewajibkan B terpilih, lalu syarat (2) menyingkirkan C.\n- Karena E terpilih, syarat (4) mewajibkan D terpilih, lalu syarat (3) menyingkirkan F.\nDengan demikian, satu-satunya tim yang memenuhi semua syarat adalah A, B, D, dan E (opsi E)."
  },
  {
    id: "TIU-037",
    subtest: "TIU",
    topic: "Penalaran Analitis",
    paket: 2,
    source: "FR SKD CPNS 2024",
    question: "Enam pegawai (Rama, Sari, Tono, Umi, Vina, dan Wawan) tiba di ruang rapat secara bergantian pada waktu yang berbeda.\n(1) Rama tiba lebih awal daripada Tono, tetapi lebih lambat daripada Sari.\n(2) Vina tiba tepat setelah Tono.\n(3) Umi tiba lebih awal daripada Sari.\n(4) Wawan tiba lebih awal daripada Tono, tetapi bukan orang pertama yang tiba.\nPegawai yang pasti tiba pada urutan kelima adalah ....",
    options: [
      "Rama",
      "Sari",
      "Vina",
      "Tono",
      "Wawan"
    ],
    answer: 3,
    explanation: "Susun hubungan urutan kedatangan (dari ke-1 paling awal sampai ke-6 paling akhir):\n- Dari (3) dan (1): Umi < Sari < Rama < Tono.\n- Dari (4): Wawan < Tono dan Wawan bukan ke-1, sehingga Umi pasti urutan ke-1, sementara Sari, Rama, dan Wawan menempati urutan ke-2, ke-3, dan ke-4 (dalam salah satu dari 3 kemungkinan urutan).\n- Karena sudah ada 4 orang yang pasti tiba sebelum Tono (Umi, Sari, Rama, Wawan) dan syarat (2) menyatakan Vina tiba tepat setelah Tono, maka Tono PASTI berada pada urutan ke-5 dan Vina pada urutan ke-6.\nJadi pegawai pada urutan kelima pasti Tono (opsi D)."
  },
  {
    id: "TIU-038",
    subtest: "TIU",
    topic: "Penalaran Analitis",
    paket: 2,
    source: "FR SKD CPNS 2024",
    question: "Enam peserta wawancara (A, B, C, D, E, dan F) duduk dalam dua baris yang saling berhadapan, masing-masing terdiri atas tiga kursi (posisi Barat, Tengah, dan Timur) pada Baris Utara dan Baris Selatan.\n(1) A duduk di Baris Utara dan tepat berhadapan dengan D.\n(2) B duduk di kursi ujung Timur Baris Selatan.\n(3) C duduk di baris yang sama dengan B, tetapi tidak bersebelahan dengan B.\n(4) E duduk di sebelah Timur F pada baris yang sama.\nPeserta yang duduk tepat berhadapan dengan B adalah ....",
    options: [
      "A",
      "C",
      "D",
      "F",
      "E"
    ],
    answer: 4,
    explanation: "Tentukan posisi masing-masing baris (Barat - Tengah - Timur):\n- Dari (2), B berada di Selatan-Timur.\n- Dari (3), C di Baris Selatan dan tidak bersebelahan dengan B, sehingga C pasti di Selatan-Barat.\n- Satu-satunya kursi kosong di Baris Selatan adalah Selatan-Tengah. Dari (1), D berhadapan dengan A (di Baris Utara), maka D pasti di Selatan-Tengah dan A di Utara-Tengah.\n- Tersisa dua kursi di Baris Utara (Utara-Barat dan Utara-Timur) untuk E dan F. Dari (4), E di sebelah Timur F, sehingga F di Utara-Barat dan E di Utara-Timur.\nSusunan lengkap: Utara [F, A, E] berhadapan dengan Selatan [C, D, B]. Maka peserta yang tepat berhadapan dengan B adalah E (opsi E)."
  },
  {
    id: "TIU-039",
    subtest: "TIU",
    topic: "Penalaran Analitis",
    paket: 2,
    source: "FR SKD CPNS 2023",
    question: "Lima bidang dinas (Keuangan, Kepegawaian, Perencanaan, Hukum, dan Humas) dijadwalkan melakukan presentasi evaluasi pada hari Senin sampai Jumat (satu bidang per hari).\n(1) Bidang Perencanaan presentasi pada hari Rabu.\n(2) Bidang Keuangan presentasi lebih awal daripada Bidang Hukum.\n(3) Bidang Humas presentasi tepat satu hari setelah Bidang Kepegawaian.\n(4) Bidang Hukum tidak presentasi pada hari Selasa.\nBidang yang dijadwalkan presentasi pada hari Kamis dan Jumat secara berturut-turut adalah ....",
    options: [
      "Kepegawaian dan Humas",
      "Keuangan dan Hukum",
      "Humas dan Hukum",
      "Keuangan dan Kepegawaian",
      "Hukum dan Keuangan"
    ],
    answer: 1,
    explanation: "Karena Rabu(3) diisi Perencanaan, pasangan berurutan (Kepegawaian, Humas) dari syarat (3) hanya dapat menempati (Senin, Selasa) atau (Kamis, Jumat):\n- Jika Kepegawaian=Kamis dan Humas=Jumat, sisa hari Senin dan Selasa harus diisi Keuangan(Senin) dan Hukum(Selasa) sesuai syarat (2). Ini melanggar syarat (4) karena Hukum tidak boleh hari Selasa.\n- Maka Kepegawaian=Senin dan Humas=Selasa, sehingga sisa hari Kamis dan Jumat diisi oleh Keuangan(Kamis) dan Hukum(Jumat) sesuai syarat (2).\nJadwal unik: Senin=Kepegawaian, Selasa=Humas, Rabu=Perencanaan, Kamis=Keuangan, Jumat=Hukum. Jadi hari Kamis dan Jumat adalah Keuangan dan Hukum (opsi B)."
  },
  {
    id: "TIU-040",
    subtest: "TIU",
    topic: "Penalaran Analitis",
    paket: 2,
    source: "FR SKD CPNS 2024",
    question: "Seorang pengawas lapangan harus mengunjungi lima kantor kecamatan (K, L, M, N, dan O) dalam satu hari kerja, masing-masing tepat satu kali, dengan aturan rute berikut:\n(1) Kecamatan K dikunjungi setelah Kecamatan L, tetapi sebelum Kecamatan M.\n(2) Kecamatan N dan Kecamatan O dikunjungi secara berurutan (salah satunya tepat setelah yang lain).\n(3) Kecamatan L tidak dikunjungi pada urutan pertama.\n(4) Kecamatan O dikunjungi setelah Kecamatan N.\nKecamatan yang dikunjungi pada urutan pertama dan ketiga secara berturut-turut adalah ....",
    options: [
      "Kecamatan N dan Kecamatan L",
      "Kecamatan O dan Kecamatan L",
      "Kecamatan N dan Kecamatan K",
      "Kecamatan L dan Kecamatan M",
      "Kecamatan K dan Kecamatan O"
    ],
    answer: 0,
    explanation: "Tentukan kecamatan yang mungkin dikunjungi pada urutan ke-1:\n- Dari (1), L < K < M, sehingga K dan M tidak mungkin ke-1.\n- Dari (3), L bukan ke-1.\n- Dari (4), O > N, sehingga O bukan ke-1.\nSatu-satunya yang dapat menempati urutan ke-1 adalah Kecamatan N! Dari (2) dan (4), karena N=1 dan N-O berurutan dengan O > N, maka O=2. Tiga urutan tersisa (3, 4, 5) harus diisi oleh L, K, M secara berurutan sesuai syarat (1): L=3, K=4, M=5.\nRute unik: N -> O -> L -> K -> M. Jadi urutan pertama dan ketiga berturut-turut adalah Kecamatan N dan Kecamatan L (opsi A)."
  },
  {
    id: "TIU-041",
    subtest: "TIU",
    topic: "Penalaran Analitis",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "Enam desa (Desa A, B, C, D, E, dan F) memiliki jarak tempuh yang berbeda-beda dari ibu kota kabupaten.\n(1) Desa C lebih jauh daripada Desa A, tetapi lebih dekat daripada Desa E.\n(2) Desa B lebih dekat daripada Desa A.\n(3) Desa D lebih jauh daripada Desa F, tetapi lebih dekat daripada Desa C.\n(4) Desa F lebih jauh daripada Desa B.\nDesa yang jaraknya paling dekat dan paling jauh kedua dari ibu kota kabupaten secara berturut-turut adalah ....",
    options: [
      "Desa B dan Desa C",
      "Desa B dan Desa D",
      "Desa F dan Desa C",
      "Desa A dan Desa E",
      "Desa B dan Desa E"
    ],
    answer: 0,
    explanation: "Susun hubungan jarak dari terdekat ke terjauh (< berarti lebih dekat):\n- Dari (2) dan (1): B < A < C < E.\n- Dari (4) dan (3): B < F < D < C, lalu dengan (1) menjadi B < F < D < C < E.\nPerhatikan bahwa Desa B lebih dekat daripada semua desa lainnya (A, F, D, C, E), sehingga Desa B pasti yang paling dekat (urutan ke-1). Sementara itu, empat desa (B, A, F, D) semuanya lebih dekat daripada Desa C, dan hanya Desa E yang lebih jauh daripada Desa C. Maka Desa C pasti menempati urutan ke-5 (paling jauh kedua) dan Desa E urutan ke-6 (paling jauh). Jadi jawabannya adalah Desa B dan Desa C (opsi A)."
  },
  {
    id: "TIU-042",
    subtest: "TIU",
    topic: "Penalaran Analitis",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "Enam peserta seminar (K, L, M, N, O, dan P) duduk berjajar pada enam kursi bernomor 1 sampai 6 dari kiri ke kanan.\n(1) K duduk di kursi nomor 2 atau nomor 5.\n(2) M duduk tepat di sebelah kanan L.\n(3) O duduk tepat di antara K dan P.\n(4) N duduk di kursi nomor 1.\nPeserta yang duduk di kursi nomor 4 dan nomor 6 secara berturut-turut adalah ....",
    options: [
      "O dan M",
      "P dan L",
      "P dan M",
      "L dan K",
      "K dan P"
    ],
    answer: 2,
    explanation: "Dari (4), N = 1, sehingga kursi tersisa adalah {2, 3, 4, 5, 6}.\nDari (3), {K, O, P} membentuk blok 3 kursi berurutan dengan O di tengah (K-O-P atau P-O-K). Dari (2), (L, M) membentuk blok 2 kursi berurutan. Pembagian 5 kursi {2,3,4,5,6} menjadi blok-3 dan blok-2 hanya memiliki dua kemungkinan:\n- Kemungkinan 1: blok-2 di {2,3} dan blok-3 di {4,5,6}. Pada blok-3 {4,5,6}, posisi tengah (kursi 5) harus ditempati O, sehingga K tidak bisa di kursi 5 maupun kursi 2 -> melanggar syarat (1)!\n- Kemungkinan 2: blok-3 di {2,3,4} dan blok-2 di {5,6}. Karena K harus di kursi 2 atau 5 (syarat 1), maka K=2, O=3, P=4, serta L=5, M=6.\nUrutan duduk unik (1-6): N, K, O, P, L, M. Jadi kursi nomor 4 dan nomor 6 berturut-turut ditempati oleh P dan M (opsi C)."
  },
  {
    id: "TIU-043",
    subtest: "TIU",
    topic: "Penalaran Analitis",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "Enam staf layanan (Dina, Eko, Feri, Gita, Hadi, dan Intan) dijadwalkan menjadi petugas meja informasi masing-masing satu hari dari hari Senin hingga Sabtu.\n(1) Dina bertugas tepat satu hari sebelum Eko.\n(2) Feri bertugas pada hari Kamis.\n(3) Gita bertugas dua hari setelah Hadi.\n(4) Intan bertugas setelah Feri.\nPetugas yang dijadwalkan berjaga pada hari Rabu dan Jumat secara berturut-turut adalah ....",
    options: [
      "Gita dan Intan",
      "Eko dan Gita",
      "Hadi dan Intan",
      "Hadi dan Gita",
      "Dina dan Hadi"
    ],
    answer: 3,
    explanation: "Kodekan hari: Senin(1), Selasa(2), Rabu(3), Kamis(4), Jumat(5), Sabtu(6). Dari (2), Feri=4.\nPasangan (Hadi, Gita) dengan Gita = Hadi + 2 yang tidak menabrak Feri(4) hanya ada dua kemungkinan:\n- Kemungkinan 1: Hadi=1 (Senin) dan Gita=3 (Rabu). Sisa hari adalah {2, 5, 6}. Pasangan berurutan (Dina, Eko) terpaksa mengisi (5, 6), sehingga Intan=2 (Selasa). Ini melanggar syarat (4) karena Intan harus setelah Feri(4).\n- Kemungkinan 2: Hadi=3 (Rabu) dan Gita=5 (Jumat). Sisa hari adalah {1, 2, 6}. Pasangan berurutan (Dina, Eko) mengisi (1, 2), dan Intan=6 (Sabtu), memenuhi syarat (4)!\nJadwal unik: Senin=Dina, Selasa=Eko, Rabu=Hadi, Kamis=Feri, Jumat=Gita, Sabtu=Intan. Jadi petugas hari Rabu dan Jumat berturut-turut adalah Hadi dan Gita (opsi D)."
  },
  {
    id: "TIU-044",
    subtest: "TIU",
    topic: "Penalaran Analitis",
    paket: 3,
    source: "FR SKD CPNS 2023",
    question: "Seorang CPNS harus memilih tepat 3 dari 6 modul pelatihan pilihan: Analisis Data (A), Bahasa Inggris (B), Hukum Administrasi (H), Komunikasi Publik (K), Manajemen Proyek (M), dan Tata Naskah (T).\n(1) Jika memilih A, maka ia tidak boleh memilih H.\n(2) Jika memilih B, maka ia harus memilih K.\n(3) Ia harus memilih tepat satu di antara M dan T.\n(4) Jika tidak memilih K, maka ia harus memilih A.\nApabila CPNS tersebut memilih modul Hukum Administrasi (H) dan Manajemen Proyek (M), maka satu modul lain yang pasti dipilihnya adalah ....",
    options: [
      "Bahasa Inggris (B)",
      "Komunikasi Publik (K)",
      "Analisis Data (A)",
      "Tata Naskah (T)",
      "Bahasa Inggris (B) atau Tata Naskah (T)"
    ],
    answer: 1,
    explanation: "Diketahui H dan M sudah dipilih (tinggal memilih 1 modul lagi dari {A, B, K, T}):\n- Dari (3), karena M dipilih, maka T tidak boleh dipilih.\n- Dari (1), karena H dipilih (kontraposisi: H -> ~A), maka A tidak boleh dipilih.\n- Dari (4), kontraposisi dari (~K -> A) adalah (~A -> K). Karena A tidak dipilih, maka K WAJIB dipilih!\n- Cek syarat (2) untuk kombinasi {H, M, K}: B tidak dipilih dan K dipilih (terpenuhi). Jika mencoba memilih B selain H dan M, syarat (2) memaksa K ikut terpilih sehingga menjadi 4 modul (melanggar kuota 3 modul).\nJadi satu modul lain yang pasti dipilih adalah Komunikasi Publik (K) (opsi B)."
  },
  {
    id: "TIU-045",
    subtest: "TIU",
    topic: "Penalaran Analitis",
    paket: 4,
    source: "FR SKD CPNS 2024",
    question: "Enam unit pelayanan (Unit P, Q, R, S, T, dan U) dinilai indeks kepuasan masyarakatnya dengan skor yang semuanya berbeda.\n(1) Skor Unit R lebih tinggi daripada Unit P dan Unit U.\n(2) Skor Unit T lebih tinggi daripada Unit Q, tetapi lebih rendah daripada Unit S.\n(3) Skor Unit Q lebih tinggi daripada Unit R.\n(4) Skor Unit U tidak berada di posisi terbawah.\nUnit pelayanan yang memperoleh skor terendah kedua dan terendah pertama secara berturut-turut adalah ....",
    options: [
      "Unit R dan Unit P",
      "Unit P dan Unit U",
      "Unit Q dan Unit R",
      "Unit R dan Unit U",
      "Unit U dan Unit P"
    ],
    answer: 4,
    explanation: "Susun peringkat dari skor tertinggi (1) ke terendah (6):\n- Dari (2) dan (3): S > T > Q > R.\n- Dari (1): R > P dan R > U, sehingga empat posisi teratas ditempati S(1), T(2), Q(3), R(4), sedangkan dua posisi terbawah (5 dan 6) ditempati P dan U.\n- Dari (4): U tidak berada di posisi terbawah (peringkat 6), maka U berada di peringkat 5 (terendah kedua) dan P di peringkat 6 (terendah pertama).\nUrutan lengkap unik: S > T > Q > R > U > P. Jadi skor terendah kedua dan terendah pertama berturut-turut adalah Unit U dan Unit P (opsi E)."
  },
  {
    id: "TIU-046",
    subtest: "TIU",
    topic: "Penalaran Analitis",
    paket: 4,
    source: "FR SKD CPNS 2024",
    question: "Enam kepala dinas (Arif, Budi, Candra, Dedi, Erwin, dan Fajar) duduk mengelilingi meja bundar dengan enam kursi yang berjarak sama dan menghadap ke tengah meja.\n(1) Arif duduk tepat di hadapan Dedi.\n(2) Budi duduk tepat di sebelah kiri Arif.\n(3) Candra tidak duduk bersebelahan dengan Dedi maupun dengan Budi.\n(4) Erwin duduk tepat di hadapan Candra.\nKepala dinas yang duduk tepat di antara Budi dan Dedi adalah ....",
    options: [
      "Candra",
      "Erwin",
      "Fajar",
      "Arif",
      "Candra atau Fajar"
    ],
    answer: 1,
    explanation: "Beri nomor kursi 1 sampai 6 searah jarum jam (menghadap tengah meja, sehingga sebelah kiri kursi i adalah kursi i+1):\n- Tempatkan Arif di kursi 1 -> dari (1), Dedi di hadapannya di kursi 4.\n- Dari (2), Budi tepat di sebelah kiri Arif -> Budi di kursi 2.\n- Kursi kosong tersisa adalah 3, 5, dan 6. Dari (3), Candra tidak boleh bersebelahan dengan Dedi(4) (menyingkirkan kursi 3 dan 5) maupun Budi(2) (menyingkirkan kursi 3). Maka satu-satunya kursi bagi Candra adalah kursi 6!\n- Dari (4), Erwin tepat di hadapan Candra(6) -> Erwin di kursi 3, dan Fajar mengisi kursi terakhir yaitu kursi 5.\nSusunan melingkar unik: Arif(1) - Budi(2) - Erwin(3) - Dedi(4) - Fajar(5) - Candra(6). Jadi yang duduk tepat di antara Budi dan Dedi adalah Erwin (opsi B)."
  },
  {
    id: "TIU-047",
    subtest: "TIU",
    topic: "Penalaran Analitis",
    paket: 4,
    source: "FR SKD CPNS 2024",
    question: "Sebuah tim inspektorat melakukan audit pada lima instansi (P, Q, R, S, dan T) pada hari Senin sampai Jumat (satu instansi per hari).\n(1) Audit di Instansi P dilakukan lebih awal daripada audit di Instansi R.\n(2) Audit di Instansi T dilakukan tepat satu hari sebelum audit di Instansi Q.\n(3) Terdapat tepat satu hari jeda di antara jadwal audit Instansi P dan Instansi S.\n(4) Audit di Instansi Q dilaksanakan pada hari Jumat.\nInstansi yang diaudit pada hari Selasa dan Rabu secara berturut-turut adalah ....",
    options: [
      "Instansi P dan Instansi S",
      "Instansi R dan Instansi P",
      "Instansi R dan Instansi S",
      "Instansi S dan Instansi T",
      "Instansi P dan Instansi R"
    ],
    answer: 2,
    explanation: "Kodekan hari: Senin(1), Selasa(2), Rabu(3), Kamis(4), Jumat(5).\n- Dari (4), Q = 5 (Jumat).\n- Dari (2), T tepat satu hari sebelum Q -> T = 4 (Kamis).\n- Tiga hari tersisa adalah {1, 2, 3} untuk instansi P, R, dan S.\n- Dari (3), antara P dan S terdapat tepat satu hari jeda (|P - S| = 2). Di dalam himpunan {1, 2, 3}, pasangan berjarak 2 hanyalah hari 1 dan hari 3, sehingga R pasti menempati hari ke-2 (Selasa).\n- Dari (1), P lebih awal daripada R(2), sehingga P = 1 (Senin), dan otomatis S = 3 (Rabu).\nJadwal unik: Senin=P, Selasa=R, Rabu=S, Kamis=T, Jumat=Q. Jadi instansi yang diaudit pada hari Selasa dan Rabu berturut-turut adalah Instansi R dan Instansi S (opsi C)."
  },
  {
    id: "TIU-048",
    subtest: "TIU",
    topic: "Penalaran Analitis",
    paket: 4,
    source: "FR SKD CPNS 2023",
    question: "Enam pegawai (Agung, Bagas, Cici, Dimas, Endah, dan Fikri) akan dibagi ke dalam dua kelompok kerja yang masing-masing beranggotakan tepat 3 orang, yaitu Tim Alpha dan Tim Beta.\n(1) Agung dan Bagas harus berada dalam tim yang sama.\n(2) Cici dan Dimas tidak boleh berada dalam tim yang sama.\n(3) Jika Fikri berada di Tim Alpha, maka Dimas harus berada di Tim Beta.\n(4) Bagas ditempatkan di Tim Beta.\nAnggota Tim Alpha yang terbentuk berdasarkan ketentuan tersebut adalah ....",
    options: [
      "Agung, Cici, dan Endah",
      "Dimas, Endah, dan Fikri",
      "Cici, Dimas, dan Endah",
      "Cici, Endah, dan Fikri",
      "Bagas, Dimas, dan Fikri"
    ],
    answer: 3,
    explanation: "Tentukan penempatan setiap pegawai secara bertahap:\n- Dari (4), Bagas berada di Tim Beta.\n- Dari (1), Agung satu tim dengan Bagas -> Agung juga di Tim Beta. (Tim Beta sudah terisi 2 dari 3 kuota).\n- Dari (2), Cici dan Dimas dipisah: tepat 1 orang masuk Tim Beta dan 1 orang masuk Tim Alpha. Dengan masuknya salah satu dari {Cici, Dimas}, kuota Tim Beta (3 orang) langsung penuh.\n- Akibatnya, dua pegawai tersisa yaitu Endah dan Fikri PASTI masuk Tim Alpha!\n- Karena Fikri berada di Tim Alpha, syarat (3) mewajibkan Dimas berada di Tim Beta.\n- Oleh karena itu, dari syarat (2), Cici pasti berada di Tim Alpha.\nSusunan unik: Tim Alpha = {Cici, Endah, Fikri} dan Tim Beta = {Agung, Bagas, Dimas}. Jadi anggota Tim Alpha adalah Cici, Endah, dan Fikri (opsi D)."
  }
]);
