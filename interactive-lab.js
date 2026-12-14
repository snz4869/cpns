// Lab Latihan Interaktif Materi SKD CPNS — 5 Mini-Trainer Interaktif Offline-First:
// 1) Arena Pecahan & Persen Istimewa (TIU)
// 2) Duel Kata Baku KBBI & Peluluhan EYD V (TWK)
// 3) Jodohkan Pasal UUD 1945 & Sejarah (TWK Pilar Negara)
// 4) Lab Logika Silogisme & Anti-Jebakan Fallacy (TIU)
// 5) Duel TKP Skor 5 vs Skor 4 (TKP BerAKHLAK)
(function () {
  const LAB_STORAGE = 'cpns_cat_lab_stats_v1';

  function readLabStats() {
    try {
      return JSON.parse(localStorage.getItem(LAB_STORAGE) || '{}');
    } catch {
      return {};
    }
  }

  function saveLabStats(obj) {
    try {
      localStorage.setItem(LAB_STORAGE, JSON.stringify(obj));
    } catch {}
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffle(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  // --- DATASET 1: PECAHAN <-> PERSEN ISTIMEWA ---
  const FRAC_DATA = [
    { frac: '1/2', pct: '50%', dec: '0,5', tip: 'Separuh = 50%.' },
    { frac: '1/3', pct: '33,33%', dec: '0,333...', tip: '1/3 = 33 1/3% ≈ 33,33%.' },
    { frac: '2/3', pct: '66,67%', dec: '0,667...', tip: '2 × 33,33% = 66 2/3% ≈ 66,67%.' },
    { frac: '1/4', pct: '25%', dec: '0,25', tip: 'Seperempat = 25%.' },
    { frac: '3/4', pct: '75%', dec: '0,75', tip: 'Tiga perempat = 75%.' },
    { frac: '1/5', pct: '20%', dec: '0,2', tip: 'Kelipatan 20%: 1/5=20%, 2/5=40%, 3/5=60%, 4/5=80%.' },
    { frac: '2/5', pct: '40%', dec: '0,4', tip: '2 × 20% = 40%.' },
    { frac: '3/5', pct: '60%', dec: '0,6', tip: '3 × 20% = 60%.' },
    { frac: '4/5', pct: '80%', dec: '0,8', tip: '4 × 20% = 80%.' },
    { frac: '1/6', pct: '16,67%', dec: '0,167...', tip: 'Separuh dari 1/3 (33,33%) = 16 2/3%.' },
    { frac: '5/6', pct: '83,33%', dec: '0,833...', tip: '100% − 16,67% = 83 1/3%.' },
    { frac: '1/8', pct: '12,5%', dec: '0,125', tip: 'Separuh dari 25% = 12,5%.' },
    { frac: '3/8', pct: '37,5%', dec: '0,375', tip: '3 × 12,5% = 37,5% (sering keluar pada soal FR).' },
    { frac: '5/8', pct: '62,5%', dec: '0,625', tip: '5 × 12,5% = 62,5%.' },
    { frac: '7/8', pct: '87,5%', dec: '0,875', tip: '100% − 12,5% = 87,5%.' },
    { frac: '1/9', pct: '11,11%', dec: '0,111...', tip: 'Trik tukar: 1/9 pasangannya angka 11 (11,11%).' },
    { frac: '1/11', pct: '9,09%', dec: '0,0909...', tip: 'Trik tukar: 1/11 pasangannya angka 9 (9,09%).' },
    { frac: '1/16', pct: '6,25%', dec: '0,0625', tip: 'Separuh dari 1/8 (12,5%) = 6,25%.' }
  ];

  // --- DATASET 2: DUEL KATA BAKU KBBI & K-T-S-P ---
  const BAKU_DATA = [
    ['apotek', 'apotik', 'Sesuai KBBI, bentuk baku adalah apotek (bukan apotik).'],
    ['praktik', 'praktek', 'Kata benda baku adalah praktik; sifatnya praktis.'],
    ['risiko', 'resiko', 'Serapan baku dalam KBBI adalah risiko (pakai huruf i).'],
    ['analisis', 'analisa', 'Akhiran serapan -sis yang baku adalah analisis (bukan analisa).'],
    ['antre', 'antri', 'Bentuk baku KBBI adalah antre → mengantre, antrean.'],
    ['ijazah', 'ijasah', 'Penulisan baku menggunakan huruf z: ijazah.'],
    ['kuitansi', 'kwitansi', 'Bentuk baku KBBI adalah kuitansi (tanpa w).'],
    ['nasihat', 'nasehat', 'Bentuk baku adalah nasihat → menasihati.'],
    ['sekadar', 'sekedar', 'Bentuk baku dari kata dasar kadar adalah sekadar.'],
    ['izin', 'ijin', 'Penulisan baku adalah izin (pakai z, bukan j).'],
    ['autentik', 'otentik', 'Sesuai KBBI, bentuk baku adalah autentik (bukan otentik).'],
    ['meterai', 'materai', 'Bentuk baku untuk bea kertas dokumen resmi adalah meterai.'],
    ['ekstrem', 'ekstrim', 'Bentuk baku KBBI menggunakan huruf e: ekstrem.'],
    ['hierarki', 'hirarki', 'Bentuk baku mempertahankan diftong ie: hierarki.'],
    ['kuesioner', 'kuisioner', 'Bentuk baku sesuai KBBI adalah kuesioner.'],
    ['objektif', 'obyektif', 'Ejaan baku serapan memakai j: objektif dan subjek.'],
    ['kualitas', 'kwalitas', 'Bentuk baku serapan memakai ku-: kualitas, kuitansi.'],
    ['efektivitas', 'efektifitas', 'Akhiran serapan -itas dari -ive menjadi v: efektivitas, aktivitas.'],
    ['standardisasi', 'standarisasi', 'Dari kata standar + -isasi dengan bentuk baku standardisasi.'],
    ['legalisasi', 'legalisir', 'Bentuk baku KBBI adalah legalisasi (pengesahan dokumen).'],
    ['menyosialisasikan', 'mensosialisasikan', 'Fonem /s/ diikuti vokal o LULUH pada awalan meN-.'],
    ['menaati', 'mentaati', 'Fonem /t/ diikuti vokal a LULUH → menaati.'],
    ['memengaruhi', 'mempengaruhi', 'Fonem /p/ diikuti vokal e LULUH → memengaruhi.'],
    ['memesona', 'mempesona', 'Fonem /p/ diikuti vokal e LULUH → memesona.'],
    ['mengkritik', 'mengritik', 'Gugus konsonan /kr/ TIDAK luluh → mengkritik.'],
    ['mempraktikkan', 'memraktikkan', 'Gugus konsonan /pr/ TIDAK luluh → mempraktikkan.'],
    ['mengoordinasikan', 'mengkoordinasikan', 'Fonem /k/ diikuti vokal o LULUH → mengoordinasikan.'],
    ['mengubah', 'merubah', 'Kata dasarnya ubah (bukan rubah) → mengubah.'],
    ['silakan', 'silahkan', 'Bentuk baku KBBI tanpa huruf h: silakan.'],
    ['saksama', 'seksama', 'Bentuk baku KBBI adalah saksama (teliti/cermat).'],
    ['tenteram', 'tentram', 'Bentuk baku KBBI adalah tenteram (memakai e di tengah).'],
    ['utang', 'hutang', 'Bentuk baku KBBI tanpa huruf h di awal: utang.']
  ];

  // --- DATASET 3: JODOHKAN PASAL UUD 1945 & SEJARAH ---
  const MATCH_SETS = [
    {
      title: 'Pasal Kunci UUD 1945 — Lembaga Negara',
      pairs: [
        ['Pasal 14 ayat (1)', 'Presiden memberi grasi & rehabilitasi (pertimbangan MA)'],
        ['Pasal 14 ayat (2)', 'Presiden memberi amnesti & abolisi (pertimbangan DPR)'],
        ['Pasal 24A ayat (1)', 'MA mengadili kasasi & uji peraturan di bawah UU'],
        ['Pasal 24C ayat (1)', 'MK menguji UU terhadap UUD & sengketa hasil Pemilu']
      ]
    },
    {
      title: 'Pasal Kunci UUD 1945 — Hak, Bela Negara & Amandemen',
      pairs: [
        ['Pasal 27 ayat (3)', 'Setiap warga negara berhak & wajib ikut bela negara'],
        ['Pasal 30 ayat (2)', 'Sishankamrata: TNI/Polri kekuatan utama, rakyat pendukung'],
        ['Pasal 31 ayat (4)', 'Prioritas anggaran pendidikan minimal 20% APBN/APBD'],
        ['Pasal 37 ayat (5)', 'Bentuk Negara Kesatuan RI tidak dapat diubah']
      ]
    },
    {
      title: 'Pasal Kunci UUD 1945 — DPR, DPD, BPK & Perppu',
      pairs: [
        ['Pasal 20A ayat (2)', 'Hak interpelasi, hak angket & menyatakan pendapat DPR'],
        ['Pasal 22 ayat (1)', 'Presiden menetapkan Perppu dalam kegentingan memaksa'],
        ['Pasal 22D ayat (1)', 'DPD mengajukan RUU terkait otonomi & hubungan pusat-daerah'],
        ['Pasal 23E ayat (1)', 'BPK yang bebas & mandiri memeriksa keuangan negara']
      ]
    },
    {
      title: 'Tonggak Sejarah Pergerakan & Kedaulatan RI',
      pairs: [
        ['Budi Utomo (1908)', 'Awal strategi organisasi modern (Hari Kebangkitan Nasional)'],
        ['Sumpah Pemuda (1928)', 'Ikrar satu tanah air, satu bangsa, bahasa persatuan Indonesia'],
        ['Deklarasi Djuanda (1957)', 'Laut antarpulau bagian utuh NKRI (diakui UNCLOS 1982)'],
        ['PDRI Bukittinggi (1948)', 'Sjafruddin Prawiranegara menjaga eksistensi pemerintahan RI']
      ]
    },
    {
      title: 'Pengamalan Sila Pancasila (Pembeda Kasus FR)',
      pairs: [
        ['Sila ke-2 (Kemanusiaan)', 'Menghormati martabat & kesetaraan hak asasi tanpa diskriminasi'],
        ['Sila ke-3 (Persatuan)', 'Menempatkan kepentingan keutuhan bangsa di atas golongan'],
        ['Sila ke-4 (Kerakyatan)', 'Mengutamakan musyawarah mufakat & taat keputusan bersama'],
        ['Sila ke-5 (Keadilan Sosial)', 'Pemerataan kesejahteraan & akses layanan bagi wilayah tertinggal']
      ]
    }
  ];

  // --- DATASET 4: LAB SILOGISME & ANTI-FALLACY ---
  const LOGIC_DATA = [
    {
      p1: 'Jika seorang ASN lulus uji kompetensi (P), maka ia berhak promosi jabatan (Q).',
      p2: 'Bima TIDAK berhak promosi jabatan (~Q).',
      options: ['Bima tidak lulus uji kompetensi (~P)', 'Bima lulus uji kompetensi (P)', 'Sebagian ASN tidak lulus', 'Tidak dapat disimpulkan'],
      ans: 0,
      rule: 'Modus Tollens: (P → Q) dan (~Q) selalu sah menyimpulkan (~P).'
    },
    {
      p1: 'Jika peserta datang terlambat (P), maka ia tidak diizinkan masuk ruang CAT (Q).',
      p2: 'Raka TIDAK datang terlambat (~P).',
      options: ['Raka pasti diizinkan masuk ruang CAT (~Q)', 'Raka tidak diizinkan masuk (Q)', 'Semua peserta tepat waktu', 'Tidak dapat disimpulkan secara mutlak'],
      ans: 3,
      rule: 'Waspadai Fallacy (Denying the Antecedent): dari (P → Q) dan (~P) tidak sah menyimpulkan (~Q) — bisa saja Raka ditolak karena alasan lain (mis. lupa KTP/kartu ujian).'
    },
    {
      p1: 'Jika sistem keamanan aktif (P), maka data warga terlindungi (Q).',
      p2: 'Data warga terlindungi (Q).',
      options: ['Sistem keamanan pasti aktif (P)', 'Sistem keamanan tidak aktif (~P)', 'Data warga tidak terlindungi (~Q)', 'Tidak dapat disimpulkan secara mutlak'],
      ans: 3,
      rule: 'Waspadai Fallacy (Affirming the Consequent): dari (P → Q) dan (Q) tidak sah menyimpulkan (P) — data bisa terlindungi karena faktor lain.'
    },
    {
      p1: 'Semua arsiparis menguasai klasifikasi dokumen. Sebagian orang yang menguasai klasifikasi dokumen adalah staf baru.',
      p2: 'Tarik kesimpulan yang pasti benar.',
      options: ['Semua staf baru adalah arsiparis', 'Sebagian arsiparis pasti staf baru', 'Tidak ada staf baru yang menjadi arsiparis', 'Tidak dapat disimpulkan hubungan pasti antara arsiparis dan staf baru'],
      ans: 3,
      rule: 'Term penengah ("menguasai klasifikasi dokumen") tidak pernah berdistribusi universal pada premis kedua, sehingga irisan arsiparis dan staf baru belum tentu ada.'
    },
    {
      p1: 'Pernyataan: "Semua peserta yang lolos administrasi wajib mencetak kartu ujian."',
      p2: 'Tentukan ingkaran (negasi) logis yang benar.',
      options: [
        'Semua peserta yang lolos administrasi tidak wajib mencetak kartu ujian',
        'Ada peserta yang lolos administrasi, tetapi tidak wajib mencetak kartu ujian',
        'Tidak ada peserta yang mencetak kartu ujian',
        'Sebagian peserta yang tidak lolos administrasi mencetak kartu ujian'
      ],
      ans: 1,
      rule: 'Negasi kuantor universal ∀x(P → Q) adalah ∃x(P ∧ ~Q): "Ada/Sebagian P yang tidak Q".'
    },
    {
      p1: 'Jika indeks layanan > 85 (P) DAN bebas temuan audit (Q), maka unit meraih WBK (R).',
      p2: 'Unit X TIDAK meraih WBK (~R). Apa kontraposisi De Morgan yang sah?',
      options: [
        'Indeks layanan ≤ 85 DAN terdapat temuan audit (~P ∧ ~Q)',
        'Indeks layanan ≤ 85 ATAU terdapat temuan audit (~P ∨ ~Q)',
        'Indeks layanan > 85 tetapi tidak diaudit',
        'Tidak dapat disimpulkan'
      ],
      ans: 1,
      rule: 'Kontraposisi (P ∧ Q) → R adalah ~R → ~(P ∧ Q). Menurut De Morgan, ~(P ∧ Q) ≡ (~P ∨ ~Q) memakai kata hubung ATAU.'
    },
    {
      p1: 'Jika hujan deras (P), maka jalan licin (Q). Jika jalan licin (Q), maka laju kendaraan melambat (R).',
      p2: 'Laju kendaraan TIDAK melambat (~R).',
      options: ['Hujan deras tetap turun (P)', 'Jalan tetap licin (Q)', 'Tidak hujan deras (~P)', 'Tidak dapat disimpulkan'],
      ans: 2,
      rule: 'Rantai Silogisme Hipotetis (P → R) digabung Modus Tollens (~R) sah menyimpulkan (~P): Tidak hujan deras.'
    },
    {
      p1: 'Semua pegawai Dinas X patuh pada kode etik. Tidak ada pelanggar hukum yang patuh pada kode etik.',
      p2: 'Tarik kesimpulan kategoris yang sah.',
      options: [
        'Sebagian pegawai Dinas X adalah pelanggar hukum',
        'Tidak ada pegawai Dinas X yang merupakan pelanggar hukum',
        'Semua pelanggar hukum bekerja di Dinas X',
        'Tidak dapat disimpulkan'
      ],
      ans: 1,
      rule: 'Jika A ⊂ B dan B ∩ C = ∅, maka pasti A ∩ C = ∅ (Tidak ada anggota A yang merupakan anggota C).'
    }
  ];

  // --- DATASET 5: DUEL TKP SKOR 5 vs SKOR 4 ---
  const TKP_DUEL = [
    {
      aspect: 'Pelayanan Publik',
      caseText: 'Warga marah di depan ruang tunggu karena berkasnya tertunda 2 hari akibat sinkronisasi server pusat yang sedang gangguan.',
      opt5: 'Tetap tenang mendengar keluhannya, meminta maaf, langsung memeriksa status datanya saat itu juga, serta memberikan estimasi penyelesaian yang jelas.',
      opt4: 'Menyampaikan permohonan maaf dengan ramah, mencatat nomor teleponnya, dan berjanji segera menghubunginya begitu server pusat selesai sinkron.',
      why: 'Opsi Skor 5 langsung proaktif mengecek status dan memberi kejelasan di tempat (tuntas), sedangkan Skor 4 baik & ramah namun masih menunda pengecekan.'
    },
    {
      aspect: 'TIK & SPBE',
      caseText: 'Instansi meluncurkan aplikasi persuratan digital baru, namun beberapa pegawai senior kebingungan menggunakannya.',
      opt5: 'Cepat menguasai fitur aplikasi baru tersebut sekaligus proaktif membuat panduan singkat dan mendampingi rekan senior agar seluruh tim lancar beradaptasi.',
      opt4: 'Segera mempelajari dan menguasai aplikasi baru secara mandiri lalu bersedia membantu rekan senior jika mereka datang bertanya.',
      why: 'Skor 5 menonjolkan inisiatif kolektif (menguasai + proaktif membimbing tim), sedangkan Skor 4 cenderung pasif menunggu ditanya.'
    },
    {
      aspect: 'Jejaring Kerja',
      caseText: 'Unit kerja mitra terlambat mengirim data padahal tenggat laporan lintas instansi tinggal 2 hari lagi.',
      opt5: 'Segera menghubungi PIC mitra secara konstruktif untuk menanyakan kendala teknisnya, menawarkan bantuan sinkronisasi format, dan menyepakati jadwal kirim bertahap.',
      opt4: 'Mengirimkan surat pengingat resmi dengan tembusan pimpinan kedua unit agar pengiriman data segera dipercepat.',
      why: 'Skor 5 mengedepankan komunikasi kolaboratif & solusi konkret, sedangkan Skor 4 bersifat administratif sepihak tanpa mencari tahu hambatan mitra.'
    },
    {
      aspect: 'Sosial Budaya',
      caseText: 'Warga di desa penugasan baru menolak sosialisasi program pemerintah karena khawatir bertentangan dengan tradisi adat setempat.',
      opt5: 'Menghormati kekhawatiran warga, menggandeng tokoh adat untuk berdialog terbuka, dan menyesuaikan pendekatan komunikasi program tanpa mengurangi substansi kebijakan.',
      opt4: 'Menunda kegiatan sosialisasi terlebih dahulu untuk mencetak brosur penjelasan baru yang lebih sederhana lalu membagikannya ke rumah warga.',
      why: 'Skor 5 membangun dialog inklusif bersama tokoh lokal sebagai jembatan budaya, sedangkan Skor 4 hanya komunikasi satu arah lewat brosur.'
    },
    {
      aspect: 'Profesionalisme',
      caseText: 'Anda baru menyadari ada kesalahan angka pada laporan tim yang sudah telanjur dikirimkan ke pimpinan.',
      opt5: 'Segera mengakui kekeliruan secara jujur, menghitung ulang koreksi akurat, lalu melapor ke pimpinan lengkap dengan draf revisi dan langkah pencegahan.',
      opt4: 'Segera memperbaiki angka pada berkas laporan dan langsung mengirim ulang file revisi melalui sekretaris pimpinan dengan catatan singkat.',
      why: 'Skor 5 menunjukkan akuntabilitas penuh (transparan melapor + koreksi + pencegahan berulang), sedangkan Skor 4 kurang transparan dalam pertanggungjawaban.'
    },
    {
      aspect: 'Anti-Radikalisme',
      caseText: 'Rekan kerja mulai rutin membagikan artikel provokatif bernuansa anti-Pancasila di grup WhatsApp kantor.',
      opt5: 'Memverifikasi konten, melakukan pendekatan persuasif-edukatif secara personal soal kode etik ASN & wawasan kebangsaan, serta melapor melalui saluran resmi disertai bukti bila berlanjut.',
      opt4: 'Mengingatkan secara umum di grup bahwa percakapan kantor hanya digunakan untuk koordinasi dinas agar tidak memicu perdebatan.',
      why: 'Skor 5 berani menyentuh akar masalah secara persuasif-edukatif dan siap menempuh jalur prosedural resmi, sedangkan Skor 4 hanya imbauan normatif umum.'
    },
    {
      aspect: 'Integritas Layanan',
      caseText: 'Seorang teman lama meminta berkas perizinannya didahulukan dari antrean sambil menyelipkan amplop uang terima kasih.',
      opt5: 'Mengembalikan amplop secara sopan dan tegas, menegaskan layanan bebas pungutan dan sesuai antrean, lalu tetap ramah membantu mengecek kelengkapan berkasnya.',
      opt4: 'Menolak amplop dengan halus agar tidak menyinggung perasaannya lalu menaruh berkasnya di urutan normal tanpa membahas aturan gratifikasi.',
      why: 'Skor 5 menggabungkan integritas tegas + edukasi layanan bersih + tetap proaktif membantu kelengkapan berkas secara adil.'
    },
    {
      aspect: 'Keamanan Informasi (UU PDP)',
      caseText: 'Rekan tim ingin menempelkan daftar NIK dan alamat warga ke layanan AI publik agar ringkasan laporan cepat selesai.',
      opt5: 'Mengingatkan secara santun soal UU Perlindungan Data Pribadi, menolak pengunggahan data NIK ke AI publik, dan membantu mengolahnya memakai sistem resmi atau data teranonimisasi.',
      opt4: 'Menolak penggunaan AI publik dan menyarankan seluruh tim merangkum data secara manual menggunakan spreadsheet lokal.',
      why: 'Skor 5 menjaga keamanan data sekaligus tetap adaptif teknologi lewat jalur aman/teranonimisasi, sedangkan Skor 4 kurang memaksimalkan efisiensi solusi digital aman.'
    }
  ];

  // --- INTERACTIVE LAB STATE & RENDERER ---
  const labState = {
    mode: 'frac', // 'frac' | 'baku' | 'match' | 'logic' | 'tkp'
    streak: 0,
    correct: 0,
    total: 0,
    answered: false,
    currentQ: null,
    matchSetIdx: 0,
    matchLeftSel: null,
    matchMatched: new Set(),
    matchRightOrder: [],
    matchErrors: 0,
    matchWrongRight: null,
    matchWrongTimer: null
  };

  function getContainer() {
    return document.getElementById('interactive-lab-panel');
  }

  function recordLabResult(isCorrect) {
    labState.total += 1;
    if (isCorrect) {
      labState.correct += 1;
      labState.streak += 1;
    } else {
      labState.streak = 0;
    }
    const stats = readLabStats();
    const cur = stats[labState.mode] || { bestStreak: 0, totalCorrect: 0 };
    cur.bestStreak = Math.max(cur.bestStreak, labState.streak);
    if (isCorrect) cur.totalCorrect += 1;
    stats[labState.mode] = cur;
    saveLabStats(stats);
  }

  function nextQuestion() {
    labState.answered = false;
    if (labState.mode === 'frac') {
      const item = FRAC_DATA[Math.floor(Math.random() * FRAC_DATA.length)];
      const askPct = Math.random() < 0.55;
      const others = shuffle(FRAC_DATA.filter((x) => x.frac !== item.frac)).slice(0, 3);
      const opts = shuffle([
        { label: askPct ? item.pct : item.frac, ok: true },
        ...others.map((o) => ({ label: askPct ? o.pct : o.frac, ok: false }))
      ]);
      labState.currentQ = {
        badge: 'TIU · Pecahan Istimewa',
        prompt: askPct
          ? `Berapakah bentuk PERSEN dari pecahan ${item.frac}?`
          : `Pecahan biasa yang setara dengan ${item.pct} (${item.dec}) adalah ...`,
        options: opts,
        tip: `${item.frac} = ${item.pct} = ${item.dec}. ${item.tip}`
      };
    } else if (labState.mode === 'baku') {
      const pair = BAKU_DATA[Math.floor(Math.random() * BAKU_DATA.length)];
      const flip = Math.random() < 0.5;
      labState.currentQ = {
        badge: 'TWK · KBBI & EYD V',
        prompt: 'Pilih penulisan kata yang baku sesuai KBBI dan EYD Edisi V.',
        options: flip
          ? [{ label: pair[1], ok: false }, { label: pair[0], ok: true }]
          : [{ label: pair[0], ok: true }, { label: pair[1], ok: false }],
        tip: pair[2]
      };
    } else if (labState.mode === 'logic') {
      const item = LOGIC_DATA[Math.floor(Math.random() * LOGIC_DATA.length)];
      const indexed = item.options.map((label, i) => ({ label, ok: i === item.ans }));
      labState.currentQ = {
        badge: 'TIU · Logika Silogisme',
        prompt: `Premis 1: ${item.p1}\nPremis 2: ${item.p2}`,
        options: shuffle(indexed),
        tip: item.rule
      };
    } else if (labState.mode === 'tkp') {
      const item = TKP_DUEL[Math.floor(Math.random() * TKP_DUEL.length)];
      const flip = Math.random() < 0.5;
      labState.currentQ = {
        badge: `TKP · ${item.aspect} (Skor 5 vs Skor 4)`,
        prompt: item.caseText,
        options: flip
          ? [{ label: item.opt4, ok: false, tag: 'Skor 4' }, { label: item.opt5, ok: true, tag: 'Skor 5' }]
          : [{ label: item.opt5, ok: true, tag: 'Skor 5' }, { label: item.opt4, ok: false, tag: 'Skor 4' }],
        tip: item.why
      };
    } else if (labState.mode === 'match') {
      const set = MATCH_SETS[labState.matchSetIdx % MATCH_SETS.length];
      labState.matchLeftSel = null;
      labState.matchMatched = new Set();
      labState.matchRightOrder = shuffle([0, 1, 2, 3]);
      labState.matchErrors = 0;
      labState.currentQ = set;
    }
    render();
  }

  function render() {
    const root = getContainer();
    if (!root) return;
    const stats = readLabStats();
    const bestStreak = (stats[labState.mode] && stats[labState.mode].bestStreak) || 0;

    const modes = [
      { id: 'frac', label: 'Pecahan ↔ Persen (TIU)' },
      { id: 'baku', label: 'Duel Kata Baku (TWK)' },
      { id: 'match', label: 'Jodohkan Pasal & Sila (TWK)' },
      { id: 'logic', label: 'Lab Silogisme (TIU)' },
      { id: 'tkp', label: 'Duel TKP Skor 5 vs 4' }
    ];

    const navHtml = modes
      .map((m) => `<button type="button" class="chip ${labState.mode === m.id ? 'active' : ''}" data-lab-mode="${m.id}">${m.label}</button>`)
      .join('');

    let bodyHtml = '';

    if (labState.mode === 'match') {
      const set = labState.currentQ || MATCH_SETS[0];
      const allDone = labState.matchMatched.size === set.pairs.length;
      const leftHtml = set.pairs
        .map((p, idx) => {
          const done = labState.matchMatched.has(idx);
          const sel = labState.matchLeftSel === idx;
          return `<button type="button" class="match-tile ${done ? 'matched' : ''} ${sel ? 'selected' : ''}" data-match-left="${idx}" ${done ? 'disabled' : ''}>${esc(p[0])}</button>`;
        })
        .join('');
      const rightHtml = labState.matchRightOrder
        .map((origIdx) => {
          const done = labState.matchMatched.has(origIdx);
          const wrong = labState.matchWrongRight === origIdx;
          return `<button type="button" class="match-tile ${done ? 'matched' : ''} ${wrong ? 'shake-wrong' : ''}" data-match-right="${origIdx}" ${done ? 'disabled' : ''}>${esc(set.pairs[origIdx][1])}</button>`;
        })
        .join('');

      bodyHtml = `<div class="card lab-stage-card">
        <div class="row-between" style="margin-bottom:12px;">
          <span class="badge badge-twk">${esc(set.title)}</span>
          <span class="muted mono" style="font-size:13px;">Cocok: <b>${labState.matchMatched.size}/4</b> · Kesalahan: <b>${labState.matchErrors}</b></span>
        </div>
        <p class="muted" style="margin:0 0 12px;font-size:13px;">Klik satu kartu di kolom kiri, lalu klik pasangannya yang tepat di kolom kanan.</p>
        <div class="match-board">
          <div class="match-col">${leftHtml}</div>
          <div class="match-col">${rightHtml}</div>
        </div>
        ${allDone ? `<div class="explanation-box" style="margin-top:16px;">
          <strong class="exp-head">Semua 4 pasangan cocok</strong>
          <div>Klik "Set Berikutnya" untuk melatih paket Pasal UUD 1945, Sejarah, dan Sila Pancasila lainnya.</div>
        </div>` : ''}
        <div style="margin-top:16px;display:flex;justify-content:flex-end;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-lab-next">${allDone ? 'Set Berikutnya →' : 'Ganti Set Kartu'}</button>
        </div>
      </div>`;
    } else {
      const q = labState.currentQ;
      const gridCls = (labState.mode === 'baku' || labState.mode === 'frac') ? 'lab-opts-grid' : 'options-list';
      const optsHtml = q.options
        .map((o, idx) => {
          const cls = ['lab-opt-btn'];
          if (labState.answered) {
            if (o.ok) cls.push('correct');
            else if (labState.chosenIdx === idx) cls.push('wrong');
          }
          const tagHtml = labState.answered && o.tag ? `<span class="badge ${o.ok ? 'badge-pass' : 'badge-warn'}" style="margin-left:8px;">${o.tag}</span>` : '';
          return `<button type="button" class="${cls.join(' ')}" data-lab-opt="${idx}" ${labState.answered ? 'disabled' : ''}>
            <span>${esc(o.label)}</span>${tagHtml}
          </button>`;
        })
        .join('');

      bodyHtml = `<div class="card lab-stage-card">
        <div class="row-between" style="margin-bottom:12px;">
          <span class="badge badge-topic">${esc(q.badge)}</span>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="badge badge-pass mono">Streak: ${labState.streak}</span>
            <span class="badge badge-source mono">Rekor: ${bestStreak}</span>
          </div>
        </div>
        <div class="lab-prompt">${esc(q.prompt)}</div>
        <div class="${gridCls}">${optsHtml}</div>
        ${labState.answered ? `<div class="explanation-box" style="margin-top:16px;">
          <strong class="exp-head">${labState.lastOk ? 'Jawaban tepat' : 'Belum tepat — perhatikan kunci ingatnya'}</strong>
          <div>${esc(q.tip)}</div>
        </div>
        <div style="margin-top:16px;display:flex;justify-content:flex-end;">
          <button type="button" class="btn btn-primary" id="btn-lab-next">Soal Berikutnya →</button>
        </div>` : ''}
      </div>`;
    }

    root.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div class="row-between" style="margin-bottom:12px;">
          <div>
            <h3 style="margin:0 0 4px;">Lab Latihan Interaktif Materi SKD</h3>
            <p class="muted" style="margin:0;font-size:13px;">Latihan aktif pecahan istimewa, ejaan EYD V, pasangan pasal UUD 1945, logika silogisme, dan pembeda skor 5 TKP.</p>
          </div>
          <span class="badge badge-source mono">Sesi ini: ${labState.correct}/${labState.total} tepat</span>
        </div>
        <div class="chip-row">${navHtml}</div>
      </div>
      ${bodyHtml}
    `;

    root.querySelectorAll('[data-lab-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        labState.mode = btn.getAttribute('data-lab-mode');
        labState.streak = 0;
        nextQuestion();
      });
    });

    root.querySelectorAll('[data-lab-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (labState.answered) return;
        const idx = Number(btn.getAttribute('data-lab-opt'));
        const ok = Boolean(labState.currentQ.options[idx]?.ok);
        labState.answered = true;
        labState.chosenIdx = idx;
        labState.lastOk = ok;
        recordLabResult(ok);
        render();
      });
    });

    root.querySelectorAll('[data-match-left]').forEach((btn) => {
      btn.addEventListener('click', () => {
        labState.matchLeftSel = Number(btn.getAttribute('data-match-left'));
        render();
      });
    });

    root.querySelectorAll('[data-match-right]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (labState.matchLeftSel === null) return;
        const rightOrig = Number(btn.getAttribute('data-match-right'));
        if (rightOrig === labState.matchLeftSel) {
          labState.matchMatched.add(rightOrig);
          labState.matchLeftSel = null;
          labState.matchWrongRight = null;
          recordLabResult(true);
          render();
        } else {
          labState.matchErrors += 1;
          labState.matchWrongRight = rightOrig;
          recordLabResult(false);
          clearTimeout(labState.matchWrongTimer);
          render();
          labState.matchWrongTimer = setTimeout(() => {
            labState.matchWrongRight = null;
            render();
          }, 420);
        }
      });
    });

    const nextBtn = document.getElementById('btn-lab-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (labState.mode === 'match') labState.matchSetIdx += 1;
        nextQuestion();
      });
    }
  }

  function openMode(mode) {
    if (mode) labState.mode = mode;
    nextQuestion();
  }

  function handleKey(key) {
    const root = getContainer();
    if (!root || root.classList.contains('hidden')) return false;
    if (labState.mode === 'match') return false;
    if (!labState.answered && ['1', '2', '3', '4'].includes(key)) {
      const idx = Number(key) - 1;
      const btn = root.querySelector(`[data-lab-opt="${idx}"]`);
      if (btn) { btn.click(); return true; }
    }
    if (labState.answered && (key === 'enter' || key === ' ' || key === 'arrowright')) {
      const nextBtn = document.getElementById('btn-lab-next');
      if (nextBtn) { nextBtn.click(); return true; }
    }
    return false;
  }

  window.InteractiveLab = {
    openMode,
    handleKey,
    readStats: readLabStats,
    writeStats: saveLabStats,
    render: () => {
      if (!labState.currentQ) nextQuestion();
      else render();
    },
    counts: {
      frac: FRAC_DATA.length,
      baku: BAKU_DATA.length,
      matchSets: MATCH_SETS.length,
      logic: LOGIC_DATA.length,
      tkpDuel: TKP_DUEL.length
    }
  };
})();
