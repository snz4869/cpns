// Dataset ringkasan materi & flashcard SKD CPNS (TWK, TIU, TKP)
// Selaras dengan KepmenPANRB No. 321 Tahun 2024 & FR SKD CPNS terbaru.
// Kompatibel offline (file://) maupun HTTP server melalui registrasi global window.CPNS_MATERI.

window.CPNS_MATERI = {
  modules: [
    // =========================================================================
    // TWK (4 MODUL)
    // =========================================================================
    {
      id: "twk-pancasila",
      subtest: "TWK",
      title: "Pancasila, Sejarah Perumusan & Pengamalan Sila 1–5",
      badge: "Wajib Hafal FR",
      summary:
        "Ringkasan kronologi perumusan Pancasila (BPUPKI–PPKI), kedudukannya sebagai ideologi terbuka, serta kata kunci pembeda studi kasus pengamalan Sila 1 sampai Sila 5.",
      points: [
        {
          heading: "Kronologi BPUPKI hingga PPKI (1945)",
          body: "BPUPKI dibentuk 1 Maret 1945 (diresmikan 29 April 1945, ketua dr. K.R.T. Radjiman Wedyodiningrat). Sidang BPUPKI I (29 Mei–1 Juni 1945) merumuskan dasar negara oleh Moh. Yamin (29 Mei), Soepomo (31 Mei), dan Ir. Soekarno (1 Juni — mengusulkan nama Pancasila, diperingati sebagai Hari Lahir Pancasila). Panitia Sembilan merumuskan Piagam Jakarta (22 Juni 1945). Sidang BPUPKI II (10–17 Juli 1945) membahas rancangan UUD. PPKI dibentuk 7 Agustus 1945; pada Sidang PPKI I (18 Agustus 1945) UUD 1945 beserta rumusan resmi Pancasila di Alinea IV ditetapkan setelah perubahan 7 kata sila pertama menjadi 'Ketuhanan Yang Maha Esa' demi persatuan bangsa."
        },
        {
          heading: "Kedudukan & Dimensi Ideologi Terbuka",
          body: "Pancasila berkedudukan sebagai Dasar Negara (sumber dari segala sumber hukum negara — UU No. 12/2011 Pasal 2) sekaligus Pandangan Hidup Bangsa. Sebagai ideologi terbuka, Pancasila memiliki 3 dimensi: Realitas (berakar pada nilai nyata masyarakat), Idealisme (menggugah cita-cita dan optimisme), dan Fleksibilitas/Pengembangan (dinamis mengikuti zaman tanpa mengubah nilai dasar), serta 3 tingkatan nilai: Nilai Dasar (5 sila), Nilai Instrumental (UUD/UU/kebijakan), dan Nilai Praksis (tindakan sehari-hari)."
        },
        {
          heading: "Batas Tegas Sila 2 vs Sila 3 vs Sila 5 (Sering Menjebak!)",
          body: "Sila 2 berfokus pada kemanusiaan universal, HAM, kesetaraan martabat, dan empati darurat (donor darah, bantuan bencana dalam/luar negeri). Sila 3 berfokus pada keutuhan NKRI, cinta tanah air, produk lokal, dan kerukunan antarsuku/budaya (Bhinneka Tunggal Ika). Sila 5 berfokus pada keadilan sosial, keseimbangan hak–kewajiban, tidak merusak fasilitas umum, hemat/tidak boros, menghargai karya (HKI), serta menolong sesama agar mandiri secara ekonomi."
        },
        {
          heading: "Kunci Pengamalan Sila 1 & Sila 4",
          body: "Sila 1 mencakup ketuhanan, ibadah, kebebasan memeluk agama, dan toleransi antarumat beragama (tidak memaksakan keyakinan). Sila 4 mencakup demokrasi, musyawarah mufakat, menghargai perbedaan pendapat, tidak memaksakan kehendak, serta menerima dan melaksanakan hasil keputusan bersama dengan iktikad baik."
        }
      ],
      table: {
        headers: ["Sila", "Nilai Inti", "Kata Kunci Kasus FR", "Jebakan Pembeda"],
        rows: [
          [
            "Sila 1",
            "Ketuhanan & Toleransi Agama",
            "Kebebasan ibadah, menghormati hari besar agama lain, menjaga kerukunan antarumat beragama",
            "Kerukunan antarsuku/adat tanpa unsur agama masuk Sila 3, bukan Sila 1"
          ],
          [
            "Sila 2",
            "Kemanusiaan & HAM",
            "Empati korban bencana, donor darah, bantuan kemanusiaan lintas negara, anti-perundungan, kesetaraan derajat",
            "Bantuan modal usaha agar warga mandiri & keadilan distribusi lebih condong ke Sila 5"
          ],
          [
            "Sila 3",
            "Persatuan & Cinta Tanah Air",
            "Bela negara, bangga produk UMKM/bahasa Indonesia, menjaga keutuhan NKRI, akulturasi & kerukunan suku",
            "Memilih pemimpin lewat voting/musyawarah masuk Sila 4 meski bertujuan persatuan"
          ],
          [
            "Sila 4",
            "Demokrasi & Musyawarah",
            "Rapat/musyawarah mufakat, menghargai pendapat minoritas, ikut pemilu, legawa menjalankan hasil keputusan bersama",
            "Melaksanakan kewajiban antre/bayar pajak untuk keadilan bersama masuk Sila 5"
          ],
          [
            "Sila 5",
            "Keadilan Sosial & Hak-Kewajiban",
            "Gotong royong, tertib antre & jaga fasilitas umum, hidup sederhana/tidak boros, hargai HKI, pemberdayaan ekonomi",
            "Empati langsung korban kekerasan/bencana tanpa fokus keadilan hak-kewajiban masuk Sila 2"
          ]
        ]
      },
      tips: "Trik FR TWK: baca kalimat terakhir soal untuk menangkap 'tujuan utama perilaku'. Jika fokusnya empati/martabat manusia → Sila 2; keutuhan bangsa/suku → Sila 3; keputusan bersama → Sila 4; hak–kewajiban/adil/hemat/mandiri → Sila 5."
    },
    {
      id: "twk-uud",
      subtest: "TWK",
      title: "Pasal-Pasal Kunci UUD 1945 (Amandemen I–IV)",
      badge: "Langganan FR",
      summary:
        "Peta ringkas 4 tahap amandemen UUD 1945, kewenangan lembaga tinggi negara, dan pasal-pasal paling sering keluar dalam soal penerapan kasus TWK CPNS.",
      points: [
        {
          heading: "4 Tahap Amandemen UUD 1945 oleh MPR (1999–2002)",
          body: "Amandemen I (19 Okt 1999): membatasi kekuasaan Presiden & memperkuat DPR (Pasal 5, 7, 13, 14, 15, 17, 20, 21). Amandemen II (18 Ags 2000): pemda (Pasal 18), HAM (28A–28J), hankam (30), atribut negara (36A–36C). Amandemen III (9 Nov 2001): kedaulatan rakyat & negara hukum (Pasal 1), pemakzulan (7A–7B), DPD (22C–22D), Pemilu (22E), BPK (23E–23G), MA/KY/MK (24–24C). Amandemen IV (10 Ags 2002): susunan MPR (2), pilpres 2 putaran (6A), penghapusan DPA (16), pendidikan min. 20% (31), ekonomi & kesra (33–34), perubahan UUD (37)."
        },
        {
          heading: "Hak Prerogatif Presiden vs Pertimbangan MA & DPR (Pasal 11–14)",
          body: "Pasal 11: menyatakan perang, perdamaian, & perjanjian internasional dengan PERSETUJUAN DPR. Pasal 13: mengangkat & menerima duta dengan PERTIMBANGAN DPR. Pasal 14(1): Grasi & Rehabilitasi dengan PERTIMBANGAN MA (ingat: GR-MA). Pasal 14(2): Amnesti & Abolisi dengan PERTIMBANGAN DPR (ingat: AA-DPR)."
        },
        {
          heading: "Kewenangan Kekuasaan Kehakiman: MA, MK, dan KY (Pasal 24A–24C)",
          body: "MA (24A): kasasi & menguji peraturan di bawah UU (PP, Perpres, Perda) terhadap UU. MK (24C): putusan final untuk menguji UU terhadap UUD, sengketa kewenangan lembaga negara berdasar UUD, pembubaran parpol, perselisihan hasil pemilu, serta wajib memutus pendapat DPR soal pemakzulan Presiden/Wapres. KY (24B): mengusulkan calon hakim agung serta menjaga kehormatan dan perilaku hakim."
        },
        {
          heading: "Aturan Perubahan UUD 1945 (Pasal 37)",
          body: "Usul perubahan diajukan minimal 1/3 anggota MPR; sidang MPR dihadiri minimal 2/3 anggota MPR; putusan disetujui minimal 50% + 1 dari seluruh anggota MPR. Khusus Pasal 37 ayat (5): bentuk Negara Kesatuan Republik Indonesia (serta Pembukaan UUD 1945) tidak dapat dilakukan perubahan."
        }
      ],
      table: {
        headers: ["Pasal", "Topik Utama", "Substansi Kunci & Lembaga Terkait"],
        rows: [
          ["Pasal 1", "Bentuk, Kedaulatan, Hukum", "(1) Negara kesatuan berbentuk Republik; (2) Kedaulatan rakyat menurut UUD; (3) Negara hukum."],
          ["Pasal 7", "Masa Jabatan Presiden", "5 tahun, dapat dipilih kembali dalam jabatan yang sama hanya untuk 1 kali masa jabatan (maks. 2 periode)."],
          ["Pasal 11–12", "Perang, Perjanjian, Bahaya", "Psl 11: perang/perdamaian/perjanjian perlu persetujuan DPR. Psl 12: Presiden menyatakan keadaan bahaya."],
          ["Pasal 13–14", "Duta & Hak Prerogatif", "Psl 13: duta (pertimbangan DPR). Psl 14(1): Grasi & Rehabilitasi (pertimbangan MA); Psl 14(2): Amnesti & Abolisi (pertimbangan DPR)."],
          ["Pasal 18, 18A–B", "Pemerintahan Daerah", "Otonomi seluas-luasnya kecuali urusan pusat menurut UU; pengakuan daerah khusus/istimewa & masyarakat hukum adat."],
          ["Pasal 22", "Perppu", "Dalam kegentingan memaksa Presiden menetapkan Perppu; wajib disetujui DPR di sidang berikut, jika ditolak harus dicabut."],
          ["Pasal 23 & 23E", "APBN & BPK", "Psl 23(3): jika RAPBN ditolak DPR, pakai APBN tahun lalu. Psl 23E: BPK bebas & mandiri; hasil audit diserahkan ke DPR, DPD, DPRD."],
          ["Pasal 24A–24C", "MA, KY, MK", "MA: kasasi & uji aturan di bawah UU vs UU. KY: usul hakim agung & kode etik hakim. MK: uji UU vs UUD, PHPU, bubar parpol, sengketa lembaga, pemakzulan."],
          ["Pasal 27", "Warga Negara & Bela Negara", "(1) Sama di hukum & pemerintahan; (2) Hak pekerjaan & penghidupan layak; (3) Hak & kewajiban upaya pembelaan negara."],
          ["Pasal 28A–28J", "Hak Asasi Manusia", "28I(1): hak tidak dapat dikurangi (non-derogable rights: hidup, agama, tidak disiksa, dll.). 28J(2): pembatasan HAM oleh UU."],
          ["Pasal 29–30", "Agama & Hankam", "Psl 29: jaminan kemerdekaan beragama. Psl 30: Sishankamrata (TNI & Polri kekuatan utama, rakyat kekuatan pendukung)."],
          ["Pasal 31–32", "Pendidikan & Kebudayaan", "Psl 31(4): anggaran pendidikan min. 20% APBN & APBD. Psl 32: kebudayaan nasional & pemeliharaan bahasa daerah."],
          ["Pasal 33–34", "Ekonomi & Kesejahteraan", "Psl 33: asas kekeluargaan & sumber daya alam dikuasai negara. Psl 34: fakir miskin & anak terlantar dipelihara negara, jaminan sosial, layanan kesehatan."],
          ["Pasal 37", "Perubahan UUD 1945", "Usul min. 1/3 MPR, kuorum 2/3 MPR, sah 50%+1 seluruh anggota MPR; ayat (5): bentuk NKRI tidak dapat diubah."]
        ]
      },
      tips: "Hafalkan pasangan singkat: GR-MA (Grasi–Rehabilitasi ke MA), AA-DPR (Amnesti–Abolisi ke DPR), MK uji UU ke UUD, MA uji aturan di bawah UU ke UU, dan kuorum Psl 37 = 1/3 – 2/3 – 50%+1."
    },
    {
      id: "twk-nasionalisme",
      subtest: "TWK",
      title: "Nasionalisme, Bela Negara, Integritas & BerAKHLAK",
      badge: "Pilar ASN",
      summary:
        "Membedakan paham kebangsaan vs penyimpangannya (chauvinisme, etnosentrisme, primordialisme), 5 nilai dasar Bela Negara, 9 nilai antikorupsi KPK, dan 7 Core Values ASN BerAKHLAK.",
      points: [
        {
          heading: "Nasionalisme Sehat vs Paham Penyimpangannya",
          body: "Nasionalisme positif adalah cinta tanah air sambil tetap menghormati bangsa lain; patriotisme adalah wujud nyata kerelaan berkorban bagi bangsa. Penyimpangannya: Chauvinisme (cinta negara berlebihan dan merendahkan bangsa lain), Etnosentrisme (menganggap budaya/suku sendiri paling unggul sebagai tolok ukur budaya lain), Primordialisme (fanatisme berlebihan pada identitas bawaan lahir: suku, ras, daerah, agama), serta Xenofobia (ketakutan/kebencian berlebihan terhadap orang asing)."
        },
        {
          heading: "5 Nilai Dasar Bela Negara (UU No. 23 Tahun 2019 Pasal 7)",
          body: "Berlandaskan Pasal 27(3) & 30(1) UUD 1945, Bela Negara meliputi 5 nilai dasar (mnemonic Ci-Sa-Se-Re-Ke): (1) Cinta tanah air, (2) Sadar berbangsa dan bernegara, (3) Setia pada Pancasila sebagai ideologi negara, (4) Rela berkorban untuk bangsa dan negara, (5) Kemampuan awal bela negara (fisik & psikis). Bela negara dapat dilakukan secara non-fisik sesuai profesi (guru mengajar jujur, dokter mengabdi, ASN melayani tanpa pungli)."
        },
        {
          heading: "Integritas & 9 Nilai Antikorupsi KPK",
          body: "Integritas adalah keselarasan antara pikiran, ucapan, dan perbuatan dengan kode etik. KPK merumuskan 9 nilai antikorupsi (mnemonic JUMAT BERSEPEDA KK): Jujur, Mandiri, Tanggung jawab, Berani, Sederhana, Peduli, Disiplin, Adil, dan Kerja Keras — terbagi atas nilai Inti (Jujur, Disiplin, Tanggung jawab), Sikap (Adil, Berani, Peduli), dan Etos Kerja (Kerja keras, Sederhana, Mandiri). Ingat aturan gratifikasi (UU Tipikor Pasal 12B–12C): wajib dilaporkan ke KPK maksimal 30 hari kerja sejak diterima."
        },
        {
          heading: "7 Core Values ASN BerAKHLAK (UU No. 20 Tahun 2023)",
          body: "Core Values ASN yang ditetapkan melalui SE MenPANRB No. 20/2021 dan dikukuhkan dalam UU ASN No. 20/2023 dengan employer branding 'Bangga Melayani Bangsa' meliputi: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif."
        }
      ],
      table: {
        headers: ["Core Value BerAKHLAK", "Makna Inti", "Kata Kunci Panduan Perilaku FR"],
        rows: [
          ["Berorientasi Pelayanan", "Komitmen pelayanan prima demi kepuasan masyarakat", "Ramah, cekatan, solutif, dapat diandalkan, perbaikan tiada henti"],
          ["Akuntabel", "Bertanggung jawab atas kepercayaan yang diberikan", "Jujur, disiplin, berintegritas tinggi, efektif/efisien memakai BMN, tidak menyalahgunakan wewenang"],
          ["Kompeten", "Terus belajar dan mengembangkan kapabilitas", "Meningkatkan kompetensi diri, membantu orang lain belajar, melaksanakan tugas kualitas terbaik"],
          ["Harmonis", "Saling peduli dan menghargai perbedaan", "Menghargai setiap orang apa pun latar belakangnya, suka menolong, membangun lingkungan kerja kondusif"],
          ["Loyal", "Berdedikasi & mengutamakan kepentingan bangsa/negara", "Memegang teguh Pancasila/UUD/NKRI, menjaga nama baik sesama ASN/instansi, menjaga rahasia jabatan & negara"],
          ["Adaptif", "Terus berinovasi dan antusias menghadapi perubahan", "Cepat menyesuaikan diri, terus berinovasi mengembangkan kreativitas, bertindak proaktif"],
          ["Kolaboratif", "Membangun kerja sama yang sinergis", "Memberi kesempatan berbagai pihak berkontribusi, terbuka bekerja sama, menggerakkan pemanfaatan sumber daya bersama"]
        ]
      },
      tips: "Bedakan cepat 3 isme pengganggu persatuan: Chauvin = fanatik NEGARA/bangsa; Etno = merasa BUDAYA sendiri paling unggul; Primordial = terikat identitas BAWAAN LAHIR (suku/daerah/agama)."
    },
    {
      id: "twk-bahasa",
      subtest: "TWK",
      title: "EYD V, Kalimat Efektif, Kata Baku & Paragraf",
      badge: "EYD V & KBBI",
      summary:
        "Kaidah inti EYD Edisi V (2022), syarat kalimat efektif, penentuan ide pokok paragraf, dan daftar 16 pasangan kata baku vs tidak baku langganan FR CPNS.",
      points: [
        {
          heading: "Aturan Kunci EYD Edisi V (Huruf Kapital, di-, -pun & Tanda Baca)",
          body: "Huruf kapital dipakai untuk unsur geografi diikuti nama diri (Sungai Musi, Selat Sunda), tetapi TIDAK kapital untuk nama jenis/khas (jeruk bali, gula jawa, kacang bogor) atau tanpa nama (di sungai). Kata depan 'di/ke/dari' dipisah untuk tempat (di kantor), sedangkan imbuhan pasif 'di-' dirangkai (ditulis — uji dengan mengganti ke 'me-': menulis). Partikel 'pun' dipisah (apa pun, siapa pun), kecuali bentuk penghubung baku yang sudah padu (walaupun, meskipun, maupun, adapun, bagaimanapun, biarpun, kalaupun, kendatipun, sungguhpun). Koma wajib sebelum 'tetapi/melainkan/sedangkan' dan setelah konjungsi antarkalimat ('Oleh karena itu,', 'Namun,'), tetapi TIDAK sebelum 'bahwa' atau sebelum anak kalimat di belakang induk."
        },
        {
          heading: "Bentuk Terikat & Pembaruan EYD V",
          body: "EYD V menambahkan monoftong 'eu' (eurih, seudati). Bentuk terikat seperti antar-, pasca-, non-, sub-, semi-, tuna-, pra-, dan maha- ditulis serangkai dengan kata dasar (antarkota, pascasarjana, nonaktif), kecuali diikuti kata berhuruf kapital yang memerlukan tanda hubung (non-Indonesia, pro-Barat) atau 'Maha' yang diikuti kata berimbuhan untuk sifat Tuhan (Yang Maha Pengasih, tetapi Mahakuasa)."
        },
        {
          heading: "4 Syarat Utama Kalimat Efektif",
          body: "(1) Kesepadanan: memiliki Subjek dan Predikat jelas — hindari preposisi 'bagi/untuk/dalam' sebelum subjek (Salah: 'Bagi peserta wajib hadir' → Benar: 'Peserta wajib hadir'). (2) Keparalelan: imbuhan setara ('merencanakan, melaksanakan, dan mengevaluasi', bukan '...dan evaluasi'). (3) Kehematan: bebas pleonasme (hindari 'agar supaya', 'para hadirin sekalian', 'saling bantu-membantu', 'naik ke atas'). (4) Kelogisan: makna masuk akal (Salah: 'Waktu dan tempat kami persilakan')."
        },
        {
          heading: "Trik Cepat Menentukan Gagasan Utama Paragraf",
          body: "Cek kalimat pertama (deduktif) dan kalimat terakhir (induktif — sering ditandai 'jadi, oleh karena itu, dengan demikian'). Pilih pernyataan yang paling umum dan memayungi semua kalimat penjelas; eliminasi opsi yang hanya menyebut detail contoh (terlalu sempit) atau menambah informasi di luar teks (terlalu luas)."
        }
      ],
      table: {
        headers: ["Kata Baku (KBBI)", "Tidak Baku (Hindari)", "Kata Baku (KBBI)", "Tidak Baku (Hindari)"],
        rows: [
          ["apotek", "apotik", "nasihat", "nasehat"],
          ["praktik", "praktek", "sekadar", "sekedar"],
          ["risiko", "resiko", "ubah", "rubah (hewan)"],
          ["sistem", "sistim", "izin", "ijin"],
          ["analisis", "analisa", "aktivitas", "aktifitas"],
          ["antre", "antri", "karier", "karir"],
          ["ijazah", "ijasah", "hierarki", "hirarki"],
          ["kuitansi", "kwitansi", "atlet", "atlit"]
        ]
      },
      tips: "Untuk cek imbuhan 'di-' vs kata depan 'di', ubah ke bentuk aktif 'me-': jika masuk akal ('dilihat' ↔ 'melihat'), rangkai; jika tidak ('di rumah' tidak bisa 'merumah'), pisahkan!"
    },

    // =========================================================================
    // TIU (4 MODUL)
    // =========================================================================
    {
      id: "tiu-pecahan",
      subtest: "TIU",
      title: "Konversi Pecahan–Persen–Desimal & Hitung Cepat",
      badge: "Trik Hitung Cepat",
      summary:
        "Tabel hafalan wajib pecahan istimewa (1/2 hingga 1/11), identitas aljabar cepat, sifat distributif, dan strategi estimasi tanpa menghitung panjang.",
      points: [
        {
          heading: "Identitas Aljabar Wajib Hafal",
          body: "Selisih kuadrat: a² − b² = (a + b)(a − b). Contoh: 87² − 13² = (87 + 13)(87 − 13) = 100 × 74 = 7.400. Kuadrat jumlah/selisih: (a + b)² = a² + 2ab + b² dan (a − b)² = a² − 2ab + b². Sangat sering muncul pada soal berhitung cepat maupun perbandingan kuantitatif X dan Y."
        },
        {
          heading: "Sifat Distributif & Komutatif Persen",
          body: "Faktorkan angka yang sama: ab + ac = a(b + c). Contoh: 37 × 64 + 37 × 36 = 37 × (64 + 36) = 3.700. Persen bersifat komutatif: a% × b = b% × a. Contoh: 16% dari 25 = 25% dari 16 = 1/4 × 16 = 4 (jauh lebih cepat!)."
        },
        {
          heading: "Trik Perkalian Kelipatan 5 & Pembagian Cepat",
          body: "Mengali 5 = bagi 2 lalu kali 10; mengali 25 = bagi 4 lalu kali 100; mengali 125 = bagi 8 lalu kali 1.000 (Contoh: 48 × 125 = (48 ÷ 8) × 1.000 = 6.000). Sebaliknya, membagi 0,25 sama dengan mengali 4, dan membagi 0,125 sama dengan mengali 8."
        },
        {
          heading: "Estimasi Pintar & Cek Digit Satuan",
          body: "Saat pilihan jawaban berjarak jauh atau memiliki angka satuan berbeda, cukup hitung digit satuan atau bulatkan ke kelipatan 10/100 terdekat (ingat arah pembulatan atas/bawah) agar selesai di bawah 15 detik."
        }
      ],
      table: {
        headers: ["Pecahan", "Persen", "Desimal", "Pecahan", "Persen", "Desimal"],
        rows: [
          ["1/2", "50%", "0,5", "1/6", "16,67%", "0,166..."],
          ["1/3", "33,33%", "0,333...", "5/6", "83,33%", "0,833..."],
          ["2/3", "66,67%", "0,666...", "1/8", "12,5%", "0,125"],
          ["1/4", "25%", "0,25", "3/8", "37,5%", "0,375"],
          ["3/4", "75%", "0,75", "5/8", "62,5%", "0,625"],
          ["1/5", "20%", "0,2", "7/8", "87,5%", "0,875"],
          ["2/5", "40%", "0,4", "1/9", "11,11%", "0,111..."],
          ["3/5", "60%", "0,6", "1/11", "9,09%", "0,0909..."],
          ["4/5", "80%", "0,8", "2/11", "18,18%", "0,1818..."]
        ]
      },
      tips: "Hafal pola per-8 (kelipatan 12,5%: 12,5 – 37,5 – 62,5 – 87,5) dan pola tukar 9↔11 (n/9 = n × 11,11%; n/11 = n × 9,09%, mis. 2/11 = 18,18%). Begitu melihat 37,5% × 64, langsung ubah jadi 3/8 × 64 = 24!"
    },
    {
      id: "tiu-rumus",
      subtest: "TIU",
      title: "Rumus Cepat Soal Cerita Numerik & Perbandingan",
      badge: "Rumus Wajib",
      summary:
        "Kumpulan rumus praktis untuk perbandingan senilai/berbalik nilai, proyek terhenti, kecepatan berpapasan & menyusul, diskon beruntun, serta rata-rata gabungan.",
      points: [
        {
          heading: "Perbandingan Senilai, Berbalik Nilai & Gabungan (O/SW)",
          body: "Senilai (searah — mis. liter bensin vs jarak): a₁/b₁ = a₂/b₂ (kali silang). Berbalik nilai (berlawanan — mis. jumlah pekerja vs hari, kecepatan vs waktu): a₁ × b₁ = a₂ × b₂ (kali lurus). Untuk 3 variabel sekaligus (Subjek–Objek–Waktu), gunakan rumus O₁ / (S₁ × W₁) = O₂ / (S₂ × W₂), dengan O = hasil kerja, S = pekerja/mesin, W = waktu."
        },
        {
          heading: "Rumus Proyek Terhenti & Kerja Bersama",
          body: "Jika proyek oleh P pekerja sempat berhenti H_b hari dan sisa waktu tersedia setelah berhenti adalah H_s hari, maka Tambahan Pekerja = (P × H_b) / H_s. Untuk 2 orang bekerja bersama menyelesaikan 1 pekerjaan (waktu masing-masing t₁ dan t₂): t_gab = (t₁ × t₂) / (t₁ + t₂)."
        },
        {
          heading: "Berpapasan, Menyusul & Kecepatan Rata-Rata PP",
          body: "Berpapasan (berangkat bersamaan): t = S / (v₁ + v₂). Jika berangkat berbeda selisih Δt, kurangi jarak awal dulu: S_sisa = S − v₁·Δt, lalu t = S_sisa / (v₁ + v₂) dihitung dari jam berangkat orang kedua. Menyusul (v₂ > v₁): t = ΔS / (v₂ − v₁) dengan ΔS = v₁·Δt. Kecepatan rata-rata pergi–pulang pada jarak sama: v_rata = (2·v₁·v₂) / (v₁ + v₂), BUKAN (v₁ + v₂)/2."
        },
        {
          heading: "Aritmetika Sosial, Diskon Beruntun & Rata-Rata Gabungan",
          body: "Untung/Rugi selalu berbasis Harga Beli: %U = (Untung / HB) × 100%, HJ = (100% + %U) × HB. Diskon beruntun d₁% + d₂% menghasilkan diskon efektif D = d₁ + d₂ − (d₁ × d₂)/100 (mis. 50% + 20% = 60%, bayar 40%). Pada rata-rata gabungan x̄_gab = (n₁·x̄₁ + n₂·x̄₂) / (n₁ + n₂), rasio jumlah kelompok dapat dicari instan dengan selisih silang: n₁ : n₂ = |x̄₂ − x̄_gab| : |x̄_gab − x̄₁|."
        }
      ],
      table: {
        headers: ["Jenis Soal Cerita", "Rumus Cepat", "Catatan / Jebakan Umum"],
        rows: [
          ["Perbandingan Senilai", "a₁ / b₁ = a₂ / b₂", "Besaran naik bersamaan; kerjakan dengan kali silang"],
          ["Perbandingan Berbalik Nilai", "a₁ × b₁ = a₂ × b₂", "Satu naik, satu turun (pekerja vs hari, kecepatan vs waktu)"],
          ["Proyek Terhenti", "Tambahan = (P × Hari Berhenti) / Sisa Hari", "Sisa Hari = Total Hari − Hari Sudah Kerja − Hari Berhenti"],
          ["Berpapasan (Jam Sama)", "t = S / (v₁ + v₂)", "Jika jam berangkat beda, kurangi S dengan jarak tempuh orang ke-1 dulu"],
          ["Menyusul", "t = ΔS / (v₂ − v₁)", "ΔS = v₁ × selisih waktu berangkat; pastikan v₂ > v₁"],
          ["Diskon Beruntun d₁% + d₂%", "D = d₁ + d₂ − (d₁ × d₂) / 100", "Diskon 50% + 20% = 60%, bukan 70%"],
          ["Rasio Rata-Rata Gabungan", "n₁ : n₂ = |x̄₂ − x̄_gab| : |x̄_gab − x̄₁|", "Posisi selisih DISILANG agar rasio tidak terbalik"]
        ]
      },
      tips: "Hati-hati pada soal proyek terhenti: baca apakah yang ditanyakan 'TAMBAHAN pekerja' atau 'TOTAL pekerja'. Banyak peserta sudah menghitung tepat tetapi terkecoh belum menjumlahkan pekerja awal!"
    },
    {
      id: "tiu-logika",
      subtest: "TIU",
      title: "Hukum Silogisme (Penarikan Kesimpulan) & Analogi Kalimat",
      badge: "Logika & Penalaran",
      summary:
        "Aturan sah penarikan kesimpulan (Modus Ponens, Tollens, Silogisme, Kontraposisi, De Morgan, Kuantor) serta strategi membedah soal analogi kalimat FR.",
      points: [
        {
          heading: "3 Hukum Dasar & Ekuivalensi Kontraposisi",
          body: "Modus Ponens: (p → q) dan p ⇒ kesimpulan q. Modus Tollens: (p → q) dan ~q ⇒ kesimpulan ~p. Silogisme Hipotetis: (p → q) dan (q → r) ⇒ kesimpulan p → r. Kontraposisi: p → q ekuivalen dengan ~q → ~p (dan juga ~p ∨ q). Ingat jebakan fatal: jika premis hanya p → q lalu diketahui ~p atau q saja, TIDAK DAPAT ditarik kesimpulan sah!"
        },
        {
          heading: "Negasi (Ingkaran) Implikasi & Hukum De Morgan",
          body: "Negasi implikasi: ~(p → q) ≡ p ∧ ~q (artinya p terjadi, TETAPI q tidak terjadi — hasilnya bukan implikasi lagi!). Hukum De Morgan: ~(p ∧ q) ≡ ~p ∨ ~q dan ~(p ∨ q) ≡ ~p ∧ ~q (kata 'dan' berubah jadi 'atau', dan sebaliknya, sambil menegasi tiap pernyataan)."
        },
        {
          heading: "Logika Kuantor: 'Semua' vs 'Sebagian'",
          body: "Kata 'sementara', 'beberapa', dan 'ada' setara dengan 'sebagian' (minimal 1, tidak otomatis berarti sisanya tidak). Aturan emas: 'Semua A adalah B' + 'Sebagian C adalah A' ⇒ 'Sebagian C adalah B' (jika ada premis 'sebagian', kesimpulan wajib 'sebagian'). Negasi 'Semua A adalah B' adalah 'Sebagian/Ada A yang bukan B' (BUKAN 'Semua A bukan B')."
        },
        {
          heading: "Trik Jitu Analogi Kalimat (Model FR Terbaru)",
          body: "Soal analogi CPNS kini dominan berbentuk kalimat penuh. Eksekusi 3 langkah: (1) Rumuskan pola hubungan inti kalimat soal secara singkat (mis. '[Profesi] menggunakan [Alat] untuk [Tujuan]' atau '[Sebab] mengakibatkan [Akibat]'), (2) Samakan bentuk kalimat (aktif vs pasif), (3) Pastikan urutan subjek–objek–keterangan sejajar dan tidak tertukar."
        }
      ],
      table: {
        headers: ["Hukum / Aturan", "Bentuk Premis / Pernyataan", "Kesimpulan / Ekuivalensi Sah"],
        rows: [
          ["Modus Ponens", "Premis 1: p → q | Premis 2: p", "q"],
          ["Modus Tollens", "Premis 1: p → q | Premis 2: ~q", "~p"],
          ["Silogisme Hipotetis", "Premis 1: p → q | Premis 2: q → r", "p → r (atau kontraposisinya ~r → ~p)"],
          ["Kontraposisi", "p → q", "~q → ~p  (atau ~p ∨ q)"],
          ["Negasi Implikasi", "~(p → q)", "p ∧ ~q  (p terjadi DAN q tidak terjadi)"],
          ["Hukum De Morgan", "~(p ∧ q)  |  ~(p ∨ q)", "~p ∨ ~q  |  ~p ∧ ~q"],
          ["Negasi Kuantor", "~(Semua A adalah B)", "Sebagian / Ada A yang bukan B"]
        ]
      },
      tips: "Pada soal silogisme, JANGAN pakai asumsi dunia nyata — patuhi murni premis yang tertulis! Jika opsi jawaban tidak menyediakan 'p → r', segera cari bentuk kontraposisinya '~r → ~p'."
    },
    {
      id: "tiu-figural",
      subtest: "TIU",
      title: "Strategi Cepat TIU Figural & Deret Bilangan",
      badge: "Pola Visual & Deret",
      summary:
        "Teknik memindai rotasi vs refleksi, pergeseran elemen grid 3×3, matriks Latin-square/Union/XOR, serta pola deret 1-larik, 2-larik, bertingkat, dan Fibonacci.",
      points: [
        {
          heading: "Rotasi vs Refleksi (Kunci Ketidaksamaan / Odd-One-Out)",
          body: "Rotasi memutar objek (45°, 90°, 180° searah/berlawanan jarum jam) tanpa mengubah orientasi kiri–kanannya (huruf 'F' diputar tetap 'F'). Refleksi (pencerminan) membalik orientasi seperti bayangan cermin. Pada soal ketidaksamaan figural, 4 opsi biasanya adalah gambar identik yang dirotasi, sedangkan 1 opsi jawaban adalah hasil pencerminan!"
        },
        {
          heading: "Lacak Satu Elemen & Pergeseran Grid 3×3",
          body: "Jangan mengamati seluruh gambar kompleks sekaligus. Pilih 1 elemen paling mencolok (mis. titik hitam, ujung panah, atau arsiran), catat polanya (geser +1 langkah searah jarum jam, +2 sudut, atau bolak-balik), lalu langsung coret opsi yang salah. Cek pula perubahan jumlah sisi/elemen dan siklus warna (hitam ↔ putih ↔ arsir)."
        },
        {
          heading: "3 Pola Utama Matriks Figural 3×3",
          body: "(1) Latin Square (Distribusi): setiap baris dan kolom wajib memuat 3 bentuk/warna/arah yang lengkap tanpa pengulangan. (2) Union (Gabungan): kotak 3 = gambar kotak 1 + kotak 2 digabung. (3) XOR (Eliminasi yang Sama): gabungkan kotak 1 & 2, lalu hilangkan garis/bagian yang tumpang tindih (sama) untuk memperoleh kotak 3."
        },
        {
          heading: "Peta Pola Deret Bilangan & Huruf",
          body: "Uji berurutan: (1) Deret 1-larik (+, −, ×, ÷ konstan atau selang-seling seperti +3, ×2); (2) Deret bertingkat (cari beda tingkat 2 jika selisih pertama belum konstan); (3) Deret 2-larik / 3-larik (ciri: deret panjang ≥7 angka atau naik-turun → pisahkan suku ganjil 1,3,5... dan genap 2,4,6...); (4) Fibonacci (Uₙ = Uₙ₋₁ + Uₙ₋₂) serta pola khusus kuadrat (1,4,9,16,25...), kubik (1,8,27,64,125...), dan prima (2,3,5,7,11,13,17,19,23...)."
        }
      ],
      table: {
        headers: ["Kategori", "Ciri Visual / Pola", "Langkah Eksekusi < 30 Detik"],
        rows: [
          ["Ketidaksamaan Figural", "5 gambar sangat mirip beda arah", "Uji Rotasi vs Refleksi (cermin) atau hitung jumlah elemen/sisi"],
          ["Serial Figural", "4–5 kotak berubah bertahap", "Lacak 1 elemen kecil dulu (arah & langkah), langsung eliminasi opsi"],
          ["Matriks 3×3: Latin Square", "3 variasi bentuk/warna muncul di tiap baris", "Cari elemen yang belum muncul pada baris/kolom ke-3"],
          ["Matriks 3×3: Union / XOR", "Garis/titik bertambah atau berkurang di kolom 3", "Bandingkan kolom 1+2 → cek apakah tumpang tindih digabung (Union) atau dihapus (XOR)"],
          ["Deret Naik-Turun / Panjang", "Angka membesar-mengecil atau ≥7 suku", "Pecah jadi 2-larik (suku ganjil vs genap) atau 3-larik (loncat 2)"],
          ["Deret Melonjak Drastis", "Angka membesar sangat cepat", "Uji perkalian, pangkat (kuadrat/kubik), atau penjumlahan Fibonacci"]
        ]
      },
      tips: "Pada deret huruf, hafalkan jangkar posisi kelipatan 5: E=5, J=10, O=15, T=20, Y=25 (EJOTY) agar konversi huruf ke angka berlangsung dalam hitungan detik!"
    },

    // =========================================================================
    // TKP (4 MODUL)
    // =========================================================================
    {
      id: "tkp-layanan",
      subtest: "TKP",
      title: "Strategi Skor 5: Pelayanan Publik & Jejaring Kerja",
      badge: "Skor 5 TKP",
      summary:
        "Panduan mengenali indikator opsi bernilai 5 pada aspek Pelayanan Publik dan Jejaring Kerja serta membedakannya dari jebakan opsi bernilai 4, 3, maupun 1.",
      points: [
        {
          heading: "Prinsip Emas Pelayanan Publik (Skor 5)",
          body: "Indikator utama: keramahtamahan, kecepatan, ketepatan sesuai SOP, keadilan tanpa diskriminasi/nepotisme, transparansi biaya, dan orientasi solusi. Prioritaskan kelompok rentan (lansia, penyandang disabilitas, ibu hamil) sesuai mekanisme layanan prioritas, serta tangani keluhan warga dengan tenang, empatik, dan langsung memberi jalan keluar."
        },
        {
          heading: "Membedakan Opsi Skor 5 vs Jebakan Skor 4 & 3 (Pelayanan)",
          body: "Opsi Skor 5: bertindak langsung, solutif, ramah, sekaligus tetap taat SOP. Jebakan Skor 4: mau membantu tetapi langsung melimpahkan ke rekan/atasan padahal masih dalam kewenangannya, atau ramah namun belum memberi solusi konkret. Jebakan Skor 3: normatif/pasif (hanya menyuruh warga menunggu/membaca papan aturan). Skor 1–2: melanggar SOP demi kerabat, membentak, atau menerima uang terima kasih."
        },
        {
          heading: "Prinsip Emas Jejaring Kerja (Skor 5)",
          body: "Indikator utama: proaktif membangun relasi lintas unit/instansi, komunikasi terbuka, kolaborasi sinergis, berbagi informasi relevan (tanpa membocorkan rahasia jabatan), dan menghargai kontribusi seluruh mitra kerja demi target bersama."
        },
        {
          heading: "Jebakan Klasik Jejaring Kerja",
          body: "Hindari opsi individualis ('mengerjakan sendiri supaya lebih cepat dan sesuai standar saya') maupun opsi pasif ('menunggu unit lain menghubungi terlebih dahulu'). Pilih opsi yang aktif menginisiasi koordinasi, mendengar masukan, dan mencari solusi bersama saat terjadi gesekan tim."
        }
      ],
      table: {
        headers: ["Situasi Soal FR", "Ciri Opsi Skor 5", "Jebakan Skor 3–4 / Hindari"],
        rows: [
          [
            "Kerabat/teman minta didahulukan saat antrean padat",
            "Menolak santun & tegas, menjelaskan aturan antrean adil, tetap melayani sesuai nomor urut",
            "Diam-diam mendahulukan (Skor 1) atau menyuruh rekan lain melayani tanpa menegur (Skor 3–4)"
          ],
          [
            "Warga marah karena sistem layanan gangguan (down)",
            "Mendengar empatik, minta maaf, jelaskan transparan, tawarkan solusi alternatif (manual/prioritas) + koordinasi IT",
            "Hanya menyuruh menunggu sampai normal tanpa solusi (Skor 3) atau membela diri emosional (Skor 1)"
          ],
          [
            "Pemohon lansia/disabilitas bingung mengisi formulir digital",
            "Proaktif menghampiri, membantu pengisian dengan sabar sesuai alur prioritas tanpa melanggar ketentuan",
            "Menunjukkan petunjuk dari jauh saja (Skor 3) atau menyuruh keluarganya mengurus sendiri (Skor 2)"
          ],
          [
            "Rekan lintas divisi beda gaya kerja & terjadi salah paham",
            "Proaktif ajak komunikasi terbuka menyamakan persepsi & menyusun alur kolaborasi demi target bersama",
            "Mengerjakan bagian sendiri tanpa komunikasi (Skor 2) atau langsung lapor atasan tanpa diskusi dulu (Skor 3–4)"
          ],
          [
            "Diminta bergabung dalam proyek kolaborasi lintas instansi",
            "Antusias berkontribusi aktif, berbagi data relevan sesuai prosedur, dan membangun komunikasi rutin",
            "Ikut sebatas hadir rapat tanpa inisiatif (Skor 3) atau menolak karena takut beban kerja bertambah (Skor 1)"
          ]
        ]
      },
      tips: "Rumus cepat TKP Pelayanan & Jejaring: cari opsi yang memuat 3 unsur sekaligus → RAMAH/PROAKTIF + SOLUTIF LANGSUNG + SESUAI SOP."
    },
    {
      id: "tkp-sosbud",
      subtest: "TKP",
      title: "Strategi Skor 5: Sosial Budaya & Profesionalisme ASN",
      badge: "Skor 5 TKP",
      summary:
        "Pola pilihan skor tertinggi untuk kasus adaptabilitas daerah 3T, keberagaman budaya, integritas kerja, pengendalian emosi, dan komitmen target ASN.",
      points: [
        {
          heading: "Adaptabilitas Sosial Budaya & Penempatan Daerah 3T",
          body: "Saat ditugaskan di wilayah baru dengan bahasa, adat, dan kebiasaan berbeda, opsi skor 5 selalu menunjukkan sikap proaktif beradaptasi, belajar bahasa/kearifan lokal agar layanan lebih dekat ke warga, serta menghormati tradisi setempat selama tidak bertentangan dengan hukum dan SOP kedinasan."
        },
        {
          heading: "Empati & Inklusivitas Tanpa Melanggar SOP",
          body: "ASN wajib memperlakukan seluruh lapisan masyarakat setara tanpa memandang suku, agama, ras, atau status sosial. Jika terjadi gesekan budaya di lingkungan kerja/masyarakat, ambil peran sebagai penengah yang netral, objektif, dan mengajak dialog inklusif — jangan bersikap masa bodoh maupun ikut berpihak."
        },
        {
          heading: "Profesionalisme: Integritas, Target & Pemisahan Urusan Pribadi",
          body: "Profesionalisme menuntut ASN menuntaskan tugas sesuai target mutu & tenggat waktu, tegas menolak suap/gratifikasi, serta memisahkan kepentingan pribadi/keluarga dari tanggung jawab dinas secara bijak (mis. mengatur jadwal/koordinasi tim bila ada kondisi darurat keluarga tanpa menelantarkan pelayanan)."
        },
        {
          heading: "Pengendalian Emosi & Tanggung Jawab atas Kesalahan",
          body: "Saat dikritik keras di rapat atau diprovokasi rekan, opsi skor 5 mengendalikan emosi, menerima masukan secara terbuka, mengevaluasi diri, dan segera memperbaiki kinerja. Jika melakukan kesalahan, akui secara jujur tanpa menyalahkan pihak lain dan langsung susun langkah perbaikan."
        }
      ],
      table: {
        headers: ["Situasi Soal FR", "Ciri Opsi Skor 5", "Jebakan Skor 3–4 / Hindari"],
        rows: [
          [
            "Penempatan pertama di daerah 3T dengan adat berbeda",
            "Menerima tugas dengan semangat, proaktif mempelajari bahasa & kearifan lokal untuk mendukung pelayanan",
            "Hanya fokus kerja di kantor tanpa berbaur (Skor 3) atau minta mutasi secepatnya (Skor 1)"
          ],
          [
            "Tradisi setempat mengajak memberi bingkisan setelah pelayanan",
            "Menghargai niat baik secara santun, tetapi tegas menolak pemberian demi menjaga integritas & aturan antigratifikasi",
            "Menerima agar tidak menyinggung perasaan warga (Skor 1–2) atau menolak dengan nada kasar (Skor 3)"
          ],
          [
            "Gesekan antarkelompok berbeda latar budaya di lingkungan kerja",
            "Netral, mendengarkan kedua pihak, memfasilitasi dialog untuk mencari titik temu saling menghormati",
            "Menganggap itu bukan urusan sendiri (Skor 2) atau membela rekan yang sedaerah (Skor 1)"
          ],
          [
            "Mendapat kritik tajam dari atasan/rekan atas hasil kerja",
            "Tetap tenang, mengendalikan emosi, berterima kasih atas masukan, dan segera memperbaiki kekurangan",
            "Diam saja sambil kesal dalam hati (Skor 3) atau membalas menyalahkan rekan lain (Skor 1)"
          ],
          [
            "Tugas mendadak berbarengan dengan acara pribadi",
            "Memprioritaskan kewajiban kedinasan secara profesional sambil mengelola waktu/komunikasi keluarga dengan bijak",
            "Mengabaikan tugas kantor (Skor 1) atau mengerjakan asal-asalan agar cepat pulang (Skor 2)"
          ]
        ]
      },
      tips: "Jebakan halus di Profesionalisme: jangan pilih opsi 'sok heroik' yang mengambil alih wewenang unit lain tanpa koordinasi, atau melanggar SOP dengan alasan 'demi membantu warga'."
    },
    {
      id: "tkp-tik",
      subtest: "TKP",
      title: "Strategi Skor 5: TIK, Transformasi Digital & SPBE",
      badge: "Skor 5 TKP",
      summary:
        "Kunci menjawab soal aspek TIK terkait adopsi aplikasi SPBE, keamanan informasi/siber, kolaborasi digital, etika bermedia sosial, dan perlindungan data pribadi.",
      points: [
        {
          heading: "Adaptif terhadap Transformasi Digital & SPBE",
          body: "Pemerintah mendorong Sistem Pemerintahan Berbasis Elektronik (SPBE). Opsi skor 5 selalu antusias mempelajari aplikasi/sistem kerja baru secara mandiri maupun lewat pelatihan, segera menggunakannya untuk efisiensi layanan, dan aktif membantu rekan (terutama pegawai senior) yang masih kesulitan beradaptasi."
        },
        {
          heading: "Keamanan Informasi, Sandi & Pencegahan Phishing",
          body: "Jaga kerahasiaan akun, kata sandi, dan kode OTP — JANGAN pernah meminjamkan akun dinas kepada rekan meski dengan alasan membantu pekerjaan! Waspadai tautan phishing/lampiran mencurigakan, gunakan jaringan aman (hindari Wi-Fi publik tanpa proteksi untuk data dinas), dan segera laporkan insiden keamanan ke tim IT/CSIRT."
        },
        {
          heading: "Kolaborasi Digital & Efisiensi Alur Kerja",
          body: "Manfaatkan perangkat kolaborasi digital resmi instansi (penyimpanan awan resmi, e-Office, tanda tangan elektronik, rapat daring) untuk mempercepat koordinasi dan transparansi arsip, dengan tetap memastikan kendali akses dokumen."
        },
        {
          heading: "Perlindungan Data Pribadi (PDP) & Etika Digital",
          body: "Dokumen kependudukan (NIK, KK, data kesehatan/keuangan warga) bersifat rahasia. Opsi skor 5 tidak mengunggah/membagikan data warga ke grup pribadi atau media sosial, selalu memverifikasi kebenaran informasi sebelum membagikan, serta memanfaatkan kanal digital resmi instansi untuk edukasi publik."
        }
      ],
      table: {
        headers: ["Isu TIK di Soal FR", "Aksi Skor 5", "Opsi Jebakan (Skor Rendah)"],
        rows: [
          [
            "Peluncuran aplikasi layanan baru & rekan senior kesulitan",
            "Cepat menguasai sistem baru lalu proaktif membimbing/membuat panduan ringkas bagi rekan senior",
            "Menguasai sendiri tanpa membantu tim (Skor 4) atau tetap memakai cara manual (Skor 1–2)"
          ],
          [
            "Rekan meminta username & password akun dinas saat Anda cuti",
            "Menolak santun demi keamanan informasi & akuntabilitas; koordinasi atasan/IT untuk delegasi akses resmi",
            "Memberikan password sementara lalu menggantinya nanti (Skor 1–2 — melanggar keamanan informasi!)"
          ],
          [
            "Menerima email/tautan mencurigakan mengatasnamakan admin instansi",
            "Tidak mengklik tautan, memverifikasi ke saluran resmi, dan melaporkan ke tim IT/keamanan siber",
            "Langsung menghapus diam-diam tanpa melapor (Skor 3–4) atau mencoba membuka dulu (Skor 1)"
          ],
          [
            "Data NIK/dokumen warga diminta via grup chat pribadi",
            "Menolak pengiriman di kanal tidak resmi dan mengarahkan pemrosesan lewat sistem/saluran resmi berizin",
            "Mengirimkan demi pelayanan cepat (Skor 1–2 — melanggar perlindungan data pribadi)"
          ],
          [
            "Inisiatif mempercepat pelaporan rutin yang masih manual",
            "Mengusulkan & merancang otomatisasi/template digital resmi melalui koordinasi atasan dan tim IT",
            "Menunggu instruksi pusat tanpa inisiatif (Skor 3) atau memakai aplikasi pihak ketiga tak resmi (Skor 2)"
          ]
        ]
      },
      tips: "Pada aspek TIK, bedakan Skor 5 vs Skor 4 dari 2 hal: (1) membantu tim ikut adaptif, bukan pintar sendiri; (2) taat keamanan siber & perlindungan data pribadi tanpa kompromi."
    },
    {
      id: "tkp-antirad",
      subtest: "TKP",
      title: "Strategi Skor 5: Anti-Radikalisme & Wawasan Kebangsaan",
      badge: "Skor 5 TKP",
      summary:
        "Mengenali ciri paham radikal/eksklusivisme dan menerapkan alur respon skor 5 (verifikasi, persuasif-edukatif, lapor saluran resmi) tanpa apatis maupun main hakim sendiri.",
      points: [
        {
          heading: "Mengenali Ciri Indikasi Radikalisme & Eksklusivisme",
          body: "Indikasi paham radikal antara lain: sikap intoleran dan merasa kelompok sendiri paling benar (eksklusif), menolak konsensus dasar bangsa (Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika), menyebarkan hoaks/ujaran kebencian bernuansa SARA, serta membenarkan kekerasan atau pemaksaan kehendak."
        },
        {
          heading: "Alur 4 Langkah Respon Skor 5 (Cek–Persuasif–Edukasi–Lapor Resmi)",
          body: "(1) Tenang & Verifikasi: cek fakta terlebih dahulu, jangan ikut menyebarkan konten provokatif. (2) Persuasif & Edukatif: untuk paparan awal pada rekan/warga, ajak berdialog secara santun mengenai moderasi beragama, kode etik ASN, dan nilai kebangsaan. (3) Laporkan lewat Saluran Resmi: bila tetap berlanjut, terorganisasi, atau mengandung ajakan kekerasan/anti-NKRI, laporkan disertai bukti ke atasan langsung, Inspektorat/PPID, BKN/KemenPANRB, atau aparat berwenang (Polri/BNPT). (4) Aktif membangun ruang dialog kebangsaan yang sehat."
        },
        {
          heading: "Menghindari 2 Kutub Jebakan Skor Rendah (Skor 1–2)",
          body: "Kutub 1 — APATIS/PEMBIARAN ('itu hak pribadi selama pekerjaannya beres' atau langsung keluar grup tanpa tindakan apa pun). Kutub 2 — MAIN HAKIM SENDIRI/PERSEKUSI (memaki, mengucilkan secara kasar, atau memviralkan identitas rekan di media sosial di luar prosedur resmi). ASN harus tegas menjaga ideologi negara namun tetap mengedepankan hukum dan ketertiban."
        },
        {
          heading: "Peran Preventif ASN di Kantor & Masyarakat",
          body: "Menjadi teladan moderasi dan toleransi, aktif mengikuti kegiatan kebangsaan/literasi digital, serta berani menolak ajakan kajian atau komunitas tertutup yang mengarah pada intoleransi dengan cara yang tegas, bijak, dan berlandaskan Pancasila."
        }
      ],
      table: {
        headers: ["Skenario FR Anti-Radikalisme", "Respon Skor 5", "Respon Salah (Skor 1–2)"],
        rows: [
          [
            "Rekan rutin kirim konten intoleran/anti-Pancasila di grup kantor",
            "Verifikasi, ingatkan persuasif-edukatif secara personal soal kode etik ASN; jika berlanjut lapor resmi ke atasan disertai bukti",
            "Membiarkan saja (apatis) atau mempermalukan & memviralkan rekan di medsos (main hakim sendiri)"
          ],
          [
            "Tetangga/warga sekitar mengarah pada eksklusivisme & menolak kegiatan kebangsaan",
            "Tetap menjalin komunikasi santun, mengajak dialog inklusif bersama tokoh masyarakat/RT, serta berkoordinasi dengan pihak terkait bila mengarah ancaman",
            "Mengusir/mengucilkan warga secara sepihak atau acuh tak acuh terhadap lingkungan"
          ],
          [
            "Diajak mengikuti forum tertutup yang merendahkan Pancasila/kelompok lain",
            "Menolak dengan tegas dan santun berlandaskan komitmen Pancasila/NKRI, serta melaporkan jika terindikasi menyebarkan paham radikal",
            "Ikut saja demi menjaga pertemanan atau berdebat emosional sampai menimbulkan keributan"
          ],
          [
            "Menerima pesan berantai hoaks SARA yang memicu kebencian",
            "Tidak meneruskan pesan, melakukan cek fakta, lalu mengedukasi pengirim secara santun tentang literasi digital & dampak hoaks",
            "Ikut menyebarkan dengan embel-embel 'sekadar info' atau memaki pengirim di grup"
          ],
          [
            "Menemukan indikasi jaringan ajakan kekerasan/makar di lingkungan instansi",
            "Mengumpulkan bukti objektif secara hati-hati dan segera melaporkannya melalui saluran resmi (atasan/Inspektorat/aparat berwenang)",
            "Menangani sendiri secara konfrontatif tanpa prosedur atau menutup mata karena takut terlibat"
          ]
        ]
      },
      tips: "Kunci skor 5 Anti-Radikalisme: selalu seimbang antara TEGAS membela Pancasila/NKRI + PERSUASIF-EDUKATIF + PROSEDURAL (lapor saluran resmi bila perlu). Tolak opsi apatis maupun main hakim sendiri!"
    },
    {
      id: "twk-pembeda",
      subtest: "TWK",
      title: "Pembeda Halus TWK: Nasionalisme vs Bela Negara vs Integritas vs Pilar Negara",
      badge: "Anti Jebakan FR",
      summary: "Dalam FR SKD CPNS 2024–2025, peserta paling sering keliru membedakan keempat konsep ini karena studi kasusnya tampak beririsan.",
      points: [
        {
          heading: "Fokus Utama Nasionalisme (Identitas & Kepentingan Bangsa)",
          body: "Intinya adalah rasa memiliki, persatuan lintas suku/agama, serta mendahulukan kepentingan nasional di atas kepentingan pribadi/golongan dengan tetap menjaga jati diri bangsa (contoh: pakai produk lokal/TKDN, menolak etnosentrisme, menjadi perekat bangsa)."
        },
        {
          heading: "Fokus Utama Bela Negara (Kontribusi Aktif & Pertahanan Eksistensi)",
          body: "Intinya adalah aksi nyata menjaga kedaulatan, ketahanan, dan kelangsungan hidup negara melalui 5 nilai dasar Bela Negara (termasuk pengabdian sesuai profesi, ketahanan pangan/siber/energi, menangkal hoaks pemecah belah)."
        },
        {
          heading: "Fokus Utama Integritas (Kejujuran, Etika & Antikorupsi)",
          body: "Intinya adalah keselarasan pikiran, perkataan, dan perbuatan dengan norma hukum/etik birokrasi (contoh: tolak gratifikasi, lapor LHKPN, akuntabel walau tak diawasi, tolak konflik kepentingan & SPJ fiktif)."
        },
        {
          heading: "Fokus Utama Pilar Negara (Konstitusi & 4 Konsensus Dasar)",
          body: "Intinya adalah rujukan langsung pada Pancasila (butir sila 1–5), UUD NRI 1945 (pasal, amandemen, lembaga negara), NKRI (otonomi/kedaulatan wilayah), dan Bhinneka Tunggal Ika (prinsip pluralisme inklusif)."
        }
      ],
      table: {
        headers: ["Aspek TWK", "Pertanyaan Kunci Deteksi", "Contoh Kasus Khas FR"],
        rows: [
          ["Nasionalisme", "Apakah fokusnya persatuan, identitas bangsa, atau kepentingan publik di atas golongan?", "ASN memprioritaskan pembangunan desa terpencil daripada kampung halamannya sendiri"],
          ["Bela Negara", "Apakah fokusnya menjaga kedaulatan/ketahanan negara melalui aksi nyata profesi?", "Tim CSIRT/ASN melindungi server layanan publik dari serangan siber dan hoaks"],
          ["Integritas", "Apakah fokusnya kejujuran, kepatuhan aturan, dan penolakan korupsi/suap?", "Pejabat menolak fasilitas liburan dari vendor tender dan melapor ke UPG"],
          ["Pilar Negara", "Apakah soal menanyakan penerapan Sila tertentu, pasal UUD 1945, atau wewenang lembaga?", "Pembagian kewenangan DPR–MK–MPR pada Pasal 7B atau Sila ke-4 musyawarah"]
        ]
      },
      tips: "Baca kalimat pertanyaan terakhir terlebih dahulu! Kata 'pengabdian profesi/ketahanan/ancaman' → Bela Negara; 'jujur/konsisten/suap/etika' → Integritas; 'kepentingan bangsa/persatuan/identitas' → Nasionalisme; 'pasal/lembaga/sila' → Pilar Negara."
    },
    {
      id: "tiu-kecukupan",
      subtest: "TIU",
      title: "Strategi Tabel P–Q, Kecukupan Data & Penalaran Analitis Cepat",
      badge: "Hemat 30 Detik/Soal",
      summary: "Panduan sistematis menaklukkan soal Perbandingan Kuantitatif P vs Q dan Penalaran Analitis tanpa terjebak pengujian angka yang keliru.",
      points: [
        {
          heading: "Aturan Uji 3 Zona pada Perbandingan Kuantitatif (P vs Q)",
          body: "Jika variabel x/y hanya diketahui bilangan real tanpa batas positif/bulat, wajib uji 3 zona: bilangan negatif (mis. -2), pecahan di antara 0 dan 1 (mis. 1/2), dan bilangan > 1 (mis. 2). Jika tanda P vs Q berubah di antara zona uji, jawaban PASTI 'Hubungan P dan Q tidak dapat ditentukan'!"
        },
        {
          heading: "Trik Selisih (P − Q) & Pemfaktoran",
          body: "Untuk bentuk aljabar seperti P = x² − x³ dan Q = x³ − x⁴ pada 0 < x < 1, hitung P − Q = x²(1 − x) − x³(1 − x) = x²(1 − x)². Karena x² > 0 dan (1 − x)² > 0, maka P − Q > 0 sehingga PASTI P > Q tanpa substitusi berulang!"
        },
        {
          heading: "Tabel Data 5 Baris: Jangan Hitung Semua Secara Presisi!",
          body: "Saat mencari persentase kenaikan atau kecepatan tertinggi dari tabel 5 baris, lakukan estimasi cepat & eliminasi: misal 45/200 = 22,5% vs 40/160 = 1/4 = 25% langsung menang tanpa menghitung desimal panjang."
        },
        {
          heading: "Diagram Cepat Penalaran Analitis (Gunakan Kertas Coretan!)",
          body: "Gambar segera slot kotak [1][2][3][4][5] untuk urutan, atau lingkaran 6 titik untuk meja bundar. Kunci dulu syarat PALING PASTI (mis. 'A di ujung kiri' atau 'B tepat di depan C'), baru pasang syarat 'bersebelahan' dan 'tidak boleh berdekatan'."
        }
      ],
      table: {
        headers: ["Kondisi Variabel", "Uji Cepat Wajib", "Jebakan Umum Peserta"],
        rows: [
          ["a > b (tanpa syarat positif)", "Uji b > 0 dan b < 0", "Mengira ab selalu > b² (padahal jika b negatif, tanda berbalik!)"],
          ["0 < x < 1", "Uji x = 1/2", "Mengira x² > x (padahal untuk 0 < x < 1, justru x > x² > x³)"],
          ["x² = 16", "Ingat dua akar: x = +4 atau x = −4", "Lupa akar negatif sehingga mengira P = Q padahal tidak dapat ditentukan"],
          ["Meja bundar (6 kursi)", "Gambarkan lingkaran + titik berhadapan", "Tertukar arah kanan/kiri menghadap pusat meja"]
        ]
      },
      tips: "Manfaatkan tombol Kertas Coretan (pintasan K) untuk menggambar slot urutan atau lingkaran meja bundar—menghemat waktu dan menghilangkan salah baca syarat!"
    },
    {
      id: "tkp-jebakan",
      subtest: "TKP",
      title: "Bedah 10 Jebakan Klasik TKP (Membedakan Skor 4 vs Skor 5)",
      badge: "Target TKP ≥ 190",
      summary: "Perbedaan skor 4 dan skor 5 pada 45 soal TKP bisa membuat selisih 30–45 poin! Kuasai pola pembeda halus agar selalu mengunci poin 5.",
      points: [
        {
          heading: "Skor 5 = Tuntas + Solutif + Kolaboratif; Skor 4 = Baik tetapi Kurang Lengkap",
          body: "Opsi skor 4 biasanya sudah sopan dan sesuai aturan, namun hanya menyelesaikan separuh masalah (mis. meminta maaf tanpa menawarkan solusi konkret, atau belajar teknologi sendiri tanpa membantu rekan yang kesulitan)."
        },
        {
          heading: "Waspada Opsi 'Terlalu Baik tapi Melanggar SOP'",
          body: "Membantu warga mempercepat berkas di luar antrean atau memakai akun login milik sendiri untuk membantu rekan yang cuti tampak 'membantu', tetapi melanggar asas keadilan/keamanan informasi sehingga hanya bernilai skor 1–2!"
        },
        {
          heading: "Hindari Sikap 'Melempar ke Atasan' Terlalu Cepat",
          body: "Kecuali kasus berada di luar kewenangan penuh (mis. ancaman radikalisme terstruktur atau perubahan kebijakan strategis), ASN skor 5 selalu mengambil inisiatif penyelesaian awal sesuai kewenangannya terlebih dahulu."
        },
        {
          heading: "Cek Skala Prioritas: Kepentingan Publik > Instansi > Tim > Pribadi",
          body: "Pada dilema profesionalisme (urusan keluarga vs tugas mendesak, atau konflik antarteman), skor 5 selalu menjaga profesionalitas tugas sembari mengomunikasikan urusan personal secara bijak dan bertanggung jawab."
        }
      ],
      table: {
        headers: ["Ciri Opsi Skor 4 (Mengecoh)", "Ciri Opsi Skor 5 (ASN Ideal)"],
        rows: [
          ["Meminta maaf ramah lalu berjanji menghubungi nanti", "Tenang, minta maaf, langsung cek status saat itu juga + beri estimasi jelas"],
          ["Menguasai aplikasi baru dengan cepat secara mandiri", "Cepat menguasai aplikasi baru DAN proaktif mendampingi rekan/senior"],
          ["Menolak suap secara halus tanpa edukasi", "Menolak tegas & sopan, tegaskan layanan bebas pungutan, tetap layani prima"],
          ["Menyelesaikan bagian tugas sendiri lebih awal agar aman", "Menuntaskan tugas sendiri sekaligus berkoordinasi membantu hambatan tim"],
          ["Menghindari perdebatan saat melihat konten intoleran", "Verifikasi, edukasi persuasif soal etika ASN, dan lapor resmi bila berlanjut"]
        ]
      },
      tips: "Jika dua opsi sama-sama positif, tanyakan: 'Mana yang dampaknya paling luas (publik + tim + jangka panjang) sekaligus tetap patuh SOP?' Itulah skor 5!"
    }
  ],

  flashcards: [
    // =========================================================================
    // TWK FLASHCARDS (FC-01 .. FC-12)
    // =========================================================================
    {
      id: "FC-01",
      subtest: "TWK",
      topic: "UUD 1945 (Pasal 14)",
      front: "Pertimbangan lembaga mana yang diperhatikan Presiden saat memberi Grasi & Rehabilitasi vs Amnesti & Abolisi?",
      back: "Pasal 14(1): Grasi & Rehabilitasi memperhatikan pertimbangan MA. Pasal 14(2): Amnesti & Abolisi memperhatikan pertimbangan DPR. Trik hafal: GR-MA, AA-DPR."
    },
    {
      id: "FC-02",
      subtest: "TWK",
      topic: "UUD 1945 (Pasal 37)",
      front: "Bagaimana syarat usul, kuorum, dan persetujuan perubahan UUD 1945, serta bagian apa yang tidak dapat diubah?",
      back: "Usul min. 1/3 anggota MPR; sidang dihadiri min. 2/3 anggota MPR; putusan disetujui min. 50% + 1 dari seluruh anggota MPR. Pasal 37(5): bentuk Negara Kesatuan Republik Indonesia (dan Pembukaan) tidak dapat diubah. Mnemonic: 1/3 – 2/3 – 50%+1."
    },
    {
      id: "FC-03",
      subtest: "TWK",
      topic: "Lembaga Negara (Pasal 24A & 24C)",
      front: "Apa perbedaan kewenangan uji peraturan antara Mahkamah Agung (MA) dan Mahkamah Konstitusi (MK)?",
      back: "MK (Pasal 24C) menguji UU terhadap UUD 1945 (bersifat final). MA (Pasal 24A) menguji peraturan perundang-undangan di bawah UU (PP, Perpres, Perda) terhadap UU. Trik: MK = UU vs UUD; MA = di bawah UU vs UU."
    },
    {
      id: "FC-04",
      subtest: "TWK",
      topic: "UUD 1945 (Pasal 23 & 31)",
      front: "Apa yang terjadi jika RAPBN tidak disetujui DPR (Pasal 23), dan berapa minimal anggaran pendidikan (Pasal 31)?",
      back: "Pasal 23 ayat (3): Pemerintah menjalankan APBN tahun yang lalu. Pasal 31 ayat (4): Negara memprioritaskan anggaran pendidikan sekurang-kurangnya 20% dari APBN dan APBD."
    },
    {
      id: "FC-05",
      subtest: "TWK",
      topic: "Sejarah Perumusan Pancasila",
      front: "Sebutkan 3 tanggal penting tahun 1945: Hari Lahir Pancasila, Piagam Jakarta, dan Penetapan resmi UUD 1945 & Pancasila!",
      back: "1 Juni 1945: Pidato Soekarno di BPUPKI I (Hari Lahir Pancasila). 22 Juni 1945: Piagam Jakarta oleh Panitia Sembilan. 18 Agustus 1945: Sidang PPKI I menetapkan UUD 1945 & rumusan resmi Pancasila. Mnemonic: 1–22–18 (Jun–Jun–Ags '45)."
    },
    {
      id: "FC-06",
      subtest: "TWK",
      topic: "Pengamalan Pancasila",
      front: "Bagaimana cara membedakan kasus bantuan sosial yang termasuk Sila 2 vs Sila 5?",
      back: "Sila 2 (Kemanusiaan): empati darurat, HAM, donor darah, bantuan korban bencana alam (termasuk ke luar negeri). Sila 5 (Keadilan Sosial): pemberdayaan agar mandiri, gotong royong, menjaga fasilitas umum, hidup hemat, dan keseimbangan hak–kewajiban."
    },
    {
      id: "FC-07",
      subtest: "TWK",
      topic: "Nasionalisme & Penyimpangannya",
      front: "Apa perbedaan Chauvinisme, Etnosentrisme, dan Primordialisme?",
      back: "Chauvinisme: cinta tanah air berlebihan & merendahkan bangsa lain. Etnosentrisme: menilai budaya lain dengan standar budaya sendiri (merasa budaya sendiri paling unggul). Primordialisme: fanatisme pada identitas bawaan lahir (suku, ras, daerah, agama). Trik: Chauvin = Negara; Etno = Budaya; Primordial = Bawaan lahir."
    },
    {
      id: "FC-08",
      subtest: "TWK",
      topic: "Bela Negara",
      front: "Sebutkan 5 Nilai Dasar Bela Negara menurut UU No. 23 Tahun 2019!",
      back: "(1) Cinta tanah air, (2) Sadar berbangsa dan bernegara, (3) Setia pada Pancasila sebagai ideologi negara, (4) Rela berkorban untuk bangsa dan negara, (5) Kemampuan awal bela negara. Mnemonic: Ci-Sa-Se-Re-Ke."
    },
    {
      id: "FC-09",
      subtest: "TWK",
      topic: "Integritas & Antikorupsi KPK",
      front: "Sebutkan 9 Nilai Antikorupsi KPK dan batas waktu pelaporan gratifikasi!",
      back: "Jujur, Mandiri, Tanggung jawab, Berani, Sederhana, Peduli, Disiplin, Adil, Kerja keras (Mnemonic: JUMAT BERSEPEDA KK). Gratifikasi wajib dilaporkan ke KPK paling lambat 30 hari kerja sejak diterima (UU Tipikor Pasal 12B–12C)."
    },
    {
      id: "FC-10",
      subtest: "TWK",
      topic: "Core Values ASN",
      front: "Apa kepanjangan 7 Core Values ASN BerAKHLAK dan employer branding-nya?",
      back: "Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif. Employer branding ASN Indonesia: 'Bangga Melayani Bangsa' (SE MenPANRB No. 20/2021 & UU No. 20/2023 tentang ASN)."
    },
    {
      id: "FC-11",
      subtest: "TWK",
      topic: "Kata Baku KBBI / EYD V",
      front: "Pilih kata baku KBBI: apotik/apotek, praktek/praktik, resiko/risiko, antri/antre, kwitansi/kuitansi, sekedar/sekadar!",
      back: "Bentuk baku: apotek, praktik, risiko, antre, kuitansi, sekadar. Trik ingat vokal rawan terbalik: apotEk, praktIk, rIsiko, antrE, kUItansi, sekAdar."
    },
    {
      id: "FC-12",
      subtest: "TWK",
      topic: "Kaidah EYD V",
      front: "Kapan 'di' dipisah vs dirangkai, dan kapan unsur geografi ditulis dengan huruf kapital?",
      back: "'di' dipisah jika kata depan tempat (di kantor) dan dirangkai jika imbuhan pasif yang bisa diubah ke 'me-' (ditulis ↔ menulis). Unsur geografi kapital jika diikuti nama diri (Danau Toba), huruf kecil jika nama jenis/khas (jeruk bali, gula jawa) atau tanpa nama (di danau)."
    },

    // =========================================================================
    // TIU FLASHCARDS (FC-13 .. FC-24)
    // =========================================================================
    {
      id: "FC-13",
      subtest: "TIU",
      topic: "Pecahan Istimewa",
      front: "Sebutkan bentuk persen dan desimal dari 1/8, 3/8, 5/8, dan 7/8!",
      back: "1/8 = 12,5% (0,125); 3/8 = 37,5% (0,375); 5/8 = 62,5% (0,625); 7/8 = 87,5% (0,875). Trik: kelipatan ganjil dari 12,5% (12,5 – 37,5 – 62,5 – 87,5)."
    },
    {
      id: "FC-14",
      subtest: "TIU",
      topic: "Pecahan Istimewa",
      front: "Berapa nilai persen dari 1/6, 5/6, 1/9, dan 1/11?",
      back: "1/6 = 16,67%; 5/6 = 83,33%; 1/9 = 11,11%; 1/11 = 9,09%. Mnemonic: 1/9 pasangannya angka 11 (11,11%), 1/11 pasangannya angka 9 (9,09%) — saling tukar!"
    },
    {
      id: "FC-15",
      subtest: "TIU",
      topic: "Trik Aljabar & Persen",
      front: "Bagaimana cara hitung cepat 96² − 4² dan 16% dari 25 tanpa perkalian panjang?",
      back: "Pakai a² − b² = (a+b)(a−b): (96+4)(96−4) = 100 × 92 = 9.200. Pakai sifat komutatif persen: 16% × 25 = 25% × 16 = 1/4 × 16 = 4."
    },
    {
      id: "FC-16",
      subtest: "TIU",
      topic: "Perbandingan Proyek",
      front: "Apa rumus cepat mencari tambahan pekerja jika suatu proyek sempat terhenti di tengah jalan?",
      back: "Tambahan Pekerja = (Pekerja Awal × Hari Berhenti) / Sisa Hari setelah berhenti. Contoh: 12 pekerja, berhenti 5 hari, sisa 15 hari → (12 × 5) / 15 = 4 orang. Mnemonic: PaHa / SiHa."
    },
    {
      id: "FC-17",
      subtest: "TIU",
      topic: "Jarak, Kecepatan, Waktu",
      front: "Sebutkan rumus cepat waktu berpapasan (jam sama), menyusul, dan kecepatan rata-rata pergi–pulang!",
      back: "Berpapasan: t = S / (v₁ + v₂). Menyusul: t = ΔS / (v₂ − v₁) dengan ΔS = v₁ × Δt. Kecepatan rata-rata PP: v_rata = (2·v₁·v₂) / (v₁ + v₂). Mnemonic: Papasan TAMBAH (+), Susul KURANG (−)."
    },
    {
      id: "FC-18",
      subtest: "TIU",
      topic: "Aritmetika Sosial",
      front: "Berapa diskon efektif dari diskon beruntun 50% + 20% dan apa rumus umumnya?",
      back: "Rumus: D = d₁ + d₂ − (d₁ × d₂) / 100. Untuk 50% + 20%: 50 + 20 − (50×20)/100 = 70 − 10 = 60% (sehingga bayar 40%, bukan 30%). Mnemonic: Jumlahkan lalu kurangi hasil kali dibagi 100."
    },
    {
      id: "FC-19",
      subtest: "TIU",
      topic: "Statistika (Rata-Rata Gabungan)",
      front: "Bagaimana trik cepat mencari perbandingan jumlah anggota dua kelompok (n₁ : n₂) dari rata-rata gabungan?",
      back: "Gunakan selisih silang: n₁ : n₂ = |x̄₂ − x̄_gab| : |x̄_gab − x̄₁|. Contoh: x̄_pria = 70, x̄_wanita = 80, x̄_gab = 74 → P : W = |80−74| : |74−70| = 6 : 4 = 3 : 2."
    },
    {
      id: "FC-20",
      subtest: "TIU",
      topic: "Silogisme (Implikasi)",
      front: "Sebutkan kesimpulan sah Modus Ponens, Modus Tollens, dan bentuk Kontraposisi dari p → q!",
      back: "Ponens: (p → q, p) ⊢ q. Tollens: (p → q, ~q) ⊢ ~p. Kontraposisi: p → q ≡ ~q → ~p. Ingat: jika premis kedua hanya ~p atau q, TIDAK ada kesimpulan sah! Mnemonic: Balik & Negasikan = Kontraposisi."
    },
    {
      id: "FC-21",
      subtest: "TIU",
      topic: "Negasi & Kuantor",
      front: "Apa negasi (ingkaran) yang benar dari implikasi (p → q) dan pernyataan 'Semua ASN disiplin'?",
      back: "Negasi (p → q) adalah (p ∧ ~q) — p terjadi TETAPI q tidak terjadi. Negasi 'Semua ASN disiplin' adalah 'Ada/Sebagian ASN yang tidak disiplin' (BUKAN 'Semua ASN tidak disiplin')."
    },
    {
      id: "FC-22",
      subtest: "TIU",
      topic: "Analogi Kalimat",
      front: "Sebutkan 3 cek cepat agar tidak terjebak pada soal Analogi Kalimat FR CPNS!",
      back: "(1) Identifikasi hubungan makna inti (sebab–akibat, pelaku–alat–hasil, bagian–keseluruhan), (2) Samakan bentuk kalimat (aktif vs pasif), (3) Pastikan urutan unsur SPOK sejajar dan tidak tertukar. Mnemonic: Relasi – Aktif/Pasif – Urutan."
    },
    {
      id: "FC-23",
      subtest: "TIU",
      topic: "TIU Figural (Ketidaksamaan)",
      front: "Apa trik tercepat menemukan 1 gambar berbeda (odd-one-out) saat kelima gambar tampak identik?",
      back: "Uji Rotasi vs Refleksi (Pencerminan): 4 opsi biasanya adalah bangun identik yang hanya diputar (rotasi), sedangkan 1 opsi jawaban adalah hasil pencerminan sehingga orientasi kanan–kirinya terbalik."
    },
    {
      id: "FC-24",
      subtest: "TIU",
      topic: "Deret & Matriks Figural",
      front: "Kapan kita curiga deret bilangan berpola 2-larik, dan apa arti pola XOR pada matriks figural 3×3?",
      back: "Deret 2-larik dicirikan angka naik–turun atau deret panjang (≥7 suku) → pisahkan urutan ganjil (1,3,5...) dan genap (2,4,6...). Matriks XOR: gabungkan gambar 1 & 2, lalu hapus bagian yang tumpang tindih/sama untuk membentuk gambar 3."
    },

    // =========================================================================
    // TKP FLASHCARDS (FC-25 .. FC-36)
    // =========================================================================
    {
      id: "FC-25",
      subtest: "TKP",
      topic: "Pelayanan Publik",
      front: "Saat loket sangat padat dan seorang kerabat dekat meminta didahulukan, bagaimana sikap skor 5?",
      back: "Menolak secara santun dan tegas, menjelaskan bahwa antrean berlaku adil bagi seluruh masyarakat sesuai SOP, dan tetap melayaninya dengan ramah sesuai nomor urut. Mnemonic: Adil + Santun + Taat SOP."
    },
    {
      id: "FC-26",
      subtest: "TKP",
      topic: "Pelayanan Publik",
      front: "Warga marah karena sistem layanan sedang gangguan (down). Apa respon skor 5 yang tepat?",
      back: "Mendengarkan keluhan dengan tenang dan empatik, meminta maaf, menjelaskan kondisi secara transparan, serta menawarkan solusi alternatif (pencatatan manual/jadwal prioritas) sambil berkoordinasi dengan tim IT."
    },
    {
      id: "FC-27",
      subtest: "TKP",
      topic: "Jejaring Kerja",
      front: "Anda harus bekerja sama dengan unit lain yang berbeda gaya kerja dan sempat terjadi salah paham. Apa sikap skor 5?",
      back: "Proaktif mengajak komunikasi/koordinasi terbuka untuk menyamakan persepsi, menghargai sudut pandang unit lain, dan fokus menyusun langkah sinergis demi target bersama. Mnemonic: Proaktif + Komunikasi + Sinergi."
    },
    {
      id: "FC-28",
      subtest: "TKP",
      topic: "Jejaring Kerja",
      front: "Apa 2 jebakan klasik (skor 2–4) yang sering mengecoh peserta pada soal Jejaring Kerja?",
      back: "(1) Sikap individualis ('mengerjakan sendiri saja supaya lebih cepat selesai'), dan (2) Sikap pasif ('menunggu ajakan atau instruksi pihak lain'). Opsi skor 5 selalu proaktif berkolaborasi."
    },
    {
      id: "FC-29",
      subtest: "TKP",
      topic: "Sosial Budaya",
      front: "Anda ditempatkan sebagai ASN di daerah terpencil (3T) dengan bahasa dan adat sangat berbeda. Langkah skor 5?",
      back: "Menerima penempatan dengan antusias, proaktif mempelajari bahasa serta kearifan lokal agar mudah berkomunikasi dengan warga, dan menghormati tradisi setempat tanpa melanggar aturan kedinasan. Mnemonic: Adaptif + Hormati Lokal + Tetap SOP."
    },
    {
      id: "FC-30",
      subtest: "TKP",
      topic: "Sosial Budaya",
      front: "Terjadi gesekan antarkelompok masyarakat berbeda tradisi di wilayah kerja Anda. Bagaimana peran ASN skor 5?",
      back: "Bersikap netral dan objektif, mendengarkan semua pihak tanpa memihak, serta memfasilitasi dialog inklusif bersama tokoh setempat untuk mencari titik temu yang saling menghormati."
    },
    {
      id: "FC-31",
      subtest: "TKP",
      topic: "Profesionalisme",
      front: "Rekan kerja melontarkan kritik tajam terhadap laporan Anda di depan forum rapat. Respon skor 5?",
      back: "Mengendalikan emosi, menyimak substansi kritik dengan kepala dingin, berterima kasih atas masukan yang membangun, lalu segera mengevaluasi dan memperbaiki kekurangan laporan. Mnemonic: Kendali Diri + Terbuka + Perbaiki."
    },
    {
      id: "FC-32",
      subtest: "TKP",
      topic: "Profesionalisme",
      front: "Seorang pemohon menyodorkan 'uang terima kasih' agar berkasnya segera beres sebelum tenggat. Sikap skor 5?",
      back: "Menolak dengan tegas namun santun segala bentuk pemberian/gratifikasi, menegaskan bahwa pelayanan adalah kewajiban ASN tanpa pungutan di luar ketentuan, dan memproses berkas sesuai standar layanan."
    },
    {
      id: "FC-33",
      subtest: "TKP",
      topic: "TIK & SPBE",
      front: "Instansi meluncurkan aplikasi SPBE baru, tetapi beberapa rekan senior kesulitan mengoperasikannya. Aksi skor 5?",
      back: "Segera mempelajari dan menguasai aplikasi baru secara optimal, sekaligus proaktif membantu atau membimbing rekan senior agar seluruh tim dapat beradaptasi bersama. Mnemonic: Kuasai Dulu + Bantu Tim."
    },
    {
      id: "FC-34",
      subtest: "TKP",
      topic: "TIK (Keamanan Informasi)",
      front: "Rekan kerja meminta username dan password akun dinas Anda agar bisa membantu input data saat Anda cuti. Sikap skor 5?",
      back: "Menolak secara sopan demi keamanan informasi dan akuntabilitas akun pribadi, lalu berkoordinasi dengan atasan/tim IT untuk pengalihan tugas atau delegasi akses melalui akun resmi masing-masing."
    },
    {
      id: "FC-35",
      subtest: "TKP",
      topic: "Anti-Radikalisme",
      front: "Anda mendapati rekan kerja rutin membagikan konten intoleran/anti-Pancasila di grup WhatsApp kantor. Langkah skor 5?",
      back: "Tetap tenang dan verifikasi, lakukan pendekatan persuasif-edukatif secara personal mengenai kode etik ASN & wawasan kebangsaan; jika tetap berlanjut atau terstruktur, laporkan disertai bukti melalui saluran resmi/atasan. Mnemonic: Cek – Edukasi Persuasif – Lapor Resmi."
    },
    {
      id: "FC-36",
      subtest: "TKP",
      topic: "Anti-Radikalisme",
      front: "Sebutkan 2 kutub respon jebakan (skor 1–2) yang wajib dihindari pada soal Anti-Radikalisme!",
      back: "(1) Apatis / pembiaran ('tidak ikut campur selama pekerjaan saya tidak terganggu'), dan (2) Main hakim sendiri / persekusi (memaki, mengucilkan secara kasar, atau memviralkan di media sosial di luar prosedur resmi)."
    },
    // =========================================================================
    // TAMBAHAN FLASHCARDS TWK (FC-37 .. FC-44)
    // =========================================================================
    {
      id: "FC-37",
      subtest: "TWK",
      topic: "UUD 1945 (Pasal 37)",
      front: "Sebutkan syarat kuorum usul, sidang, dan putusan perubahan UUD 1945 menurut Pasal 37, serta apa yang TIDAK dapat diubah!",
      back: "Usul: minimal 1/3 anggota MPR. Sidang: dihadiri minimal 2/3 anggota MPR. Putusan: disetujui minimal 50% + 1 dari seluruh anggota MPR. Khusus bentuk Negara Kesatuan Republik Indonesia (NKRI) TIDAK dapat dilakukan perubahan (Pasal 37 ayat 5)."
    },
    {
      id: "FC-38",
      subtest: "TWK",
      topic: "UUD 1945 (Pasal 7A & 7B)",
      front: "Bagaimana alur konstitusional pemberhentian Presiden/Wapres dalam masa jabatannya?",
      back: "Usul DPR (didukung minimal 2/3 dari yang hadir, kuorum 2/3 anggota DPR) → MK wajib memeriksa & memutus paling lama 90 hari → jika MK memutus terbukti, DPR mengusulkan ke MPR → MPR memutus dalam 30 hari (kuorum 3/4, disetujui minimal 2/3 yang hadir)."
    },
    {
      id: "FC-39",
      subtest: "TWK",
      topic: "UUD 1945 (Pasal 20A)",
      front: "Sebutkan 3 hak DPR menurut Pasal 20A ayat (2) UUD 1945 beserta perbedaan fungsinya!",
      back: "(1) Hak Interpelasi: meminta keterangan kepada Pemerintah soal kebijakan penting/strategis. (2) Hak Angket: melakukan penyelidikan terhadap pelaksanaan UU/kebijakan yang diduga bertentangan dengan peraturan. (3) Hak Menyatakan Pendapat: menyatakan sikap atas kebijakan/kejadian luar biasa."
    },
    {
      id: "FC-40",
      subtest: "TWK",
      topic: "Sejarah & Pilar Negara",
      front: "Apa isi Deklarasi Djuanda (13 Desember 1957) dan dampaknya terhadap wilayah NKRI?",
      back: "Menyatakan laut di sekitar, di antara, dan yang menghubungkan pulau-pulau Indonesia merupakan bagian tak terpisahkan dari kedaulatan NKRI (Wawasan Nusantara). Prinsip negara kepulauan ini kemudian diakui internasional dalam UNCLOS 1982."
    },
    {
      id: "FC-41",
      subtest: "TWK",
      topic: "Integritas & UU Tipikor",
      front: "Berapa batas waktu pelaporan gratifikasi ke KPK dan ambang batas pembuktian terbalik menurut Pasal 12B UU No. 20/2001?",
      back: "Gratifikasi wajib dilaporkan ke KPK paling lambat 30 hari kerja sejak diterima agar pidana tidak berlaku. Untuk nilai ≥ Rp10.000.000,00, pembuktian bahwa itu bukan suap menjadi beban penerima (pembuktian terbalik); di bawah Rp10 juta, pembuktian oleh penuntut umum."
    },
    {
      id: "FC-42",
      subtest: "TWK",
      topic: "Otonomi Daerah (UU 23/2014)",
      front: "Sebutkan 6 urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan Pemerintah Pusat!",
      back: "(1) Politik luar negeri, (2) Pertahanan, (3) Keamanan, (4) Yustisi, (5) Moneter dan fiskal nasional, (6) Agama. Mnemonic: POL-PER-KE-YUS-MON-A."
    },
    {
      id: "FC-43",
      subtest: "TWK",
      topic: "EYD V (Morfologi K-T-S-P)",
      front: "Kapan huruf awal K, T, S, P luluh saat diberi awalan meN-, dan berikan contoh kata yang sering keluar di FR!",
      back: "K-T-S-P LULUH jika diikuti huruf VOKAL (kata dasar 1 konsonan di awal): sosialisasi → menyosialisasikan, taat → menaati, pengaruh → memengaruhi, pesona → memesona. TIDAK luluh jika gugus konsonan: kritik → mengkritik, praktik → mempraktikkan, syarat → mensyaratkan."
    },
    {
      id: "FC-44",
      subtest: "TWK",
      topic: "EYD V (Kalimat Efektif)",
      front: "Mengapa kalimat 'Bagi seluruh peserta CPNS diwajibkan membawa kartu ujian' tidak efektif, dan bagaimana perbaikannya?",
      back: "Tidak efektif karena subjeknya tertutup kata depan 'Bagi' sehingga kalimat kehilangan Subjek (hanya Keterangan + Predikat + Pelengkap). Perbaikan: hapus 'Bagi' → 'Seluruh peserta CPNS diwajibkan membawa kartu ujian.'"
    },
    // =========================================================================
    // TAMBAHAN FLASHCARDS TIU (FC-45 .. FC-52)
    // =========================================================================
    {
      id: "FC-45",
      subtest: "TIU",
      topic: "Pekerjaan Gabungan",
      front: "Jika A menyelesaikan pekerjaan dalam a hari dan B dalam b hari, berapa hari selesai jika bekerja bersama?",
      back: "Rumus cepat 2 orang: t = (a × b) / (a + b). Untuk 3 orang: 1/t = 1/a + 1/b + 1/c. Contoh: A = 6 hari, B = 3 hari → (6×3)/(6+3) = 18/9 = 2 hari."
    },
    {
      id: "FC-46",
      subtest: "TIU",
      topic: "Perbandingan 3 Variabel (O-S-W)",
      front: "Bagaimana rumus cepat perbandingan 3 variabel (Jumlah Pekerja, Waktu/Hari, dan Hasil/Output)?",
      back: "(O₁ × W₁) / S₁ = (O₂ × W₂) / S₂, dengan O = Orang/mesin (Subjek), W = Waktu, S = Sasaran/Output (yang dikerjakan ditaruh di bawah!). Contoh: 4 mesin × 3 jam / 120 botol = 6 mesin × 5 jam / x botol → x = 300 botol."
    },
    {
      id: "FC-47",
      subtest: "TIU",
      topic: "Perbandingan Kuantitatif",
      front: "Jika diketahui 0 < x < 1, urutkan dari terkecil ke terbesar: x, x², x³, √x!",
      back: "Urutan terkecil → terbesar: x³ < x² < x < √x! Contoh x = 1/4: x³ = 1/64, x² = 1/16, x = 1/4, √x = 1/2. Ingat: untuk bilangan pecahan di antara 0 dan 1, makin besar pangkatnya makin KECIL nilainya."
    },
    {
      id: "FC-48",
      subtest: "TIU",
      topic: "Silogisme (Hukum De Morgan)",
      front: "Tuliskan bentuk ekuivalen dari ~(p ∧ q), ~(p ∨ q), dan (p → q) dalam logika disjungsi!",
      back: "De Morgan: ~(p ∧ q) ≡ (~p ∨ ~q) dan ~(p ∨ q) ≡ (~p ∧ ~q). Ekuivalensi implikasi: (p → q) ≡ (~p ∨ q). Contoh: 'Jika hujan maka jalan licin' ≡ 'Tidak hujan atau jalan licin'."
    },
    {
      id: "FC-49",
      subtest: "TIU",
      topic: "Silogisme (Jebakan Fallacy)",
      front: "Diberikan 'Jika lulus SKD maka ikut SKB'. Jika premis 2 adalah 'Budi tidak lulus SKD' ATAU 'Budi ikut SKB', apa kesimpulannya?",
      back: "Keduanya TIDAK DAPAT DISIMPULKAN secara mutlak! (~p tidak selalu menghasilkan ~q, dan q tidak selalu berasal dari p). Hanya p (Ponens → q) dan ~q (Tollens → ~p) yang sah ditarik kesimpulannya."
    },
    {
      id: "FC-50",
      subtest: "TIU",
      topic: "Peluang & Kombinasi",
      front: "Kapan memakai Permutasi P(n,r) vs Kombinasi C(n,r) pada soal cerita TIU?",
      back: "Permutasi (urutan PENTING): jabatan berbeda (ketua–sekretaris–bendahara), peringkat juara, kode/PIN → P(n,r) = n!/(n−r)!. Kombinasi (urutan TIDAK penting): panitia/tim tanpa jabatan, jabat tangan, ambil bola acak → C(n,r) = n!/[r!(n−r)!]."
    },
    {
      id: "FC-51",
      subtest: "TIU",
      topic: "Deret Bilangan",
      front: "Sebutkan urutan 8 bilangan prima pertama dan trik mengenali deret kuadrat bergeser!",
      back: "Prima: 2, 3, 5, 7, 11, 13, 17, 19 (sering jadi pola selisih antar-suku!). Deret kuadrat bergeser: jika angka dekat 1, 4, 9, 16, 25, 36, 49, 64, 81, 100 (mis. 2, 5, 10, 17, 26 → n² + 1), langsung cek rumus n² ± k."
    },
    {
      id: "FC-52",
      subtest: "TIU",
      topic: "TIU Figural (Matriks 3×3)",
      front: "Sebutkan 4 pola utama yang paling sering muncul pada soal TIU Figural Matriks 3×3!",
      back: "(1) Latin-Square (tiap baris/kolom memuat 3 bentuk & 3 isi berbeda masing-masing 1 kali), (2) Superposisi/Union (Kolom 3 = gabungan Kolom 1 + 2), (3) Eliminasi/XOR (elemen di posisi sama saling hapus), (4) Progresi rotasi/jumlah tetap per baris atau kolom."
    },
    // =========================================================================
    // TAMBAHAN FLASHCARDS TKP (FC-53 .. FC-60)
    // =========================================================================
    {
      id: "FC-53",
      subtest: "TKP",
      topic: "Pelayanan Publik (Viral Medsos)",
      front: "Layanan unit Anda dikeluhkan dan viral di media sosial karena antrean panjang. Apa langkah skor 5?",
      back: "Tetap tenang dan tidak defensif, segera verifikasi fakta di lapangan, sampaikan klarifikasi serta permohonan maaf yang empatik lewat kanal resmi, dan lakukan perbaikan alur layanan/antrean secara nyata."
    },
    {
      id: "FC-54",
      subtest: "TKP",
      topic: "Pelayanan Publik (Kelompok Rentan)",
      front: "Bagaimana sikap skor 5 saat melayani warga disabilitas, lansia, atau ibu hamil di tengah antrean reguler padat?",
      back: "Segera memfasilitasi kenyamanan dan mengarahkan ke jalur/loket prioritas sesuai UU Pelayanan Publik, sambil mengomunikasikan aturan prioritas kelompok rentan secara santun kepada pemohon lain agar tercipta suasana tertib."
    },
    {
      id: "FC-55",
      subtest: "TKP",
      topic: "Jejaring Kerja (Konflik Lintas Unit)",
      front: "Unit mitra terlambat mengirim data padahal tenggat laporan nasional tinggal 2 hari lagi. Aksi skor 5?",
      back: "Segera menghubungi PIC unit mitra secara konstruktif tanpa menyalahkan, menanyakan kendala teknis yang dihadapi, menawarkan bantuan sinkronisasi format/tenaga, dan menyepakati jadwal penyerahan bertahap agar tenggat tercapai."
    },
    {
      id: "FC-56",
      subtest: "TKP",
      topic: "Sosial Budaya (Kearifan Lokal vs Program)",
      front: "Program sosialisasi instansi Anda ditolak sebagian warga desa karena dianggap tidak sejalan dengan tradisi setempat. Aksi skor 5?",
      back: "Menghormati pandangan warga, menggandeng tokoh adat/masyarakat untuk berdialog secara terbuka, serta menyesuaikan pendekatan komunikasi program dengan kearifan lokal tanpa mengurangi tujuan utama kebijakan."
    },
    {
      id: "FC-57",
      subtest: "TKP",
      topic: "TIK (Keamanan Data & AI)",
      front: "Anda ingin memakai alat AI generatif untuk mempercepat penyusunan draf ringkasan laporan berisi data pribadi warga (NIK/alamat). Sikap skor 5?",
      back: "Tidak memasukkan data rahasia atau data pribadi warga ke layanan AI publik (patuh UU PDP No. 27/2022), gunakan anonimisasi/draf umum saja atau sistem resmi terotorisasi instansi, lalu selalu verifikasi keakuratan hasilnya secara manual."
    },
    {
      id: "FC-58",
      subtest: "TKP",
      topic: "Profesionalisme (Dilema Perintah Atasan)",
      front: "Atasan meminta Anda segera menandatangani/meloloskan berkas yang belum melewati verifikasi teknis lengkap karena alasan mengejar target serapan. Aksi skor 5?",
      back: "Menyampaikan hasil pemeriksaan secara objektif dan sopan kepada atasan mengenai kekurangan berkas beserta risikonya, tetap mematuhi prosedur verifikasi, serta menawarkan percepatan lembur/pendampingan agar syarat dilengkapi secara sah."
    },
    {
      id: "FC-59",
      subtest: "TKP",
      topic: "Profesionalisme (Kesalahan Sendiri)",
      front: "Anda baru menyadari ada kekeliruan angka pada laporan tim yang sudah telanjur dikirim ke pimpinan. Langkah skor 5?",
      back: "Segera mengakui kekeliruan secara jujur tanpa menyalahkan rekan lain, menghitung ulang koreksi data secara akurat, lalu melapor ke pimpinan disertai draf revisi lengkap dan langkah pencegahan agar tidak terulang."
    },
    {
      id: "FC-60",
      subtest: "TKP",
      topic: "Anti-Radikalisme (Moderasi & Inklusivitas)",
      front: "Seorang rekan kerja yang sangat ahli secara teknis menolak bekerja satu tim dengan pegawai baru yang berbeda agama. Sikap skor 5?",
      back: "Menegaskan prinsip non-diskriminasi dan ASN sebagai perekat bangsa secara tenang dan persuasif, mengajak diskusi empat mata mengenai profesionalisme kerja, serta melapor ke atasan bila sikap intoleran tetap berlanjut dan mengganggu pelayanan."
    }
  ]
};
