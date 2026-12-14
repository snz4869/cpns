// Mesin Evaluasi & Pemahaman Materi SKD CPNS (22 Topik + Deteksi Sub-Pola Otomatis).
// Memberikan diagnosis jawaban personal, konsep inti/rumus umum agar peserta mampu menjawab
// variasi soal sejenis meski bentuknya berbeda, jebakan klasik, serta tautan ke Modul Materi & Lab Interaktif.
(function () {
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  // Peta dasar per topik (seluruh 22 topik resmi SKD CPNS)
  const TOPIC_GUIDES = {
    'TWK::Nasionalisme': {
      moduleId: 'twk-nasionalisme',
      moduleLabel: 'Nasionalisme, Bela Negara & Integritas',
      labMode: 'match',
      coreConcept:
        'Nasionalisme Indonesia berlandaskan Pancasila (nasionalisme luas/inklusif): mencintai bangsa sendiri sambil tetap menghormati bangsa lain dan mengutamakan kepentingan publik di atas kepentingan pribadi/golongan.',
      howToSolve: [
        'Identifikasi inti sikap dalam kasus: apakah inklusif (membangun persatuan & kepentingan umum) atau menyimpang (eksklusif/merendahkan pihak lain).',
        'Bedakan 4 istilah penyimpangan: Chauvinisme (mengagungkan bangsa sendiri & merendahkan bangsa lain), Etnosentrisme (menilai budaya lain dengan standar budaya sendiri), Primordialisme (fanatisme kaku pada asal suku/daerah), Separatisme (ingin memisahkan diri dari NKRI).',
        'Untuk soal sejarah pergerakan, fokus pada "perubahan strategi" (1908 Budi Utomo = organisasi modern; 1928 Sumpah Pemuda = identitas kebangsaan satu).'
      ],
      trap: 'Jangan tertukar antara Etnosentrisme (menilai suku/budaya lain lebih rendah di dalam negeri) dengan Chauvinisme (merendahkan bangsa/negara lain secara berlebihan).'
    },
    'TWK::Integritas': {
      moduleId: 'twk-nasionalisme',
      moduleLabel: 'Nasionalisme, Bela Negara & Integritas',
      labMode: 'match',
      coreConcept:
        'Integritas ASN adalah keselarasan antara perkataan, hati nurani, dan tindakan sesuai aturan. Mengacu 9 Nilai Integritas KPK (Inti: Jujur, Disiplin, Tanggung Jawab; Etos Kerja: Kerja Keras, Sederhana, Mandiri; Sikap: Adil, Berani, Peduli) serta pencegahan konflik kepentingan & gratifikasi.',
      howToSolve: [
        'Cek apakah tokoh menolak suap/gratifikasi, mengakui kekeliruan secara transparan, atau menegakkan aturan meski merugikan kerabat/atasan.',
        'Bedakan Gratifikasi (pemberian terkait jabatan, wajib lapor KPK maks. 30 hari kerja), Suap (ada kesepakatan transaksional), dan Pemerasan (pejabat memaksa meminta imbalan).',
        'Jika ditanya nilai KPK tertentu, cocokkan kata kunci: transparan/tidak manipulatif = Jujur; tahan tekanan = Mandiri/Berani; tidak pilih kasih = Adil.'
      ],
      trap: 'Opsi yang "menerima pemberian dulu lalu dibagikan ke tim/amal" tetap melanggar integritas — gratifikasi jabatan wajib ditolak atau dilaporkan ke UPG/KPK.'
    },
    'TWK::Bela Negara': {
      moduleId: 'twk-nasionalisme',
      moduleLabel: 'Nasionalisme, Bela Negara & Integritas',
      labMode: 'match',
      coreConcept:
        'Bela Negara (Pasal 27 ayat 3 & Pasal 30 UUD 1945) bukan hanya angkat senjata, melainkan sikap dan tindakan warga sesuai profesi menghadapi ancaman fisik maupun non-fisik (hoaks, serangan siber, korupsi, krisis ekonomi, degradasi budaya).',
      howToSolve: [
        'Kenali 5 Nilai Dasar Bela Negara: Cinta Tanah Air, Sadar Berbangsa & Bernegara, Setia pada Pancasila, Rela Berkorban untuk Bangsa, dan Kemampuan Awal Bela Negara.',
        'Jika konteksnya profesi sipil/ASN (melindungi data warga, melawan disinformasi, memakai produk dalam negeri, taat pajak), itu wujud Bela Negara Non-Fisik.',
        'Ingat sistem pertahanan RI: Sishankamrata (TNI & Polri = komponen utama; rakyat & sumber daya nasional = komponen cadangan/pendukung).'
      ],
      trap: 'Bela Negara berfokus pada "kesiapan menghadapi ancaman/menjaga kedaulatan & kepentingan negara lewat profesi", berbeda dengan Nasionalisme yang berfokus pada "rasa cinta & identitas kebangsaan".'
    },
    'TWK::Pilar Negara': {
      moduleId: 'twk-uud',
      moduleLabel: 'Pasal Kunci UUD 1945 & Pilar Negara',
      labMode: 'match',
      coreConcept:
        'Empat Pilar Kebangsaan meliputi Pancasila (Dasar Negara & Ideologi Terbuka), UUD NRI 1945 (Konstitusi & kewenangan lembaga negara), NKRI (bentuk negara final — Pasal 37 ayat 5), dan Bhinneka Tunggal Ika (persatuan dalam keberagaman).',
      howToSolve: [
        'Untuk soal pengamalan sila: baca tujuan utama tindakan — agama (Sila 1), empati/HAM universal (Sila 2), keutuhan bangsa/suku (Sila 3), musyawarah/keputusan bersama (Sila 4), keadilan hak-kewajiban/ekonomi/fasilitas umum (Sila 5).',
        'Untuk kewenangan lembaga UUD 1945, gunakan pasangan cepat: Grasi & Rehabilitasi → pertimbangan MA (Pasal 14(1)); Amnesti & Abolisi → pertimbangan DPR (Pasal 14(2)); Uji UU vs UUD → MK; Uji aturan di bawah UU → MA.',
        'Untuk perubahan UUD (Pasal 37): usul ≥ 1/3 MPR, hadir ≥ 2/3 MPR, setuju 50%+1 seluruh anggota MPR, dan bentuk NKRI tidak dapat diubah.'
      ],
      trap: 'Sering tertukar antara Sila 2 (kemanusiaan/HAM tanpa batas golongan) dan Sila 5 (keadilan sosial, pemerataan kesejahteraan, tidak boros, tertib hak-kewajiban).'
    },
    'TWK::Bahasa Indonesia': {
      moduleId: 'twk-bahasa',
      moduleLabel: 'EYD V, Kata Baku & Kalimat Efektif',
      labMode: 'baku',
      coreConcept:
        'TWK Bahasa Indonesia menguji penalaran kebahasaan sesuai EYD Edisi V & KBBI: kata baku, kaidah peluluhan awalan meN- (K-T-S-P), kalimat efektif (struktur S-P lengkap, hemat, paralel), ejaan kapital/tanda baca, serta ide pokok paragraf.',
      howToSolve: [
        'Hukum K-T-S-P: huruf awal K, T, S, P diikuti vokal LULUH saat diberi meN- (contoh: sosialisasi → menyosialisasikan, taat → menaati, pengaruh → memengaruhi). Jika diikuti konsonan/gugus konsonan (kr, pr, tr, st), TIDAK luluh (mengkritik, mempraktikkan).',
        'Kalimat Efektif wajib punya Subjek & Predikat jelas (hindari preposisi "Bagi/Dalam/Untuk" tepat di depan subjek) dan bebas pleonasme ("para hadirin sekalian", "sangat ... sekali").',
        'Untuk ide pokok paragraf, cari kalimat utama (umum) yang menaungi seluruh kalimat penjelas — bukan contoh rincian sempit.'
      ],
      trap: 'Perhatikan perbedaan "di-" sebagai awalan kata kerja (digabung: ditulis, diperiksa) vs "di" sebagai kata depan penunjuk tempat/arah (dipisah: di kantor, di atas).'
    },
    'TIU::Analogi Verbal': {
      moduleId: 'tiu-logika',
      moduleLabel: 'Hukum Silogisme & Analogi Kalimat',
      labMode: 'logic',
      coreConcept:
        'Analogi verbal menuntut konsistensi "jenis relasi" sekaligus "arah pasangan" (Kiri → Kanan). Kata-kata bisa berganti, tetapi jembatan kalimat penghubungnya harus persis sama.',
      howToSolve: [
        'Buat satu kalimat penghubung (jembatan relasi) yang spesifik dari Kata 1 ke Kata 2 (misal: "A adalah alat untuk B" atau "A merupakan sinonim dari B").',
        'Terapkan jembatan kalimat yang SAMA PERSIS dengan urutan identik pada setiap opsi A–E.',
        'Coret opsi yang arahnya terbalik (B → A) atau yang relasinya terlalu longgar/berbeda kategori (misal fungsi vs bahan baku).'
      ],
      trap: 'Pengecoh paling umum di CPNS adalah pasangan dengan relasi benar tetapi URUTAN TERBALIK (Kanan → Kiri).'
    },
    'TIU::Silogisme': {
      moduleId: 'tiu-logika',
      moduleLabel: 'Hukum Silogisme & Analogi Kalimat',
      labMode: 'logic',
      coreConcept:
        'Penarikan kesimpulan hanya boleh bergantung pada struktur logika premis yang diberikan (bukan asumsi dunia nyata). Tiga hukum utama: Modus Ponens (P→Q, P ⊢ Q), Modus Tollens (P→Q, ~Q ⊢ ~P), dan Silogisme Hipotetis (P→Q, Q→R ⊢ P→R).',
      howToSolve: [
        'Ubah setiap pernyataan ke bentuk simbolik (P → Q, ∀ semua, ∃ sebagian/ada) agar emosi/asumsi tidak ikut campur.',
        'Aturan kuantor: "Semua" + "Sebagian" selalu menyimpulkan "Sebagian" (tidak pernah "Semua"). Ingkaran dari "Semua P adalah Q" adalah "Ada/Sebagian P bukan Q".',
        'Ingat Hukum De Morgan untuk kontraposisi gabungan: ~(P ∧ Q) ≡ (~P ∨ ~Q) (kata hubung DAN berubah menjadi ATAU, dan sebaliknya).'
      ],
      trap: 'Waspadai 2 Fallacy (kesesatan logika): dari P → Q dan ~P TIDAK bisa disimpulkan ~Q; dan dari P → Q dan Q TIDAK bisa disimpulkan P.'
    },
    'TIU::Penalaran Analitis': {
      moduleId: 'tiu-kecukupan',
      moduleLabel: 'Tabel P–Q & Penalaran Analitis Cepat',
      labMode: 'logic',
      coreConcept:
        'Soal analitis (urutan antrean, posisi duduk melingkar, penjadwalan, pembagian tugas) diselesaikan dengan memetakan syarat menjadi diagram visual dari syarat yang paling mengunci (paling pasti) terlebih dahulu.',
      howToSolve: [
        'Gambar slot kosong (misal kotak 1–5 atau lingkaran) di Kertas Coretan (tombol K).',
        'Masukkan syarat mutlak/jangkar dulu (misal: "A di ujung kiri" atau "C tepat di urutan ke-3"), baru syarat relatif ("B tepat di sebelah D") dan syarat larangan ("E bukan di ujung").',
        'Begitu muncul kemungkinan tunggal atau dua cabang, langsung uji terhadap pertanyaan — tidak perlu melengkapi variabel yang tidak ditanyakan jika posisi target sudah terkunci.'
      ],
      trap: 'Hati-hati membedakan kata "di sebelah/bersebelahan" (bisa kiri atau kanan) dengan "tepat di kiri/kanan", serta "di antara" (tidak harus langsung menempel kecuali disebut tepat di antara).'
    },
    'TIU::Berhitung Cepat': {
      moduleId: 'tiu-pecahan',
      moduleLabel: 'Pecahan–Persen Istimewa & Hitung Cepat',
      labMode: 'frac',
      coreConcept:
        'Soal berhitung cepat CAT dirancang agar selesai tanpa perkalian panjang dengan memanfaatkan pemfaktoran aljabar, identitas kuadrat, dan konversi persen/desimal ke pecahan sederhana.',
      howToSolve: [
        'Cek pola aljabar lebih dulu sebelum menghitung kasar: a² − b² = (a+b)(a−b), a² ± 2ab + b² = (a±b)², dan sifat distributif ab ± ac = a(b ± c).',
        'Ubah persen/desimal istimewa ke pecahan: 12,5% = 1/8, 37,5% = 3/8, 62,5% = 5/8, 33,33% = 1/3, 66,67% = 2/3, 16,67% = 1/6, 0,25 = 1/4.',
        'Lakukan pencoretan pembilang-penyebut, lalu cek digit satuan atau taksiran cepat untuk mengonfirmasi jawaban di antara opsi A–E.'
      ],
      trap: 'Menghitung kuadrat bilangan ratusan secara manual (mis. 347²) menghabiskan > 90 detik dan rawan salah hitung; hampir selalu ada pola selisih kuadrat atau faktor persekutuan.'
    },
    'TIU::Deret Bilangan': {
      moduleId: 'tiu-figural',
      moduleLabel: 'Strategi TIU Figural & Deret Bilangan',
      labMode: 'frac',
      coreConcept:
        'Setiap deret CPNS mengikuti salah satu dari 5 pola inti: aritmetika satu/dua tingkat, geometri (rasio kali/bagi), dua/tiga larik berselang, Fibonacci (jumlah 2 suku sebelumnya), atau operasi campuran bergantian.',
      howToSolve: [
        'Langkah 1 (5 detik): Tulis selisih antar suku bersebelahan. Jika selisih belum tetap, cek selisih tingkat kedua (beda dari beda).',
        'Langkah 2: Jika angka naik-turun tidak beraturan, pisahkan menjadi 2 larik (suku ganjil 1-3-5-7 dan suku genap 2-4-6-8) atau 3 larik.',
        'Langkah 3: Jika angka melonjak sangat cepat, uji rasio perkalian, pangkat (n², n³), atau pola Fibonacci (uₙ = uₙ₋₁ + uₙ₋₂).'
      ],
      trap: 'Jangan terpaku mencari satu pola berurutan pada deret yang naik-turun; 40%+ soal deret FR CPNS menggunakan pola 2 larik berselang.'
    },
    'TIU::Perbandingan Kuantitatif': {
      moduleId: 'tiu-kecukupan',
      moduleLabel: 'Tabel P–Q & Penalaran Analitis Cepat',
      labMode: 'frac',
      coreConcept:
        'Soal perbandingan kuantitatif (termasuk Tabel P dan Q) menguji kemampuan membandingkan dua besaran secara aljabar dan mengenali kapan hubungan P dan Q dapat ditentukan atau bergantung pada nilai variabel.',
      howToSolve: [
        'Sederhanakan nilai P dan Q masing-masing ke bentuk paling ringkas (persen/pecahan/satuan sama) sebelum membandingkan.',
        'Jika terdapat variabel (x, y) tanpa batasan tanda, WAJIB uji dengan beberapa jenis angka: bilangan positif besar (2), pecahan (1/2), nol (0), dan negatif (−2).',
        'Bila hasil perbandingan berubah-ubah saat diuji nilai berbeda (kadang P > Q, kadang P < Q), maka jawabannya "Informasi tidak cukup / hubungan tidak dapat ditentukan".'
      ],
      trap: 'Menganggap x² selalu lebih besar dari x adalah jebakan klasik! Untuk 0 < x < 1 (misal x = 1/2), justru x² (1/4) < x (1/2).'
    },
    'TIU::Soal Cerita Numerik': {
      moduleId: 'tiu-rumus',
      moduleLabel: 'Rumus Cepat Soal Cerita Numerik',
      labMode: 'frac',
      coreConcept:
        'Soal cerita TIU pada dasarnya memetakan skenario sehari-hari ke 6 rumus dasar: Perbandingan Senilai/Berbalik Nilai, Jarak-Kecepatan-Waktu (s = v·t), Proyek Terhenti (Orang × Hari), Aritmetika Sosial (Untung/Rugi/Diskon), Rata-rata Gabungan, dan Himpunan/Peluang.',
      howToSolve: [
        'Tentukan jenis relasi variabel terlebih dulu: jika satu naik dan lainnya ikut naik → Senilai (kali silang); jika satu naik dan lainnya turun (pekerja vs waktu, kecepatan vs waktu) → Berbalik Nilai (kali lurus: A₁·B₁ = A₂·B₂).',
        'Untuk soal proyek terhenti: gunakan kekekalan beban kerja (Total = Pekerja × Hari awal = sudah dikerjakan + pekerja baru × sisa hari).',
        'Untuk berpapasan arah berlawanan, kecepatan DIJUMLAH (v₁ + v₂); untuk menyusul searah, kecepatan DIKURANG (v_cepat − v_lambat).'
      ],
      trap: 'Sering lupa mengonversi satuan (km/jam ke m/detik, menit ke jam, persen diskon bertingkat tidak dijumlah langsung: diskon 20% + 10% ≠ 30%, melainkan sisa 0,8 × 0,9 = 0,72 → diskon efektif 28%).'
    },
    'TIU::Figural Serial': {
      moduleId: 'tiu-figural',
      moduleLabel: 'Strategi TIU Figural & Deret Bilangan',
      labMode: 'logic',
      coreConcept:
        'Figural Serial melacak perubahan sistematis satu per satu elemen dari gambar ke-1 hingga ke-4 untuk memprediksi gambar ke-5. Jangan melihat gambar secara utuh sekaligus — pecah per elemen.',
      howToSolve: [
        'Lacak Elemen 1 (bangun utama): berapa derajat rotasinya tiap langkah (45°/90°/180° searah atau berlawanan jarum jam)?',
        'Lacak Elemen 2 (corak/isi): apakah bergantian 2 tahap (hitam-putih) atau siklus 3 tahap (kosong → arsir → hitam)?',
        'Lacak Elemen 3 (titik/garis kecil): berpindah berapa sudut/sisi tiap langkah? Eliminasi opsi A–E di setiap elemen agar ketemu cepat.'
      ],
      trap: 'Terburu-buru hanya melihat rotasi bangun utama tanpa memeriksa pergerakan titik kecil atau perubahan corak arsir yang sering menjadi pembeda antara 2 opsi terakhir.'
    },
    'TIU::Figural Analogi': {
      moduleId: 'tiu-figural',
      moduleLabel: 'Strategi TIU Figural & Deret Bilangan',
      labMode: 'logic',
      coreConcept:
        'Figural Analogi (A : B :: C : ?) mencari "aturan transformasi" dari gambar A menjadi gambar B, lalu menerapkan transformasi yang sama persis pada gambar C.',
      howToSolve: [
        'Daftarkan semua perubahan dari A → B: sudut rotasi, pencerminan (horizontal/vertikal), pertukaran warna/corak dalam-luar, atau penambahan/pengurangan sisi.',
        'Terapkan daftar perubahan tersebut satu per satu pada gambar C.',
        'Cocokkan hasil bayangan pada opsi A–E dan coret opsi yang hanya memenuhi sebagian transformasi.'
      ],
      trap: 'Tertukar antara rotasi 180° dengan pencerminan (refleksi) pada bangun asimetris seperti huruf L, F, Z, atau bendera.'
    },
    'TIU::Figural Ketidaksamaan': {
      moduleId: 'tiu-figural',
      moduleLabel: 'Strategi TIU Figural & Deret Bilangan',
      labMode: 'logic',
      coreConcept:
        'Figural Ketidaksamaan meminta menemukan 1 gambar yang menyimpang dari 4 gambar lain yang memiliki sifat identik (umumnya 4 gambar hasil rotasi murni 2D vs 1 gambar hasil pencerminan, atau perbedaan jumlah sisi/elemen/simetri).',
      howToSolve: [
        'Untuk bangun asimetris (L, F, Z, bendera, juring): bayangkan memutar bangun di atas kertas (tanpa membalik kertas). Perhatikan sisi mana bagian menonjol/titik berada terhadap arah ujung.',
        'Jika 4 gambar punya orientasi "kiri/kanan" yang sama saat diputar sejajar, maka 1 gambar yang terbalik (seperti cermin) adalah jawabannya.',
        'Bila bukan soal rotasi, hitung jumlah sisi, titik, segmen garis, atau kesamaan corak di antara 4 gambar.'
      ],
      trap: 'Gambar yang diputar 180° sering dikira berbeda padahal masih rotasi murni; selalu bandingkan posisi relatif "kepala → ekor → arah belok kiri/kanan".'
    },
    'TIU::Figural Matriks 3x3': {
      moduleId: 'tiu-figural',
      moduleLabel: 'Strategi TIU Figural & Deret Bilangan',
      labMode: 'logic',
      coreConcept:
        'Matriks 3×3 biasanya mengikuti pola distribusi baris/kolom (Latin-Square: setiap bentuk & corak muncul tepat 1 kali per baris dan kolom), pola rotasi/penambahan bertahap kiri→kanan, atau operasi gabungan (XOR / superimposisi kotak 1 + kotak 2 = kotak 3).',
      howToSolve: [
        'Periksa Baris 1 dan Baris 2 dulu: apakah jenis bentuk dan corak hanya bergiliran tepat 1 kali per baris (Latin-Square)?',
        'Jika iya, langsung cek bentuk apa dan corak apa yang belum muncul pada Baris 3 (konfirmasi lewat Kolom 3).',
        'Jika jumlah garis/titik berubah, cek apakah Kotak 3 = gabungan Kotak 1 & 2, atau selisih (bagian yang sama saling menghilangkan).'
      ],
      trap: 'Hanya memeriksa pola baris tanpa mengecek kolom — verifikasi silang baris ke-3 dan kolom ke-3 memastikan jawaban 100% akurat.'
    },
    'TKP::Pelayanan Publik': {
      moduleId: 'tkp-layanan',
      moduleLabel: 'Strategi Skor 5: Pelayanan Publik & Jejaring',
      labMode: 'tkp',
      coreConcept:
        'Aspek Pelayanan Publik menilai orientasi ASN pada kemudahan, keramahan, kecepatan, inklusivitas (prioritas kelompok rentan), transparansi, dan penyelesaian tuntas bagi masyarakat tanpa melanggar SOP.',
      howToSolve: [
        'Cari opsi Skor 5 yang menggabungkan: empati/tenang + tindakan solusi konkret saat itu juga + tetap patuh SOP & transparan.',
        'Bedakan Skor 5 vs Skor 4: Skor 4 biasanya ramah/sopan tapi masih menunda, sekadar mencatat, atau kurang proaktif menuntaskan di tempat.',
        'Singkirkan opsi yang menyalahkan sistem/warga (defensif), melempar ke atasan tanpa upaya awal, atau melanggar SOP demi kasihan.'
      ],
      trap: 'Opsi yang "langsung meloloskan/melanggar aturan demi membantu warga" justru skor rendah (1–2), karena pelayanan prima wajib tetap dalam koridor SOP dan bebas gratifikasi.'
    },
    'TKP::Jejaring Kerja': {
      moduleId: 'tkp-layanan',
      moduleLabel: 'Strategi Skor 5: Pelayanan Publik & Jejaring',
      labMode: 'tkp',
      coreConcept:
        'Jejaring Kerja mengukur kemampuan ASN membangun komunikasi konstruktif, kolaborasi lintas unit/instansi, berbagi informasi relevan, dan menengahi perbedaan demi target bersama.',
      howToSolve: [
        'Pilih opsi yang mengedepankan komunikasi terbuka dua arah, koordinasi proaktif mencari akar kendala mitra, dan solusi win-win.',
        'Bedakan Skor 5 vs Skor 4: Skor 5 aktif menjembatani/berkolaborasi langsung; Skor 4 hanya mengirim surat/imbauan normatif searah tanpa dialog.',
        'Hindari opsi bekerja sendiri secara eksklusif (ego sektoral) atau langsung melaporkan/menyalahkan mitra tanpa koordinasi dulu.'
      ],
      trap: 'Bersikap formal-administratif (langsung bersurat dengan tembusan pimpinan tanpa menghubungi PIC terlebih dahulu) biasanya hanya bernilai 3–4, bukan 5.'
    },
    'TKP::Sosial Budaya': {
      moduleId: 'tkp-sosbud',
      moduleLabel: 'Strategi Skor 5: Sosial Budaya & Profesionalisme',
      labMode: 'tkp',
      coreConcept:
        'Sosial Budaya menilai kepekaan ASN terhadap keberagaman suku, agama, adat, dan kondisi sosial masyarakat, serta kemampuan beradaptasi sebagai perekat bangsa tanpa diskriminasi.',
      howToSolve: [
        'Cari tindakan yang menghormati kearifan lokal/adat setempat, membangun dialog inklusif (melibatkan tokoh setempat), dan tetap menjalankan misi layanan publik secara adil.',
        'Bedakan Skor 5 vs Skor 4: Skor 5 aktif beradaptasi & menjalin dialog harmonis; Skor 4 sekadar tidak mengganggu/bersikap pasif menghindar.',
        'Eliminasi opsi yang memaksakan standar sendiri, merendahkan tradisi setempat, atau memihak satu kelompok.'
      ],
      trap: 'Menghindari interaksi budaya agar "aman dari konflik" bukan skor 5 — ASN dituntut aktif menjadi jembatan persatuan dan adaptif di lingkungan majemuk.'
    },
    'TKP::TIK': {
      moduleId: 'tkp-tik',
      moduleLabel: 'Strategi Skor 5: TIK, Transformasi Digital & SPBE',
      labMode: 'tkp',
      coreConcept:
        'Aspek TIK menguji adaptivitas ASN terhadap digitalisasi/SPBE, efisiensi kerja berbasis teknologi, kemauan belajar & membimbing rekan, sekaligus disiplin menjaga keamanan informasi (UU PDP, anti-phishing, data rahasia).',
      howToSolve: [
        'Untuk adopsi sistem baru: Skor 5 = cepat menguasai + proaktif mendampingi rekan/membuat panduan agar tim ikut lancar.',
        'Untuk keamanan data/privasi (NIK, dokumen rahasia, AI publik): Skor 5 = tegas melindungi data sesuai UU PDP sekaligus memberi alternatif pengolahan yang aman dan efisien.',
        'Hindari sikap menolak teknologi (kembali ke cara manual sepenuhnya) maupun asal memakai aplikasi publik tanpa memperhatikan keamanan data.'
      ],
      trap: 'Menguasai aplikasi baru sendiri lalu hanya menunggu rekan bertanya biasanya Skor 4; inisiatif kolektif membimbing tim bernilai Skor 5.'
    },
    'TKP::Profesionalisme': {
      moduleId: 'tkp-sosbud',
      moduleLabel: 'Strategi Skor 5: Sosial Budaya & Profesionalisme',
      labMode: 'tkp',
      coreConcept:
        'Profesionalisme menilai akuntabilitas, integritas, ketuntasan kerja sesuai target/tenggat, pengendalian diri di bawah tekanan, serta pemisahan tegas antara urusan pribadi dan tanggung jawab dinas.',
      howToSolve: [
        'Saat terjadi kesalahan: Skor 5 = jujur mengakui, segera menghitung/memperbaiki secara akurat, melapor transparan, dan menyiapkan pencegahan agar tidak terulang.',
        'Saat beban kerja tinggi/konflik jadwal: Skor 5 = memetakan skala prioritas secara objektif, berkomunikasi jelas dengan pimpinan/tim, dan menuntaskan tepat mutu.',
        'Singkirkan opsi menyembunyikan kesalahan, menyalahkan rekan, atau menunda pekerjaan tanpa rencana.'
      ],
      trap: 'Memperbaiki kesalahan diam-diam tanpa melapor ke pimpinan (jika laporan telanjur dikirim) mengurangi nilai akuntabilitas sehingga biasanya hanya Skor 3–4.'
    },
    'TKP::Anti-Radikalisme': {
      moduleId: 'tkp-antirad',
      moduleLabel: 'Strategi Skor 5: Anti-Radikalisme & Wawasan Kebangsaan',
      labMode: 'tkp',
      coreConcept:
        'Anti-Radikalisme menilai keteguhan ASN pada Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika dalam mencegah paham intoleran, ekstremisme, ujaran kebencian, dan hoaks provokatif secara persuasif-edukatif sekaligus prosedural.',
      howToSolve: [
        'Cari urutan tindakan Skor 5: verifikasi fakta/tabayyun → pendekatan dialog persuasif-edukatif (mengingatkan kode etik ASN & wawasan kebangsaan) → eskalasi/lapor lewat saluran resmi disertai bukti bila berlanjut.',
        'Bedakan Skor 5 vs Skor 4: Skor 4 hanya mengimbau umum atau diam-diam keluar grup tanpa menyentuh akar persoalan; Skor 5 berani bertindak edukatif sekaligus patuh jalur resmi.',
        'Singkirkan reaksi emosional/menghakimi di ruang publik, membiarkan (apatis), atau ikut menyebarkan konten belum terverifikasi.'
      ],
      trap: 'Langsung mempermalukan rekan di forum umum tanpa verifikasi dapat memicu polarisasi; pendekatan personal-edukatif plus jalur pelaporan resmi adalah standar Skor 5.'
    }
  };

  // Deteksi sub-pola spesifik berdasarkan teks soal agar penjelasan konsep jauh lebih tajam & relevan
  function detectSubPattern(q) {
    const text = `${q.question || ''} ${q.explanation || ''}`.toLowerCase();
    const sub = q.subtest;
    const topic = q.topic;

    if (sub === 'TWK' && topic === 'Bahasa Indonesia') {
      if (text.includes('luluh') || text.includes('men-') || text.includes('k-t-s-p') || text.includes('gugus konsonan')) {
        return 'Sub-Pola Terdeteksi: Kaidah Peluluhan Awalan meN- (K-T-S-P). Fonem /k/, /t/, /s/, /p/ diikuti vokal PASTI luluh (contoh: sosialisasi → menyosialisasikan), sedangkan gugus konsonan (kr, pr, tr, st) TIDAK luluh (contoh: kritik → mengkritik).';
      }
      if (text.includes('baku') || text.includes('kbbi')) {
        return 'Sub-Pola Terdeteksi: Kata Baku KBBI. Latih pengenalan pola serapan: akhiran -itas pakai "v" (efektivitas, aktivitas), -sis bukan -sa (analisis, hipotesis), "z" bukan "j" (izin, ijazah), dan tanpa huruf "h" berlebih (silakan, utang).';
      }
      if (text.includes('efektif') || text.includes('pleonasme') || text.includes('subjek')) {
        return 'Sub-Pola Terdeteksi: Kalimat Efektif. Cek 4 syarat: (1) S & P lengkap tanpa kata depan di depan subjek, (2) hemat kata (tanpa pleonasme), (3) paralel/sejajar imbuhan, dan (4) logis tidak bermakna ganda.';
      }
      if (text.includes('kapital') || text.includes('miring') || text.includes('tanda baca') || text.includes('eyd')) {
        return 'Sub-Pola Terdeteksi: Ejaan EYD Edisi V. Huruf kapital dipakai untuk nama diri/geografi yang diikuti nama (Gunung Merapi, bukan "pergi ke gunung"), gelar diikuti nama, dan judul buku kecuali kata tugas di tengah.';
      }
    }

    if (sub === 'TWK' && topic === 'Pilar Negara') {
      if (text.includes('pasal ')) {
        return 'Sub-Pola Terdeteksi: Pasal Kunci UUD NRI 1945. Kunci hafalan cepat: Pasal 14(1) Grasi–Rehabilitasi (MA), 14(2) Amnesti–Abolisi (DPR), 22 Perppu, 23E BPK, 24A MA (uji aturan bawah UU), 24C MK (uji UU vs UUD), 27(3) & 30 Bela Negara, 31(4) 20% pendidikan, 37(5) NKRI tidak diubah.';
      }
      if (text.includes('sila')) {
        return 'Sub-Pola Terdeteksi: Pengamalan Sila Pancasila. Fokus pada "tujuan akhir tindakan": ibadah/agama → Sila 1; kemanusiaan/HAM/empati → Sila 2; persatuan bangsa/suku → Sila 3; musyawarah/keputusan bersama → Sila 4; keadilan hak-kewajiban/ekonomi → Sila 5.';
      }
    }

    if (sub === 'TIU' && topic === 'Berhitung Cepat') {
      if (text.includes('²') || text.includes('kuadrat')) {
        return 'Sub-Pola Terdeteksi: Identitas Kuadrat Aljabar. Gunakan a² − b² = (a + b)(a − b) atau a² ± 2ab + b² = (a ± b)² agar angka ratusan langsung menyederhana tanpa dihitung manual.';
      }
      if (text.includes('distributif') || text.includes('faktorkan')) {
        return 'Sub-Pola Terdeteksi: Sifat Distributif (Pemfaktoran). Kelompokkan angka yang muncul berulang: a·c + b·c = (a + b)·c — biasanya (a + b) membentuk bilangan bulat cantik seperti 100 atau 1.000.';
      }
      if (text.includes('%') || text.includes('persen')) {
        return 'Sub-Pola Terdeteksi: Persen & Pecahan Istimewa. Hafalkan 1/8=12,5%, 3/8=37,5%, 5/8=62,5%, 7/8=87,5%, 1/3=33,33%, 2/3=66,67%, 1/6=16,67% agar perkalian persen cukup memakai pembagian sederhana.';
      }
    }

    if (sub === 'TIU' && topic === 'Silogisme') {
      if (text.includes('tollens') || text.includes('~q') || text.includes('~r')) {
        return 'Sub-Pola Terdeteksi: Modus Tollens / Rantai Implikasi. Jika P → Q → R dan fakta menyatakan ~R (ingkaran akibat), maka kesimpulan yang PASTI sah adalah ~P (ingkaran sebab awal).';
      }
      if (text.includes('negasi') || text.includes('ingkaran') || text.includes('morgan')) {
        return 'Sub-Pola Terdeteksi: Negasi & Hukum De Morgan. Negasi "Semua P adalah Q" = "Ada/Sebagian P bukan Q". Negasi (P DAN Q) = (~P ATAU ~Q).';
      }
      if (text.includes('fallacy') || text.includes('tidak dapat disimpulkan')) {
        return 'Sub-Pola Terdeteksi: Deteksi Kesesatan Logika (Fallacy). Dari (P → Q) saja, mengetahui (~P) maupun (Q) TIDAK cukup untuk menarik kesimpulan pasti.';
      }
    }

    if (sub === 'TIU' && topic === 'Deret Bilangan') {
      if (text.includes('larik') || text.includes('berselang')) {
        return 'Sub-Pola Terdeteksi: Deret 2/3 Larik Berselang. Pisahkan suku posisi ganjil (1, 3, 5, ...) dan posisi genap (2, 4, 6, ...), lalu hitung beda/rasio masing-masing larik secara terpisah.';
      }
      if (text.includes('bertingkat') || text.includes('tingkat')) {
        return 'Sub-Pola Terdeteksi: Deret Bertingkat. Catat selisih pertama antar suku, lalu cari pola pada barisan selisihnya (misal +2, +4, +6, +8 atau ×2 tiap langkah).';
      }
    }

    if (sub === 'TIU' && topic === 'Soal Cerita Numerik') {
      if (text.includes('berbalik nilai') || text.includes('pekerja') || text.includes('hari') || text.includes('terhenti')) {
        return 'Sub-Pola Terdeteksi: Perbandingan Berbalik Nilai / Beban Kerja. Gunakan rumus konstan (Pekerja × Hari = Total Beban). Jika proyek terhenti, hitung sisa beban lalu bagi dengan sisa hari.';
      }
      if (text.includes('kecepatan') || text.includes('km/jam') || text.includes('berpapasan') || text.includes('menyusul')) {
        return 'Sub-Pola Terdeteksi: Jarak–Kecepatan–Waktu (s = v × t). Arah berlawanan (berpapasan): t = s / (v₁ + v₂). Searah (menyusul): t = Δs / (v_cepat − v_lambat).';
      }
      if (text.includes('diskon') || text.includes('untung') || text.includes('rugi') || text.includes('laba')) {
        return 'Sub-Pola Terdeteksi: Aritmetika Sosial. Harga Jual = Harga Beli × (1 ± %untung/rugi). Diskon bertingkat d₁ lalu d₂ → harga bayar = Harga Awal × (1 − d₁) × (1 − d₂).';
      }
    }

    if (sub === 'TIU' && topic === 'Figural Matriks 3x3' && text.includes('latin')) {
      return 'Sub-Pola Terdeteksi: Matriks Latin-Square 3×3. Tiap baris dan tiap kolom memuat 3 bentuk dan 3 corak tepat satu kali — cukup eliminasi bentuk & corak yang sudah ada di baris ke-3.';
    }

    return null;
  }

  // Diagnosis personal berdasarkan jawaban user vs kunci / spektrum skor TKP
  function buildUserDiagnosis(q, userAns, secSpent) {
    const isEmpty = userAns === null || userAns === undefined;
    const slowTip = secSpent > 60
      ? ` Waktu pengerjaan pada soal ini ${Math.round(secSpent)} detik (melewati target ideal ≤ 54 detik/soal) — pelajari pola cepat di bawah agar lebih efisien.`
      : '';

    if (q.subtest === 'TKP') {
      const bestIdx = q.scores.indexOf(5);
      const bestLetter = LETTERS[bestIdx];
      const rankOrder = q.scores
        .map((sc, idx) => ({ sc, letter: LETTERS[idx] }))
        .sort((a, b) => b.sc - a.sc)
        .map((x) => `${x.letter} (${x.sc})`)
        .join(' > ');

      if (isEmpty) {
        return {
          status: 'empty',
          headline: `Belum dijawab (0 poin) · Pilihan terbaik: Opsi ${bestLetter} (5 poin)`,
          detail: `Di TKP tidak ada pengurangan nilai (skor 1–5), jadi jangan pernah mengosongkan soal TKP. Urutan bobot opsi: ${rankOrder}.${slowTip}`
        };
      }
      const userPts = q.scores[userAns] || 0;
      const userLetter = LETTERS[userAns];
      if (userPts === 5) {
        return {
          status: 'best',
          headline: `Tepat sasaran — Opsi ${userLetter} meraih nilai maksimal (5 poin)`,
          detail: `Pilihan Anda sudah mencerminkan tindakan paling proaktif, tuntas, dan selaras nilai ASN BerAKHLAK pada aspek ${q.topic}. Urutan skor opsi: ${rankOrder}.${slowTip}`
        };
      }
      if (userPts === 4) {
        return {
          status: 'close',
          headline: `Hampir maksimal — Opsi ${userLetter} (4 poin) vs Opsi ${bestLetter} (5 poin)`,
          detail: `Opsi ${userLetter} sudah positif dan sesuai etika, namun Opsi ${bestLetter} lebih unggul karena lebih proaktif, langsung menuntaskan akar masalah, atau berdampak lebih luas bagi tim/publik. Bandingkan keduanya pada pembahasan di bawah. Urutan skor: ${rankOrder}.${slowTip}`
        };
      }
      return {
        status: 'wrong',
        headline: `Perlu evaluasi — Opsi ${userLetter} (${userPts} poin) vs Opsi ${bestLetter} (5 poin)`,
        detail: `Opsi ${userLetter} masih cenderung pasif, defensif, kurang solutif, atau belum sesuai standar pelayanan/SOP ASN dibandingkan Opsi ${bestLetter}. Urutan bobot skor: ${rankOrder}.${slowTip}`
      };
    }

    // TWK / TIU
    const keyLetter = LETTERS[q.answer];
    if (isEmpty) {
      return {
        status: 'empty',
        headline: `Belum dijawab (0 poin) · Kunci benar: Opsi ${keyLetter}`,
        detail: `Karena sistem CAT CPNS tidak mengenal nilai minus untuk jawaban salah, usahakan melakukan eliminasi opsi (klik kanan / ✕) lalu pilih jawaban paling rasional. Pahami pola dasarnya di bawah agar cepat dikenali saat muncul variasi serupa.${slowTip}`
      };
    }
    const userLetter = LETTERS[userAns];
    if (userAns === q.answer) {
      return {
        status: 'best',
        headline: `Jawaban benar (+5 poin) — Opsi ${userLetter}`,
        detail: `Pemahaman Anda sudah tepat pada konsep ${q.topic}. Tinjau ringkas pola umum di bawah untuk memastikan Anda juga menguasai variasi bentuk soal lain pada topik yang sama.${slowTip}`
      };
    }
    return {
      status: 'wrong',
      headline: `Belum tepat — Pilihan Anda: Opsi ${userLetter} (0 poin) · Kunci benar: Opsi ${keyLetter}`,
      detail: `Opsi ${userLetter} ("${String(q.options[userAns] || '').slice(0, 110)}${(q.options[userAns] || '').length > 110 ? '…' : ''}") belum memenuhi syarat konsep/hitungan pada soal ini. Pelajari langkah penyelesaian dan pola umumnya di bawah agar tidak terkecoh jika bentuk soal diubah.${slowTip}`
    };
  }

  function getGuide(q) {
    const key = `${q.subtest}::${q.topic}`;
    const base = TOPIC_GUIDES[key] || {
      moduleId: null,
      moduleLabel: `Ringkasan Materi ${q.subtest}`,
      labMode: q.subtest === 'TKP' ? 'tkp' : q.subtest === 'TWK' ? 'match' : 'frac',
      coreConcept: `Kuasai prinsip inti pada subtes ${q.subtest} topik ${q.topic} untuk mengenali pola serupa meski redaksi soal berubah.`,
      howToSolve: [
        'Baca kalimat terakhir soal untuk menangkap apa yang sebenarnya ditanyakan.',
        'Eliminasi opsi yang bertentangan dengan aturan dasar atau fakta premis.',
        'Konfirmasi jawaban akhir dengan mengecek kembali syarat utama pada soal.'
      ],
      trap: 'Hindari menjawab hanya berdasarkan kesan sepintas tanpa mengecek kata kunci dan syarat pembatas pada soal.'
    };
    const text = `${q.question || ''} ${q.explanation || ''}`.toLowerCase();
    let moduleId = base.moduleId;
    let moduleLabel = base.moduleLabel;
    let extraModule = null;

    // Peta dinamis agar 100% (15/15) modul materi terhubung tepat sasaran
    if (q.subtest === 'TWK' && q.topic === 'Pilar Negara') {
      if (text.includes('sila') || text.includes('pancasila') || text.includes('bpupki') || text.includes('ppki') || text.includes('piagam jakarta')) {
        moduleId = 'twk-pancasila';
        moduleLabel = 'Pancasila, Sejarah & Pengamalan Sila 1–5';
      }
    }
    if (q.subtest === 'TWK' && ['Nasionalisme', 'Integritas', 'Bela Negara', 'Pilar Negara'].includes(q.topic)) {
      extraModule = {
        id: 'twk-pembeda',
        label: 'Pembeda Halus TWK'
      };
    }
    if (q.subtest === 'TKP') {
      extraModule = {
        id: 'tkp-jebakan',
        label: 'Bedah Jebakan TKP (Skor 4 vs 5)'
      };
    }

    return {
      ...base,
      moduleId,
      moduleLabel,
      extraModule,
      subPattern: detectSubPattern(q)
    };
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Render komponen HTML "Evaluasi & Pemahaman Materi" terstruktur (konsisten di Hasil, Pembahasan, Study Mode, Blitz & Bank Soal)
  function renderMasteryBlock(q, opts) {
    const options = opts || {};
    const hasUserContext = Boolean(options.showDiagnosis);
    const guide = getGuide(q);
    const diag = hasUserContext ? buildUserDiagnosis(q, options.userAns, options.secSpent || 0) : null;
    const compact = Boolean(options.compact);
    const showActions = options.showActions !== false;

    const diagHtml = diag
      ? `<div class="mastery-diag diag-${diag.status}">
          <div class="mastery-diag-title">${esc(diag.headline)}</div>
          <p class="mastery-diag-body">${esc(diag.detail)}</p>
        </div>`
      : '';

    const stepsHtml = guide.howToSolve
      .map((s, idx) => `<li><span class="step-num">${idx + 1}</span><span>${esc(s)}</span></li>`)
      .join('');

    const subPatternHtml = guide.subPattern
      ? `<div class="mastery-subpattern">${esc(guide.subPattern)}</div>`
      : '';

    const actionsHtml = showActions
      ? `<div class="mastery-actions no-print">
          ${guide.moduleId ? `<button type="button" class="mastery-link-btn" data-open-module="${esc(guide.moduleId)}">Pelajari Modul: ${esc(guide.moduleLabel)}</button>` : ''}
          ${guide.extraModule && guide.extraModule.id !== guide.moduleId ? `<button type="button" class="mastery-link-btn" data-open-module="${esc(guide.extraModule.id)}">${esc(guide.extraModule.label)}</button>` : ''}
          <button type="button" class="mastery-link-btn" data-open-lab-mode="${esc(guide.labMode)}">Latih di Lab Interaktif</button>
          <button type="button" class="mastery-link-btn" data-drill-similar-sub="${esc(q.subtest)}" data-drill-similar-topic="${esc(q.topic)}">Latih 10 Soal Variasi ${esc(q.topic)} →</button>
        </div>`
      : '';

    const conceptSection = compact
      ? `<details class="mastery-concept-details" ${diag && diag.status !== 'best' ? 'open' : ''}>
          <summary>Konsep &amp; Pola Umum untuk Soal Sejenis (${esc(q.topic)})</summary>
          <div class="mastery-concept-body">
            <p class="mastery-core-text">${esc(guide.coreConcept)}</p>
            ${subPatternHtml}
            <div class="mastery-subheading">Langkah Menjawab Variasi Soal Sejenis</div>
            <ol class="mastery-steps">${stepsHtml}</ol>
            <div class="mastery-trap"><strong>Jebakan yang sering muncul:</strong> ${esc(guide.trap)}</div>
            ${actionsHtml}
          </div>
        </details>`
      : `<div class="mastery-concept-box">
          <div class="mastery-section-label">Konsep &amp; Pola Umum — Agar Siap Menghadapi Variasi Soal Sejenis</div>
          <p class="mastery-core-text">${esc(guide.coreConcept)}</p>
          ${subPatternHtml}
          <div class="mastery-subheading">Langkah Menjawab Soal Bentuk Lain di Topik ${esc(q.topic)}</div>
          <ol class="mastery-steps">${stepsHtml}</ol>
          <div class="mastery-trap"><strong>Jebakan yang harus dihindari:</strong> ${esc(guide.trap)}</div>
          ${actionsHtml}
        </div>`;

    return `<div class="mastery-panel">
      ${diagHtml}
      <div class="mastery-exp-box">
        <div class="mastery-section-label">Pembahasan Soal Ini</div>
        <div class="mastery-exp-text">${esc(q.explanation)}</div>
      </div>
      ${conceptSection}
    </div>`;
  }

  window.CPNSStudyGuide = {
    TOPIC_GUIDES,
    getGuide,
    buildUserDiagnosis,
    renderMasteryBlock
  };
})();
