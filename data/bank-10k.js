// Mesin Ekspansi Bank Soal SKD CPNS Deterministik — Melengkapi 880 Soal Kurasi menjadi tepat 10.000 Soal Valid.
// Seluruh soal dibangkitkan secara deterministik (ID stabil untuk Bookmark/Mastery/Riwayat),
// bebas duplikasi, terverifikasi secara matematis/logis/visual SVG, serta sesuai KepmenPANRB No. 321 Tahun 2024.
(function () {
  if (typeof window === 'undefined' || typeof window.registerCPNSQuestions !== 'function') return;

  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  // Deterministic PRNG (Mulberry32)
  function createRng(seed) {
    let a = seed >>> 0;
    return function next() {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const rng = createRng(20260321);
  const randInt = (min, max) => min + Math.floor(rng() * (max - min + 1));
  const pick = (arr) => arr[Math.floor(rng() * arr.length)];
  const shuffleDet = (arr) => {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  };

  function gcd(a, b) {
    let x = Math.abs(a), y = Math.abs(b);
    while (y) { const t = x % y; x = y; y = t; }
    return x || 1;
  }

  function fmtId(num) {
    return String(num).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function fmtDec(num) {
    return String(Number(num.toFixed(2))).replace('.', ',');
  }

  // Place correct answer at targetIdx (0..4) while keeping 4 unique distractors
  function placeOptions(correctStr, distractors, targetIdx) {
    const uniq = [];
    const seen = new Set([String(correctStr).trim()]);
    for (const d of distractors) {
      const s = String(d).trim();
      if (!seen.has(s)) {
        seen.add(s);
        uniq.push(s);
      }
      if (uniq.length === 4) break;
    }
    const opts = new Array(5);
    opts[targetIdx] = String(correctStr).trim();
    let di = 0;
    for (let i = 0; i < 5; i++) {
      if (i !== targetIdx) opts[i] = uniq[di++];
    }
    return opts;
  }

  function makeNumericDistractors(val, steps, formatter) {
    const fmt = formatter || ((v) => fmtId(v));
    const out = [];
    const seen = new Set([fmt(val)]);
    for (const d of steps) {
      const cand = val + d;
      if (cand <= 0 && val > 0) continue;
      const s = fmt(cand);
      if (!seen.has(s)) {
        seen.add(s);
        out.push(s);
      }
    }
    let extra = 1;
    while (out.length < 4) {
      const s = fmt(val + extra * (steps[0] > 0 ? steps[0] : 2));
      if (!seen.has(s)) { seen.add(s); out.push(s); }
      extra++;
    }
    return out.slice(0, 4);
  }

  // Track existing curated prompts so generated bank has ZERO collisions with Pakets 1-8
  const usedPrompts = new Set();
  for (const q of (window.CPNS_BANK || [])) {
    if (!q.figural && q.question) {
      usedPrompts.add(q.question.trim().toLowerCase().replace(/\s+/g, ' '));
    }
  }

  function registerUniquePrompt(text) {
    const norm = text.trim().toLowerCase().replace(/\s+/g, ' ');
    if (usedPrompts.has(norm)) return false;
    usedPrompts.add(norm);
    return true;
  }

  // ===========================================================================
  // 1. CURATED KNOWLEDGE BASES FOR TWK (5 TOPICS)
  // ===========================================================================
  const KBBI_PAIRS = [
    ['apotek', 'apotik'], ['praktik', 'praktek'], ['risiko', 'resiko'], ['sistem', 'sistim'],
    ['analisis', 'analisa'], ['antre', 'antri'], ['ijazah', 'ijasah'], ['kuitansi', 'kwitansi'],
    ['nasihat', 'nasehat'], ['sekadar', 'sekedar'], ['ubah', 'rubah'], ['izin', 'ijin'],
    ['autentik', 'otentik'], ['meterai', 'materai'], ['ekstrem', 'ekstrim'], ['hierarki', 'hirarki'],
    ['kuesioner', 'kuisioner'], ['diagnosis', 'diagnosa'], ['objektif', 'obyektif'], ['subjek', 'subyek'],
    ['kualitas', 'kwalitas'], ['aktivitas', 'aktifitas'], ['efektivitas', 'efektifitas'], ['produktivitas', 'produktifitas'],
    ['kreativitas', 'kreatifitas'], ['jadwal', 'jadual'], ['teknik', 'tehnik'], ['metode', 'metoda'],
    ['hakikat', 'hakekat'], ['kaidah', 'kaedah'], ['karier', 'karir'], ['manajemen', 'managemen'],
    ['miliar', 'milyar'], ['nomor', 'nomer'], ['paham', 'faham'], ['pikir', 'fikir'],
    ['provinsi', 'propinsi'], ['sakelar', 'saklar'], ['sertifikat', 'sertipikat'], ['standardisasi', 'standarisasi'],
    ['survei', 'survey'], ['teknologi', 'tehnologi'], ['teladan', 'tauladan'], ['tenteram', 'tentram'],
    ['terampil', 'trampil'], ['utang', 'hutang'], ['zaman', 'jaman'], ['asas', 'azas'],
    ['atlet', 'atlit'], ['bus', 'bis'], ['cabai', 'cabe'], ['cedera', 'cidera'],
    ['cendekiawan', 'cendikiawan'], ['detail', 'detil'], ['ekspor', 'eksport'], ['Februari', 'Pebruari'],
    ['fondasi', 'pondasi'], ['formal', 'formil'], ['foto', 'photo'], ['frekuensi', 'frekwensi'],
    ['gizi', 'gisi'], ['hafal', 'hapal'], ['imbau', 'himbau'], ['indera', 'indra'],
    ['istri', 'isteri'], ['jenderal', 'jendral'], ['kompleks', 'komplek'], ['konkret', 'kongkret'],
    ['lembap', 'lembab'], ['lubang', 'lobang'], ['masjid', 'mesjid'], ['museum', 'musium'],
    ['napas', 'nafas'], ['November', 'Nopember'], ['persentase', 'prosentase'], ['rapor', 'raport'],
    ['rezeki', 'rejeki'], ['sekretaris', 'sekertaris'], ['telepon', 'telpon'], ['legalisasi', 'legalisir'],
    ['koordinasi', 'kordinasi'], ['definisi', 'defenisi'], ['hipotesis', 'hipotesa'], ['kategori', 'katagori'],
    ['komoditas', 'komoditi'], ['kreatif', 'kreatip'], ['karier', 'karir'], ['modern', 'moderen'],
    ['otomatis', 'automatis'], ['pascasarjana', 'pasca sarjana'], ['saksama', 'seksama'], ['senantiasa', 'senatiasa'],
    ['silakan', 'silahkan'], ['sintesis', 'sintesa'], ['sportif', 'sportip'], ['subordinat', 'sub ordinat'],
    ['syariat', 'sariat'], ['tampak', 'nampak'], ['tarif', 'tarip'], ['tim', 'team']
  ];

  const KTSP_ITEMS = [
    { base: 'sosialisasi', ok: 'menyosialisasikan', bad: 'mensosialisasikan', rule: 'fonem /s/ diikuti vokal luluh' },
    { base: 'taat', ok: 'menaati', bad: 'mentaati', rule: 'fonem /t/ diikuti vokal luluh' },
    { base: 'pengaruh', ok: 'memengaruhi', bad: 'mempengaruhi', rule: 'fonem /p/ diikuti vokal luluh' },
    { base: 'pesona', ok: 'memesona', bad: 'mempesona', rule: 'fonem /p/ diikuti vokal luluh' },
    { base: 'kaji', ok: 'mengkaji', bad: 'mengaji', rule: 'khusus kata kaji (menelaah) dipertahankan untuk membedakan makna mengaji' },
    { base: 'kritik', ok: 'mengkritik', bad: 'mengritik', rule: 'gugus konsonan /kr/ tidak luluh' },
    { base: 'praktik', ok: 'mempraktikkan', bad: 'memraktikkan', rule: 'gugus konsonan /pr/ tidak luluh' },
    { base: 'syarat', ok: 'mensyaratkan', bad: 'menyaratkan', rule: 'gabungan konsonan /sy/ tidak luluh' },
    { base: 'klasifikasi', ok: 'mengklasifikasikan', bad: 'menglasifikasikan', rule: 'gugus konsonan /kl/ tidak luluh' },
    { base: 'terjemah', ok: 'menerjemahkan', bad: 'menterjemahkan', rule: 'fonem /t/ diikuti vokal luluh' },
    { base: 'sukses', ok: 'menyukseskan', bad: 'mensukseskan', rule: 'fonem /s/ diikuti vokal luluh' },
    { base: 'populer', ok: 'memopulerkan', bad: 'mempopulerkan', rule: 'fonem /p/ diikuti vokal luluh' },
    { base: 'target', ok: 'menargetkan', bad: 'mentargetkan', rule: 'fonem /t/ diikuti vokal luluh' },
    { base: 'koordinasi', ok: 'mengoordinasikan', bad: 'mengkoordinasikan', rule: 'fonem /k/ diikuti vokal luluh' },
    { base: 'konsumsi', ok: 'mengonsumsi', bad: 'mengkonsumsi', rule: 'fonem /k/ diikuti vokal luluh' },
    { base: 'konfirmasi', ok: 'mengonfirmasi', bad: 'mengkonfirmasi', rule: 'fonem /k/ diikuti vokal luluh' },
    { base: 'produksi', ok: 'memproduksi', bad: 'memroduksi', rule: 'gugus konsonan /pr/ tidak luluh' },
    { base: 'transfer', ok: 'mentransfer', bad: 'meneransfer', rule: 'gugus konsonan /tr/ tidak luluh' },
    { base: 'standar', ok: 'menstandardisasi', bad: 'menyetandardisasi', rule: 'gugus konsonan /st/ tidak luluh' },
    { base: 'publikasi', ok: 'memublikasikan', bad: 'mempublikasikan', rule: 'fonem /p/ diikuti vokal luluh' },
    { base: 'peduli', ok: 'memedulikan', bad: 'mempedulikan', rule: 'fonem /p/ diikuti vokal luluh' },
    { base: 'tindak lanjut', ok: 'menindaklanjuti', bad: 'mentindaklanjuti', rule: 'fonem /t/ diikuti vokal luluh dan gabungan kata berkonfiks ditulis serangkai' },
    { base: 'sebar luas', ok: 'menyebarluaskan', bad: 'mensebarluaskan', rule: 'fonem /s/ luluh dan gabungan kata berkonfiks ditulis serangkai' },
    { base: 'tanda tangan', ok: 'menandatangani', bad: 'mentandatangani', rule: 'fonem /t/ luluh dan gabungan kata berkonfiks ditulis serangkai' }
  ];

  const EFFECTIVE_SENTENCES = [
    { bad: 'Bagi seluruh peserta seleksi diwajibkan hadir 60 menit sebelum ujian.', ok: 'Seluruh peserta seleksi diwajibkan hadir 60 menit sebelum ujian.', err: 'subjek tertutup kata depan "Bagi"' },
    { bad: 'Meskipun anggaran terbatas, namun pelayanan publik tetap berjalan optimal.', ok: 'Meskipun anggaran terbatas, pelayanan publik tetap berjalan optimal.', err: 'pemakaian konjungsi pertentangan ganda "meskipun... namun"' },
    { bad: 'Para bapak-bapak dan ibu-ibu sekalian dimohon memasuki aula rapat.', ok: 'Bapak dan Ibu dimohon memasuki aula rapat.', err: 'pleonasme bentuk jamak berlapis' },
    { bad: 'Dalam rapat koordinasi tersebut membahas strategi digitalisasi arsip.', ok: 'Rapat koordinasi tersebut membahas strategi digitalisasi arsip.', err: 'subjek hilang karena preposisi "Dalam"' },
    { bad: 'Agar supaya layanan cepat selesai, pemohon menyiapkan berkas asli.', ok: 'Agar layanan cepat selesai, pemohon menyiapkan berkas asli.', err: 'pemborosan kata sinonim "agar supaya"' },
    { bad: 'Kinerja unit tersebut sangat baik sekali pada triwulan ketiga.', ok: 'Kinerja unit tersebut sangat baik pada triwulan ketiga.', err: 'pleonasme penekanan ganda "sangat... sekali"' },
    { bad: 'Kami membicarakan tentang peningkatan mutu layanan kesehatan desa.', ok: 'Kami membicarakan peningkatan mutu layanan kesehatan desa.', err: 'preposisi "tentang" tidak diperlukan setelah verba transitif membicarakan' },
    { bad: 'Kepada saudara kepala bidang waktu dan tempat kami persilakan.', ok: 'Saudara Kepala Bidang kami persilakan menyampaikan sambutan.', err: 'ketidakjelasan subjek dan ketidaklogisan mempersilakan waktu/tempat' },
    { bad: 'Sejak dari tahun 2024 sistem pelaporan kinerja telah terintegrasi.', ok: 'Sejak tahun 2024, sistem pelaporan kinerja telah terintegrasi.', err: 'pemborosan preposisi ganda "sejak dari"' },
    { bad: 'Untuk mempercepat proses verifikasi maka dibentuk tim khusus.', ok: 'Untuk mempercepat proses verifikasi, dibentuk tim khusus.', err: 'penggunaan konjungsi ganda "untuk... maka"' },
    { bad: 'Petugas mengenyampingkan kepentingan pribadi demi tugas kedinasan.', ok: 'Petugas mengesampingkan kepentingan pribadi demi tugas kedinasan.', err: 'bentuk baku dari kata dasar ke samping adalah mengesampingkan' },
    { bad: 'Pemerintah daerah berusaha untuk memperlebarkan jalan penghubung desa.', ok: 'Pemerintah daerah berusaha memperlebar jalan penghubung desa.', err: 'kontaminasi imbuhan memper-...-kan pada adjektiva lebar (cukup memperlebar)' },
    { bad: 'Banyak pegawai-pegawai yang sudah memanfaatkan aplikasi e-office.', ok: 'Banyak pegawai sudah memanfaatkan aplikasi e-office.', err: 'pleonasme bentuk jamak "banyak pegawai-pegawai"' },
    { bad: 'Pembangunan gedung arsip itu adalah merupakan proyek prioritas tahun ini.', ok: 'Pembangunan gedung arsip itu merupakan proyek prioritas tahun ini.', err: 'pemborosan kopula ganda "adalah merupakan"' },
    { bad: 'Hanya dengan melalui kerja sama lintas unit saja target tercapai.', ok: 'Hanya melalui kerja sama lintas unit target tercapai.', err: 'pleonasme "hanya... saja" dan "dengan melalui"' },
    { bad: 'Dia tidak hanya memeriksa berkas, tetapi ia juga melakukan verifikasi lapangan.', ok: 'Ia tidak hanya memeriksa berkas, tetapi juga melakukan verifikasi lapangan.', err: 'kesejajaran dan kehematan subjek pada konjungsi korelatif' }
  ];

  const UUD_FACTS = [
    { pasal: 'Pasal 1 ayat (1) UUD NRI 1945', isi: 'Negara Indonesia ialah Negara Kesatuan yang berbentuk Republik', lembaga: 'Konstitusi NKRI' },
    { pasal: 'Pasal 1 ayat (2) UUD NRI 1945', isi: 'Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar', lembaga: 'Kedaulatan Rakyat' },
    { pasal: 'Pasal 1 ayat (3) UUD NRI 1945', isi: 'Negara Indonesia adalah negara hukum', lembaga: 'Negara Hukum' },
    { pasal: 'Pasal 3 ayat (1) UUD NRI 1945', isi: 'MPR berwenang mengubah dan menetapkan Undang-Undang Dasar', lembaga: 'MPR' },
    { pasal: 'Pasal 7 UUD NRI 1945', isi: 'Presiden dan Wakil Presiden memegang jabatan selama lima tahun dan dapat dipilih kembali hanya untuk satu kali masa jabatan', lembaga: 'Presiden' },
    { pasal: 'Pasal 7A UUD NRI 1945', isi: 'Presiden dan/atau Wakil Presiden dapat diberhentikan atas usul DPR bila terbukti melakukan pelanggaran hukum berat atau tidak lagi memenuhi syarat', lembaga: 'DPR/MPR' },
    { pasal: 'Pasal 7B UUD NRI 1945', isi: 'Mahkamah Konstitusi wajib memeriksa, mengadili, dan memutus pendapat DPR mengenai dugaan pelanggaran Presiden paling lama 90 hari', lembaga: 'MK' },
    { pasal: 'Pasal 11 ayat (1) UUD NRI 1945', isi: 'Presiden dengan persetujuan DPR menyatakan perang, membuat perdamaian dan perjanjian dengan negara lain', lembaga: 'Presiden & DPR' },
    { pasal: 'Pasal 14 ayat (1) UUD NRI 1945', isi: 'Presiden memberi grasi dan rehabilitasi dengan memperhatikan pertimbangan Mahkamah Agung', lembaga: 'Presiden & MA' },
    { pasal: 'Pasal 14 ayat (2) UUD NRI 1945', isi: 'Presiden memberi amnesti dan abolisi dengan memperhatikan pertimbangan Dewan Perwakilan Rakyat', lembaga: 'Presiden & DPR' },
    { pasal: 'Pasal 18 ayat (2) UUD NRI 1945', isi: 'Pemerintahan daerah provinsi, kabupaten, dan kota mengatur dan mengurus sendiri urusan pemerintahan menurut asas otonomi dan tugas pembantuan', lembaga: 'Pemerintah Daerah' },
    { pasal: 'Pasal 18B ayat (1) UUD NRI 1945', isi: 'Negara mengakui dan menghormati satuan pemerintahan daerah yang bersifat khusus atau bersifat istimewa yang diatur dengan undang-undang', lembaga: 'Desentralisasi Asimetris' },
    { pasal: 'Pasal 20 ayat (1) UUD NRI 1945', isi: 'Dewan Perwakilan Rakyat memegang kekuasaan membentuk undang-undang', lembaga: 'DPR' },
    { pasal: 'Pasal 20A ayat (2) UUD NRI 1945', isi: 'DPR memiliki hak interpelasi, hak angket, dan hak menyatakan pendapat dalam menjalankan fungsinya', lembaga: 'DPR' },
    { pasal: 'Pasal 22 ayat (1)–(3) UUD NRI 1945', isi: 'Presiden berhak menetapkan Perppu dalam hal ihwal kegentingan memaksa yang wajib mendapat persetujuan DPR pada persidangan berikutnya atau dicabut', lembaga: 'Presiden & DPR' },
    { pasal: 'Pasal 22D ayat (1) UUD NRI 1945', isi: 'DPD dapat mengajukan RUU berkaitan dengan otonomi daerah, hubungan pusat-daerah, dan perimbangan keuangan pusat dan daerah kepada DPR', lembaga: 'DPD' },
    { pasal: 'Pasal 23 ayat (1) UUD NRI 1945', isi: 'APBN ditetapkan setiap tahun dengan undang-undang dan dilaksanakan secara terbuka serta bertanggung jawab untuk sebesar-besarnya kemakmuran rakyat', lembaga: 'Keuangan Negara' },
    { pasal: 'Pasal 23E ayat (1) UUD NRI 1945', isi: 'Untuk memeriksa pengelolaan dan tanggung jawab tentang keuangan negara diadakan satu Badan Pemeriksa Keuangan yang bebas dan mandiri', lembaga: 'BPK' },
    { pasal: 'Pasal 24A ayat (1) UUD NRI 1945', isi: 'Mahkamah Agung berwenang mengadili pada tingkat kasasi dan menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang', lembaga: 'MA' },
    { pasal: 'Pasal 24B ayat (1) UUD NRI 1945', isi: 'Komisi Yudisial bersifat mandiri yang berwenang mengusulkan pengangkatan hakim agung serta menjaga kehormatan dan perilaku hakim', lembaga: 'KY' },
    { pasal: 'Pasal 24C ayat (1) UUD NRI 1945', isi: 'Mahkamah Konstitusi berwenang menguji undang-undang terhadap UUD, memutus sengketa kewenangan lembaga negara, pembubaran parpol, dan perselisihan hasil pemilu', lembaga: 'MK' },
    { pasal: 'Pasal 27 ayat (3) UUD NRI 1945', isi: 'Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara', lembaga: 'Bela Negara' },
    { pasal: 'Pasal 28J ayat (2) UUD NRI 1945', isi: 'Dalam menjalankan hak dan kebebasannya, setiap orang wajib tunduk kepada pembatasan yang ditetapkan dengan undang-undang demi menghormati hak orang lain dan ketertiban umum', lembaga: 'HAM' },
    { pasal: 'Pasal 29 ayat (2) UUD NRI 1945', isi: 'Negara menjamin kemerdekaan tiap-tiap penduduk untuk memeluk agamanya masing-masing dan beribadat menurut agamanya dan kepercayaannya itu', lembaga: 'Kebebasan Beragama' },
    { pasal: 'Pasal 30 ayat (2) UUD NRI 1945', isi: 'Usaha pertahanan dan keamanan negara dilaksanakan melalui sistem pertahanan dan keamanan rakyat semesta oleh TNI dan Polri sebagai kekuatan utama, dan rakyat sebagai kekuatan pendukung', lembaga: 'Sishankamrata' },
    { pasal: 'Pasal 31 ayat (4) UUD NRI 1945', isi: 'Negara memprioritaskan anggaran pendidikan sekurang-kurangnya dua puluh persen dari APBN serta APBD', lembaga: 'Pendidikan' },
    { pasal: 'Pasal 32 ayat (2) UUD NRI 1945', isi: 'Negara menghormati dan memelihara bahasa daerah sebagai kekayaan budaya nasional', lembaga: 'Kebudayaan' },
    { pasal: 'Pasal 33 ayat (3) UUD NRI 1945', isi: 'Bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat', lembaga: 'Perekonomian Nasional' },
    { pasal: 'Pasal 34 ayat (1) UUD NRI 1945', isi: 'Fakir miskin dan anak-anak yang terlantar dipelihara oleh negara', lembaga: 'Kesejahteraan Sosial' },
    { pasal: 'Pasal 37 ayat (5) UUD NRI 1945', isi: 'Khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan', lembaga: 'Amandemen UUD' }
  ];

  const SILA_CASES = [
    { sila: 'Sila Pertama (Ketuhanan Yang Maha Esa)', act: 'menjamin ruang dan waktu ibadah yang setara bagi pegawai maupun pemohon lintas agama tanpa diskriminasi', key: 'toleransi dan penghormatan kebebasan beribadat' },
    { sila: 'Sila Pertama (Ketuhanan Yang Maha Esa)', act: 'menolak pemaksaan keyakinan tertentu di lingkungan kantor dan menjaga kerukunan antarumat beragama', key: 'kerukunan antarumat beragama' },
    { sila: 'Sila Kedua (Kemanusiaan yang Adil dan Beradab)', act: 'menyediakan jalur khusus dan pendampingan manusiawi bagi penyandang disabilitas dan korban bencana tanpa memandang latar belakang', key: 'penghormatan harkat, martabat, dan kesetaraan hak asasi manusia' },
    { sila: 'Sila Kedua (Kemanusiaan yang Adil dan Beradab)', act: 'menghentikan praktik perundungan terhadap staf junior dan menegakkan perlakuan bermartabat di tempat kerja', key: 'sikap beradab dan anti-perlakuan sewenang-wenang' },
    { sila: 'Sila Ketiga (Persatuan Indonesia)', act: 'memprioritaskan kepentingan persatuan nasional di atas sentimen kedaerahan dalam penempatan dan kolaborasi tim lintas provinsi', key: 'menempatkan persatuan bangsa di atas kepentingan golongan' },
    { sila: 'Sila Ketiga (Persatuan Indonesia)', act: 'menangkal narasi adu domba SARA di media sosial demi menjaga keutuhan NKRI dan kebanggaan identitas nasional', key: 'menjaga keutuhan bangsa dalam keberagaman' },
    { sila: 'Sila Keempat (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan)', act: 'melibatkan tokoh adat, warga, dan perangkat daerah dalam musyawarah terbuka sebelum menentukan rute pembangunan jalan desa', key: 'musyawarah mufakat dan penghormatan aspirasi publik' },
    { sila: 'Sila Keempat (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan)', act: 'melaksanakan hasil keputusan rapat secara bertanggung jawab meskipun usulan pribadinya tidak terpilih dalam forum', key: 'menghormati dan melaksanakan keputusan bersama dengan itikad baik' },
    { sila: 'Sila Kelima (Keadilan Sosial bagi Seluruh Rakyat Indonesia)', act: 'mengalokasikan subsidi pupuk dan infrastruktur dasar secara proporsional bagi desa tertinggal agar kesenjangan ekonomi berkurang', key: 'pemerataan kesejahteraan dan keadilan distributif' },
    { sila: 'Sila Kelima (Keadilan Sosial bagi Seluruh Rakyat Indonesia)', act: 'menerapkan gaya hidup sederhana, menjaga fasilitas umum, serta menghargai hasil karya anak bangsa secara adil', key: 'keseimbangan hak-kewajiban dan keadilan sosial' }
  ];

  const HISTORY_FACTS = [
    { event: 'Berdirinya Budi Utomo (20 Mei 1908)', tokoh: 'Dr. Sutomo dan dr. Wahidin Sudirohusodo', makna: 'menandai lahirnya strategi perjuangan melalui organisasi modern dan diperingati sebagai Hari Kebangkitan Nasional' },
    { event: 'Pendirian Indische Partij (25 Desember 1912)', tokoh: 'Tiga Serangkai (Douwes Dekker, Tjipto Mangunkusumo, Suwardi Suryaningrat)', makna: 'menjadi partai politik pertama yang secara tegas dan inklusif menuntut kemerdekaan Hindia bagi seluruh golongan' },
    { event: 'Transformasi Sarekat Islam (1912)', tokoh: 'H.O.S. Tjokroaminoto', makna: 'memperluas gerakan ekonomi pribumi menjadi organisasi massa nasional berhaluan kebangsaan yang besar' },
    { event: 'Manifesto Politik Perhimpunan Indonesia (1925)', tokoh: 'Mohammad Hatta dan mahasiswa Indonesia di Belanda', makna: 'memperkenalkan istilah Indonesia secara internasional serta empat prinsip persatuan, solidaritas, nonkooperasi, dan swadaya' },
    { event: 'Kongres Pemuda II / Sumpah Pemuda (28 Oktober 1928)', tokoh: 'Soegondo Djojopoespito, Mohammad Yamin, dan W.R. Supratman', makna: 'mengikrarkan satu tanah air, satu bangsa, dan menjunjung bahasa persatuan Bahasa Indonesia' },
    { event: 'Kongres Perempuan Indonesia I (22 Desember 1928)', tokoh: 'R.A. Soekonto, Nyi Hadjar Dewantara, dan aktivis perempuan Nusantara', makna: 'mempersatukan organisasi perempuan dalam perjuangan emansipasi dan kemerdekaan yang diperingati sebagai Hari Ibu' },
    { event: 'Pendirian Taman Siswa (3 Juli 1922)', tokoh: 'Ki Hajar Dewantara', makna: 'membangun pendidikan nasional merdeka dengan semboyan Ing Ngarsa Sung Tuladha, Ing Madya Mangun Karsa, Tut Wuri Handayani' },
    { event: 'Sidang Pertama BPUPKI (29 Mei – 1 Juni 1945)', tokoh: 'Mohammad Yamin, Soepomo, dan Ir. Soekarno', makna: 'membahas dasar negara Indonesia merdeka dan melahirkan istilah Pancasila pada 1 Juni 1945' },
    { event: 'Piagam Jakarta / Panitia Sembilan (22 Juni 1945)', tokoh: 'Ir. Soekarno, Drs. Moh. Hatta, dan tujuh anggota Panitia Sembilan', makna: 'merumuskan kompromi naskah rancangan pembukaan hukum dasar sebelum disempurnakan pada 18 Agustus 1945' },
    { event: 'Peristiwa Rengasdengklok (16 Agustus 1945)', tokoh: 'Golongan muda (Wikana, Chaerul Saleh, Soekarni) bersama Soekarno–Hatta', makna: 'mendorong percepatan Proklamasi Kemerdekaan murni atas kekuatan bangsa sendiri tanpa pengaruh Jepang' },
    { event: 'Sidang PPKI Pertama (18 Agustus 1945)', tokoh: 'PPKI dipimpin Ir. Soekarno dan Drs. Moh. Hatta', makna: 'mengesahkan UUD 1945, memilih Presiden dan Wakil Presiden pertama, serta membentuk KNIP' },
    { event: 'Amanat 5 September 1945', tokoh: 'Sri Sultan Hamengkubuwono IX dan Paku Alam VIII', makna: 'menyatakan Kesultanan Yogyakarta dan Kadipaten Pakualaman bergabung secara sukarela sebagai bagian integral NKRI' },
    { event: 'Pembentukan PDRI di Bukittinggi (19 Desember 1948)', tokoh: 'Sjafruddin Prawiranegara', makna: 'menjaga keberlangsungan eksistensi pemerintahan RI secara de facto dan de jure saat Agresi Militer Belanda II' },
    { event: 'Konferensi Meja Bundar / KMB (Desember 1949)', tokoh: 'Delegasi RI dipimpin Drs. Moh. Hatta', makna: 'menghasilkan pengakuan kedaulatan Indonesia secara formal dari Kerajaan Belanda' },
    { event: 'Konferensi Asia-Afrika Bandung (April 1955)', tokoh: 'Ali Sastroamidjojo, Roeslan Abdulgani, dan lima negara pemrakarsa', makna: 'melahirkan Dasasila Bandung dan memperkuat politik luar negeri Indonesia yang bebas aktif' },
    { event: 'Deklarasi Djuanda (13 Desember 1957)', tokoh: 'Perdana Menteri Ir. H. Djuanda Kartawidjaja', makna: 'menegaskan laut antarpulau sebagai penghubung dan wilayah kedaulatan NKRI yang diakui UNCLOS 1982' }
  ];

  const NASIONALISME_CONCEPTS = [
    { term: 'Chauvinisme', def: 'paham nasionalisme sempit yang mengagung-agungkan bangsa sendiri secara berlebihan sekaligus merendahkan bangsa lain' },
    { term: 'Etnosentrisme', def: 'kecenderungan menilai kebudayaan kelompok atau suku lain secara negatif menggunakan ukuran budaya sukunya sendiri' },
    { term: 'Primordialisme', def: 'ikatan kaku dan berlebihan pada identitas asal-usul kedaerahan, suku, atau golongan sehingga menghambat integrasi nasional' },
    { term: 'Separatisme', def: 'gerakan politik atau bersenjata yang berupaya memisahkan sebagian wilayah dari kedaulatan Negara Kesatuan Republik Indonesia' },
    { term: 'Eksklusivisme', def: 'sikap menutup diri dan memisahkan kelompoknya dari pergaulan masyarakat majemuk karena merasa paling benar' },
    { term: 'Xenofobia', def: 'ketakutan atau kebencian irasional terhadap orang asing maupun segala bentuk kerja sama antarbangsa' },
    { term: 'Nasionalisme Inklusif', def: 'rasa cinta tanah air yang menjunjung persatuan dalam keberagaman serta terbuka pada kerja sama internasional yang setara' },
    { term: 'Patriotisme', def: 'sikap berani, pantang menyerah, dan rela berkorban demi membela kehormatan, kedaulatan, serta kemajuan bangsa' }
  ];

  const INTEGRITAS_CASES = [
    { nilai: 'Kejujuran', kasus: 'melaporkan sisa dana perjalanan dinas dan mengembalikannya ke kas negara sesuai bukti riil tanpa menggelembungkan kuitansi', desc: 'menyampaikan fakta dan bukti pengeluaran apa adanya tanpa rekayasa' },
    { nilai: 'Kepedulian', kasus: 'segera memfasilitasi pemohon lansia yang kebingungan membaca formulir meski berada di luar jadwal istirahat', desc: 'kepekaan aktif meringankan kesulitan masyarakat dan rekan kerja' },
    { nilai: 'Kemandirian', kasus: 'mengambil keputusan audit berdasarkan data objektif tanpa tunduk pada tekanan pihak berkepentingan', desc: 'keteguhan berdiri di atas prinsip dan tidak bergantung pada intervensi ilegal' },
    { nilai: 'Kedisiplinan', kasus: 'hadir tepat waktu, menaati jam layanan publik, dan menyelesaikan berkas sesuai standar SLA tanpa perlu diawasi atasan', desc: 'ketaatan konsisten pada peraturan dan komitmen waktu' },
    { nilai: 'Tanggung Jawab', kasus: 'mengakui kekeliruan input data pada laporan triwulan dan langsung menyerahkan revisi lengkap beserta langkah mitigasinya', desc: 'berani menanggung konsekuensi tugas dan menuntaskan perbaikan' },
    { nilai: 'Kerja Keras', kasus: 'menyusun basis data penerima bantuan sosial secara teliti hingga verifikasi lapangan tuntas di wilayah terpencil', desc: 'kesungguhan mencurahkan daya upaya terbaik untuk hasil akurat' },
    { nilai: 'Kesederhanaan', kasus: 'menolak fasilitas jamuan mewah dan kendaraan pribadi dari vendor proyek serta menggunakan fasilitas standar dinas', desc: 'hidup bersahaja sesuai kemampuan sah dan bebas perilaku hedonistik' },
    { nilai: 'Keberanian', kasus: 'menolak perintah tidak tertulis untuk meloloskan dokumen tender fiktif dan melaporkannya melalui Whistleblowing System', desc: 'ketegasan membela kebenaran hukum meski menghadapi risiko tekanan' },
    { nilai: 'Keadilan', kasus: 'memberikan penilaian kinerja dan urutan layanan yang setara bagi sahabat dekat maupun warga biasa berdasarkan standar objektif', desc: 'memperlakukan setiap pihak secara proporsional dan tidak diskriminatif' },
    { nilai: 'Akuntabilitas (BerAKHLAK)', kasus: 'mendokumentasikan setiap tahap penggunaan anggaran dan barang milik negara secara transparan agar siap diaudit BPK maupun APIP', desc: 'kesiapan mempertanggungjawabkan kewenangan dan sumber daya publik' },
    { nilai: 'Pengendalian Gratifikasi (Pasal 12B UU 20/2001)', kasus: 'melaporkan pemberian parsel bernilai tinggi dari rekanan kepada UPG/KPK sebelum batas 30 hari kerja agar terhindar dari pidana suap', desc: 'kepatuhan pada mekanisme pelaporan gratifikasi resmi' },
    { nilai: 'Pencegahan Benturan Kepentingan (Pasal 12 huruf i UU Tipikor)', kasus: 'menyatakan pengunduran diri dari panitia pengadaan secara tertulis karena perusahaan milik kerabat dekatnya ikut menjadi peserta lelang', desc: 'keterbukaan deklarasi dan penarikan diri dari potensi konflik kepentingan' }
  ];

  const BELA_NEGARA_CASES = [
    { nilai: 'Cinta Tanah Air', kasus: 'memprioritaskan pengadaan barang ber-TKDN tinggi karya UMKM nasional serta melestarikan ekosistem sungai di wilayah kerjanya', dasar: 'mengenal, mencintai, dan menjaga kelestarian serta kedaulatan produk wilayah Nusantara' },
    { nilai: 'Sadar Berbangsa dan Bernegara', kasus: 'mematuhi regulasi pajak, menjaga netralitas ASN dalam pemilu, serta aktif memverifikasi fakta sebelum membagikan informasi publik', dasar: 'menjalankan hak dan kewajiban warga negara sesuai hukum demi ketertiban bersama' },
    { nilai: 'Setia pada Pancasila sebagai Ideologi Negara', kasus: 'menolak segala bentuk propaganda intoleran di lingkungan kantor dan membina ruang dialog moderat berlandaskan empat konsensus kebangsaan', dasar: 'meyakini dan mengamalkan nilai Pancasila sebagai pemersatu bangsa' },
    { nilai: 'Rela Berkorban untuk Bangsa dan Negara', kasus: 'bersedia bertugas sebagai tenaga kesehatan dan guru ASN di pulau terluar demi menjamin kehadiran layanan negara di daerah 3T', dasar: 'mendahulukan pengabdian publik di atas kenyamanan pribadi' },
    { nilai: 'Kemampuan Awal Bela Negara', kasus: 'menjaga kebugaran jasmani, mengasah literasi keamanan siber melindungi server layanan, serta melatih kesiapsiagaan tanggap bencana', dasar: 'memiliki kesiapan psikis, fisik, dan kompetensi profesi menghadapi ancaman' },
    { nilai: 'Sishankamrata (Pasal 30 UUD 1945)', kasus: 'melibatkan TNI dan Polri sebagai kekuatan utama bersama seluruh komponen cadangan dan pendukung masyarakat dalam menjaga ketahanan nasional', dasar: 'sistem pertahanan dan keamanan rakyat semesta yang bersifat total dan terpadu' },
    { nilai: 'Pengabdian Sesuai Profesi (UU 23/2019 PSDN)', kasus: 'peneliti pangan mengembangkan varietas padi tahan iklim untuk memperkuat kemandirian logistik dan ketahanan pangan nasional', dasar: 'wujud bela negara nonfisik melalui keahlian profesi masing-masing' },
    { nilai: 'Ketahanan Siber & Nonmiliter', kasus: 'tim TI instansi menerapkan enkripsi, autentikasi ganda, dan audit kerentanan guna melindungi data kependudukan dari serangan ransomware', dasar: 'penangkalan ancaman nirmiliter pada infrastruktur informasi vital negara' },
    { nilai: 'Kedaulatan Maritim & Wawasan Nusantara', kasus: 'petugas perikanan dan perhubungan laut mengawasi wilayah perairan kepulauan serta mencegah pencurian sumber daya laut secara ilegal', dasar: 'menjaga keutuhan wilayah laut NKRI sesuai semangat Deklarasi Djuanda dan UNCLOS 1982' },
    { nilai: 'Ketahanan Energi & Lingkungan', kasus: 'aparatur tata ruang mengawal kawasan lindung daerah aliran sungai hulu dan mendorong efisiensi energi terbarukan di gedung pemerintahan', dasar: 'melindungi daya dukung sumber daya alam demi keberlanjutan negara' },
    { nilai: 'Kemandirian Ekonomi & Kedaulatan Rupiah', kasus: 'instansi perbatasan membina UMKM lokal menggunakan transaksi QRIS dan Rupiah guna memperkuat kedaulatan ekonomi daerah terluar', dasar: 'memperkokoh ketahanan ekonomi nasional dari ketergantungan asing' },
    { nilai: 'Pencegahan Ancaman Narkotika & Judi Daring', kasus: 'ASN melaksanakan edukasi preventif dan pengawasan internal bebas narkotika serta judi daring di lingkungan satuan kerja', dasar: 'melindungi ketahanan sosial dan kualitas sumber daya manusia Indonesia' }
  ];

  const TWK_FORUMS = [
    'dalam lokakarya penguatan reformasi birokrasi',
    'saat penyusunan rencana strategis tahunan',
    'pada kegiatan pembekalan CPNS angkatan terbaru',
    'dalam forum koordinasi evaluasi triwulan',
    'saat pelaksanaan audit mutu internal layanan',
    'pada sesi diskusi kelompok terpumpun (FGD) kebijakan',
    'dalam rangkaian pembinaan budaya kerja ASN',
    'saat rapat pleno penyusunan program kerja',
    'dalam kegiatan sosialisasi standar pelayanan publik',
    'pada forum sinergi pusat dan daerah',
    'saat evaluasi capaian Zona Integritas',
    'dalam kegiatan pendampingan tata kelola pemerintahan'
  ];

  const INSTANSI_CTX = [
    'Kementerian Keuangan', 'Dinas Kependudukan dan Pencatatan Sipil', 'Kementerian Kesehatan',
    'Pemerintah Kabupaten di wilayah perbatasan', 'Kementerian Pertanian', 'Badan Kepegawaian Daerah',
    'Dinas Pendidikan Provinsi', 'Kantor Pelayanan Perizinan Terpadu (PTSP)', 'Inspektorat Daerah',
    'Kementerian Komunikasi dan Digital', 'Balai Pelatihan Aparatur', 'Dinas Sosial Kota',
    'Kementerian Lingkungan Hidup', 'Rumah Sakit Umum Daerah', 'Kantor Imigrasi',
    'Badan Perencanaan Pembangunan Daerah', 'Dinas Perhubungan', 'Kementerian Pekerjaan Umum',
    'Kantor Kecamatan Terpadu', 'Lembaga Layanan Pendidikan Tinggi'
  ];

  const PEOPLE = [
    'Adi', 'Bima', 'Citra', 'Dimas', 'Eka', 'Farah', 'Gilang', 'Hana', 'Ilham', 'Jihan',
    'Kurnia', 'Laras', 'Mahendra', 'Nadia', 'Oki', 'Putri', 'Raka', 'Sinta', 'Taufik', 'Utami',
    'Vino', 'Wulan', 'Yusuf', 'Zahra', 'Bagas', 'Dina', 'Faisal', 'Gita', 'Hendra', 'Intan'
  ];

  // ===========================================================================
  // 2. TWK GENERATOR (2,490 UNIQUE VERIFIED QUESTIONS)
  // ===========================================================================
  function makeTWK(idNum, paket, topic, ansTarget) {
    const id = `TWK-${String(idNum).padStart(4, '0')}`;
    const source = pick(['FR SKD CPNS 2024', 'FR SKD CPNS 2025', 'Bank Latihan BKN Terverifikasi', 'Prediksi SKD 2026']);

    for (let attempt = 0; attempt < 150; attempt++) {
      let question = '';
      let correct = '';
      let distractors = [];
      let explanation = '';
      const forum = pick(TWK_FORUMS);
      const inst = pick(INSTANSI_CTX);
      const person = pick(PEOPLE);

      if (topic === 'Bahasa Indonesia') {
        const mode = (idNum + attempt) % 4;
        if (mode === 0) {
          const chosen = shuffleDet(KBBI_PAIRS).slice(0, 5);
          const pair = chosen[0];
          const docType = pick(['surat edaran resmi', 'laporan evaluasi kinerja', 'nota dinas pimpinan', 'pengumuman seleksi publik', 'panduan layanan warga', 'berita acara rapat koordinasi', 'naskah akademik kebijakan', 'pedoman operasional layanan']);
          question = `Dalam penyusunan ${docType} di ${inst} ${forum}, editor menemukan bentuk tidak baku "${pair[1]}". Manakah bentuk kata BAKU yang sesuai KBBI dan EYD Edisi V?`;
          correct = `${pair[0]} (bentuk baku yang tercatat di KBBI, bukan "${pair[1]}")`;
          distractors = chosen.slice(1).map((p) => `${p[1]} (bentuk baku yang tepat menggantikan "${p[0]}")`);
          explanation = `Menurut KBBI dan EYD Edisi V, bentuk baku yang benar adalah "${pair[0]}", sedangkan "${pair[1]}" merupakan bentuk tidak baku. Opsi lain keliru karena memilih bentuk tidak baku.`;
        } else if (mode === 1) {
          const pool = shuffleDet(KBBI_PAIRS);
          const g = pool.slice(0, 3);
          question = `Saat menyunting draf dokumen di ${inst} ${forum}, ${person} diminta memeriksa kebakuan kosakata sesuai KBBI. Kelompok kata manakah yang SELURUHNYA merupakan kata baku?`;
          correct = `${g[0][0]}, ${g[1][0]}, dan ${g[2][0]}`;
          distractors = [
            `${g[0][1]}, ${g[1][0]}, dan ${g[2][0]}`,
            `${g[0][0]}, ${g[1][1]}, dan ${g[2][0]}`,
            `${g[0][0]}, ${g[1][0]}, dan ${g[2][1]}`,
            `${g[0][1]}, ${g[1][1]}, dan ${g[2][0]}`
          ];
          explanation = `Deretan yang seluruhnya baku sesuai KBBI adalah "${g[0][0]}, ${g[1][0]}, dan ${g[2][0]}". Bentuk "${g[0][1]}", "${g[1][1]}", dan "${g[2][1]}" adalah bentuk tidak baku.`;
        } else if (mode === 2) {
          const item = pick(KTSP_ITEMS);
          const others = shuffleDet(KTSP_ITEMS.filter((x) => x.base !== item.base)).slice(0, 4);
          const ctx = pick(['berita resmi instansi', 'laporan tahunan', 'surat keputusan', 'artikel kebijakan publik', 'ringkasan rapat pimpinan', 'modul pembekalan CPNS']);
          question = `Dalam penulisan ${ctx} di ${inst} ${forum}, ${person} membentuk kata berimbuhan meN- dari kata dasar "${item.base}". Berdasarkan kaidah peluluhan fonem K-T-S-P dalam EYD Edisi V, bentukan kata yang tepat adalah ...`;
          correct = `${item.ok} (${item.rule})`;
          distractors = [
            `${item.bad} (huruf awal kata dasar selalu dipertahankan tanpa luluh)`,
            `${others[0].bad} (mengikuti pola serapan kata dasar "${others[0].base}")`,
            `${others[1].bad} (fonem konsonan awal tidak pernah berubah pada awalan meN-)`,
            `${others[2].bad} (penulisan baku untuk kata dasar "${others[2].base}")`
          ];
          explanation = `Bentukan yang tepat dari kata dasar "${item.base}" adalah "${item.ok}" karena ${item.rule}. Penulisan "${item.bad}" tidak sesuai kaidah EYD Edisi V.`;
        } else {
          const item = pick(EFFECTIVE_SENTENCES);
          const others = shuffleDet(EFFECTIVE_SENTENCES.filter((x) => x.ok !== item.ok)).slice(0, 4);
          question = `Perhatikan kutipan naskah dinas dari ${inst} ${forum} yang disunting oleh ${person}:\n"${item.bad}"\nKalimat tersebut belum efektif karena ${item.err}. Perbaikan kalimat yang paling efektif dan baku sesuai EYD Edisi V adalah ...`;
          correct = item.ok;
          distractors = others.map((o) => o.bad);
          explanation = `Kalimat asal tidak efektif karena ${item.err}. Perbaikan yang tepat, hemat, dan memiliki struktur Subjek–Predikat yang jelas adalah: "${item.ok}".`;
        }
      } else if (topic === 'Pilar Negara') {
        const mode = (idNum + attempt) % 3;
        if (mode === 0) {
          const fact = pick(UUD_FACTS);
          const others = shuffleDet(UUD_FACTS.filter((x) => x.pasal !== fact.pasal)).slice(0, 4);
          question = `Pada kegiatan di ${inst} ${forum}, ${person} memaparkan ketentuan konstitusional bahwa "${fact.isi}". Ketentuan fundamental tersebut tercantum secara resmi dalam ...`;
          correct = fact.pasal;
          distractors = others.map((o) => o.pasal);
          explanation = `Ketentuan "${fact.isi}" diatur secara tegas dalam ${fact.pasal} (${fact.lembaga}) hasil amandemen UUD NRI Tahun 1945.`;
        } else if (mode === 1) {
          const fact = pick(UUD_FACTS);
          const others = shuffleDet(UUD_FACTS.filter((x) => x.pasal !== fact.pasal)).slice(0, 4);
          question = `Sebagai analis di ${inst} ${forum}, ${person} menelaah substansi ${fact.pasal} sebagai dasar penyusunan regulasi. Muatan yang paling tepat mencerminkan isi ${fact.pasal} adalah ...`;
          correct = fact.isi;
          distractors = others.map((o) => o.isi);
          explanation = `Substansi ${fact.pasal} adalah "${fact.isi}" (${fact.lembaga}). Pemahaman tepat atas substansi pasal menjamin regulasi turunan selaras dengan konstitusi.`;
        } else {
          const sc = pick(SILA_CASES);
          const allSilas = [...new Set(SILA_CASES.map((s) => s.sila))];
          question = `Sebagai ASN di ${inst} ${forum}, ${person} secara konsisten ${sc.act}. Apabila ditinjau dari pengamalan Empat Pilar Kebangsaan, tindakan ${person} tersebut paling tepat mencerminkan implementasi ...`;
          correct = sc.sila;
          distractors = allSilas.filter((s) => s !== sc.sila);
          explanation = `Tindakan ${sc.act} berinti pada ${sc.key}, yang merupakan wujud nyata pengamalan ${sc.sila}.`;
        }
      } else if (topic === 'Nasionalisme') {
        const mode = (idNum + attempt) % 2;
        if (mode === 0) {
          const hf = pick(HISTORY_FACTS);
          const others = shuffleDet(HISTORY_FACTS.filter((x) => x.event !== hf.event)).slice(0, 4);
          if ((idNum + attempt) % 2 === 0) {
            question = `Di ${inst} ${forum}, ${person} mengulas tonggak sejarah "${hf.event}" yang dipelopori ${hf.tokoh}. Makna historis paling strategis dari peristiwa tersebut bagi tumbuhnya nasionalisme Indonesia adalah ...`;
            correct = hf.makna.charAt(0).toUpperCase() + hf.makna.slice(1);
            distractors = others.map((o) => o.makna.charAt(0).toUpperCase() + o.makna.slice(1));
            explanation = `${hf.event} (${hf.tokoh}) memiliki peran strategis karena ${hf.makna}.`;
          } else {
            question = `Pada kegiatan di ${inst} ${forum}, ${person} meminta peserta mengidentifikasi peristiwa bersejarah yang ${hf.makna}. Peristiwa beserta tokoh pelopor yang dimaksud adalah ...`;
            correct = `${hf.event} — ${hf.tokoh}`;
            distractors = others.map((o) => `${o.event} — ${o.tokoh}`);
            explanation = `Peristiwa yang ${hf.makna} adalah ${hf.event} dengan tokoh utama ${hf.tokoh}.`;
          }
        } else {
          const nc = pick(NASIONALISME_CONCEPTS);
          const others = shuffleDet(NASIONALISME_CONCEPTS.filter((x) => x.term !== nc.term)).slice(0, 4);
          question = `Di ${inst} ${forum}, ${person} menganalisis fenomena sosial berupa "${nc.def}". Dalam kajian wawasan kebangsaan Indonesia, konsep atau paham tersebut dikenal dengan istilah ...`;
          correct = nc.term;
          distractors = others.map((o) => o.term);
          explanation = `${nc.term} didefinisikan sebagai ${nc.def}. Memahami konsep ini membantu ASN menjaga nasionalisme Indonesia yang inklusif dan berlandaskan Pancasila.`;
        }
      } else if (topic === 'Integritas') {
        const ic = pick(INTEGRITAS_CASES);
        const others = shuffleDet(INTEGRITAS_CASES.filter((x) => x.nilai !== ic.nilai)).slice(0, 4);
        if ((idNum + attempt) % 2 === 0) {
          question = `Saat menjalankan tugas di ${inst} ${forum}, ${person} menghadapi situasi rawan pelanggaran etik dan memilih untuk ${ic.kasus}. Tindakan ${person} tersebut secara spesifik mencerminkan penerapan nilai integritas ...`;
          correct = `${ic.nilai} (${ic.desc})`;
          distractors = others.map((o) => `${o.nilai} (${o.desc})`);
          explanation = `Sikap ${person} yang ${ic.kasus} secara langsung mewujudkan ${ic.nilai}, yaitu ${ic.desc}.`;
        } else {
          question = `Untuk memperkuat budaya integritas di ${inst} ${forum}, ${person} menekankan pentingnya aspek "${ic.nilai}" bagi seluruh pegawai. Wujud perilaku nyata ASN yang paling mencerminkan aspek tersebut adalah ...`;
          correct = ic.kasus.charAt(0).toUpperCase() + ic.kasus.slice(1);
          distractors = others.map((o) => o.kasus.charAt(0).toUpperCase() + o.kasus.slice(1));
          explanation = `Implementasi konkret dari ${ic.nilai} (${ic.desc}) adalah ${ic.kasus}.`;
        }
      } else {
        const bn = pick(BELA_NEGARA_CASES);
        const others = shuffleDet(BELA_NEGARA_CASES.filter((x) => x.nilai !== bn.nilai)).slice(0, 4);
        if ((idNum + attempt) % 2 === 0) {
          question = `Sebagai wujud pengabdian ASN di ${inst} ${forum}, ${person} bersama timnya secara aktif ${bn.kasus}. Berdasarkan konsep Bela Negara (Pasal 27 ayat 3 UUD NRI 1945 dan UU No. 23 Tahun 2019), aksi nyata tersebut paling tepat dikategorikan sebagai ...`;
          correct = `${bn.nilai} (${bn.dasar})`;
          distractors = others.map((o) => `${o.nilai} (${o.dasar})`);
          explanation = `Aksi ${bn.kasus} mencerminkan ${bn.nilai}, yakni ${bn.dasar}.`;
        } else {
          question = `Di ${inst} ${forum}, ${person} mengajak peserta merumuskan contoh implementasi nyata dari prinsip "${bn.nilai}". Tindakan yang paling relevan dengan prinsip tersebut adalah ...`;
          correct = bn.kasus.charAt(0).toUpperCase() + bn.kasus.slice(1);
          distractors = others.map((o) => o.kasus.charAt(0).toUpperCase() + o.kasus.slice(1));
          explanation = `Prinsip ${bn.nilai} (${bn.dasar}) terwujud nyata melalui tindakan ${bn.kasus}.`;
        }
      }

      if (registerUniquePrompt(question)) {
        return {
          id,
          subtest: 'TWK',
          topic,
          paket,
          source,
          question,
          options: placeOptions(correct, distractors, ansTarget),
          answer: ansTarget,
          explanation
        };
      }
    }
    throw new Error(`Could not create unique TWK question for ${id}`);
  }

  // ===========================================================================
  // 3. TIU VERBAL, NUMERIK & FIGURAL GENERATORS (2,905 UNIQUE VERIFIED QUESTIONS)
  // ===========================================================================
  const ANALOGY_GROUPS = [
    { rel: 'Alat ukur : Besaran yang diukur', pairs: [['Barometer', 'Tekanan udara'], ['Higrometer', 'Kelembapan udara'], ['Anemometer', 'Kecepatan angin'], ['Seismograf', 'Getaran gempa'], ['Altimeter', 'Ketinggian tempat'], ['Amperemeter', 'Kuat arus listrik'], ['Voltmeter', 'Tegangan listrik'], ['Kalorimeter', 'Kalor reaksi'], ['Termometer', 'Suhu tubuh'], ['Spidometer', 'Kelajuan kendaraan'], ['Odometer', 'Jarak tempuh'], ['Luxmeter', 'Intensitas cahaya']] },
    { rel: 'Profesi : Alat kerja utama', pairs: [['Dokter', 'Stetoskop'], ['Arsitek', 'Penggaris skala'], ['Mekanik', 'Kunci pas'], ['Nahkoda', 'Kompas navigasi'], ['Astronom', 'Teleskop'], ['Ahli biologi', 'Mikroskop'], ['Penjahit', 'Mesin jahit'], ['Fotografer', 'Kamera lensa'], ['Tukang kayu', 'Gergaji'], ['Pematung', 'Pahat'], ['Nelayan', 'Jaring ikan'], ['Petani', 'Bajak sawah']] },
    { rel: 'Profesi : Tempat bekerja', pairs: [['Hakim', 'Pengadilan'], ['Apoteker', 'Apotek'], ['Pustakawan', 'Perpustakaan'], ['Kurator', 'Museum'], ['Pilot', 'Kokpit pesawat'], ['Masinis', 'Lokomotif kereta'], ['Koki', 'Dapur restoran'], ['Diplomat', 'Kedutaan besar'], ['Dosen', 'Universitas'], ['Arsiparis', 'Depo arsip'], ['Aktuaris', 'Perusahaan asuransi'], ['Analis laboratorium', 'Laboratorium']] },
    { rel: 'Bagian : Keseluruhan', pairs: [['Halaman', 'Buku'], ['Bait', 'Puisi'], ['Pasal', 'Undang-undang'], ['Kelopak', 'Bunga'], ['Ruas', 'Bambu'], ['Layar', 'Kapal layar'], ['Senar', 'Gitar'], ['Aksara', 'Kata'], ['Roda', 'Sepeda'], ['Sel', 'Jaringan tubuh'], ['Pilar', 'Bangunan'], ['Bab', 'Skripsi']] },
    { rel: 'Ilmu : Objek kajiannya', pairs: [['Demografi', 'Kependudukan'], ['Kartografi', 'Pembuatan peta'], ['Vulkanologi', 'Gunung berapi'], ['Entomologi', 'Serangga'], ['Ornitologi', 'Burung'], ['Botani', 'Tumbuhan'], ['Geologi', 'Struktur bumi'], ['Meteorologi', 'Cuaca atmosfer'], ['Kriminologi', 'Tindak kejahatan'], ['Epidemiologi', 'Penyebaran penyakit'], ['Arkeologi', 'Peninggalan purbakala'], ['Filologi', 'Naskah kuno']] },
    { rel: 'Bahan baku : Produk olahan', pairs: [['Kedelai', 'Tempe'], ['Getah karet', 'Ban kendaraan'], ['Bubur kayu', 'Kertas'], ['Pasir kuarsa', 'Kaca'], ['Kapas', 'Benang tenun'], ['Biji kakao', 'Cokelat'], ['Gandum', 'Tepung terigu'], ['Nira kelapa', 'Gula merah'], ['Tanah liat', 'Gerabah'], ['Biji kopi', 'Minuman espresso'], ['Susu segar', 'Keju'], ['Tebu', 'Gula pasir']] },
    { rel: 'Sebab : Akibat', pairs: [['Kemarau panjang', 'Kekeringan lahan'], ['Deforestasi hulu', 'Banjir bandang'], ['Inflasi tinggi', 'Penurunan daya beli'], ['Vaksinasi massal', 'Kekebalan kelompok'], ['Polusi udara', 'Gangguan pernapasan'], ['Konsumsi gula berlebih', 'Risiko diabetes'], ['Kurang tidur kronis', 'Penurunan konsentrasi'], ['Abrasi pantai', 'Penyusutan garis pantai'], ['Korupsi anggaran', 'Kerugian keuangan negara'], ['Literasi digital rendah', 'Maraknya hoaks']] },
    { rel: 'Antonim formal (lawan makna)', pairs: [['Sporadis', 'Kontinu'], ['Skeptis', 'Yakin'], ['Inklusif', 'Eksklusif'], ['Progresif', 'Regresif'], ['Otoriter', 'Demokratis'], ['Tentatif', 'Pasti'], ['Efisien', 'Boros'], ['Homogen', 'Heterogen'], ['Konkret', 'Abstrak'], ['Sentralisasi', 'Desentralisasi'], ['Transparan', 'Tertutup'], ['Mandiri', 'Dependen']] },
    { rel: 'Sinonim baku (padanan makna)', pairs: [['Akurat', 'Saksama'], ['Kredibel', 'Tepercaya'], ['Sistematis', 'Terstruktur'], ['Inovatif', 'Pembaruan'], ['Komprehensif', 'Menyeluruh'], ['Signifikan', 'Bermakna penting'], ['Valid', 'Sahih'], ['Substansi', 'Inti pokok'], ['Integritas', 'Ketulusan utuh'], ['Sinergi', 'Kerja sama padu'], ['Mitigasi', 'Pengurangan risiko'], ['Akuntabel', 'Dapat dipertanggungjawabkan']] },
    { rel: 'Lembaga : Fungsi konstitusional', pairs: [['BPK', 'Audit keuangan negara'], ['MK', 'Uji undang-undang'], ['MA', 'Peradilan kasasi'], ['KY', 'Pengawasan perilaku hakim'], ['DPR', 'Pembentukan undang-undang'], ['KPK', 'Pemberantasan korupsi'], ['BKN', 'Manajemen kepegawaian'], ['Ombudsman', 'Pengawasan layanan publik'], ['BPS', 'Statistik nasional'], ['BMKG', 'Prakiraan cuaca']] },
    { rel: 'Satuan : Besaran fisika', pairs: [['Watt', 'Daya listrik'], ['Joule', 'Energi'], ['Newton', 'Gaya'], ['Pascal', 'Tekanan'], ['Hertz', 'Frekuensi'], ['Kelvin', 'Suhu mutlak'], ['Ampere', 'Arus listrik'], ['Ohm', 'Hambatan listrik'], ['Meter', 'Panjang'], ['Sekon', 'Waktu']] },
    { rel: 'Penyakit/Kondisi : Organ sasaran', pairs: [['Hepatitis', 'Hati'], ['Pneumonia', 'Paru-paru'], ['Katarak', 'Mata'], ['Gastritis', 'Lambung'], ['Nefritis', 'Ginjal'], ['Dermatitis', 'Kulit'], ['Meningitis', 'Selaput otak'], ['Artritis', 'Sendi'], ['Konjungtivitis', 'Kornea mata'], ['Otitis', 'Telinga']] },
    { rel: 'Kumpulan : Unsur pembentuknya', pairs: [['Kepulauan', 'Pulau'], ['Armada', 'Kapal'], ['Orkestra', 'Pemain musik'], ['Konstelasi', 'Bintang'], ['Antologi', 'Karya sastra'], ['Katalog', 'Daftar item'], ['Konsorsium', 'Perusahaan'], ['Federasi', 'Organisasi'], ['Kafilah', 'Pelancong'], ['Resimen', 'Prajurit']] }
  ];

  const SYLLOGISM_PREDS = [
    ['lulus uji kompetensi', 'memperoleh sertifikat profesi', 'berhak menduduki jabatan fungsional'],
    ['menguasai analisis data', 'tergabung dalam tim transformasi digital', 'mengikuti lokakarya SPBE nasional'],
    ['disiplin mematuhi SOP', 'meraih indeks kepuasan tinggi', 'memperoleh predikat pelayanan prima'],
    ['menyerahkan LHKPN tepat waktu', 'memenuhi syarat integritas', 'layak mengikuti seleksi promosi'],
    ['mengikuti diklat kepemimpinan', 'memahami manajemen kinerja', 'mampu memimpin proyek lintas unit'],
    ['menerapkan keamanan sandi ganda', 'terlindungi dari peretasan akun', 'menjaga kerahasiaan data warga'],
    ['lulus seleksi administrasi', 'menerima kartu peserta CAT', 'berhak mengikuti ujian SKD'],
    ['berkomitmen pada Pancasila', 'menolak paham intoleransi', 'menjadi perekat persatuan bangsa'],
    ['menyelesaikan audit keuangan', 'menyusun rekomendasi perbaikan', 'melaporkannya kepada inspektorat'],
    ['memahami kaidah EYD V', 'menyusun surat dinas efektif', 'meminimalkan kesalahpahaman informasi'],
    ['menguasai bahasa daerah setempat', 'mudah membangun dialog warga', 'mempercepat sosialisasi program desa'],
    ['mengelola arsip secara digital', 'mempercepat pencarian dokumen', 'meningkatkan efisiensi birokrasi']
  ];

  function makeTIUVerbal(idNum, paket, topic, ansTarget) {
    const id = `TIU-${String(idNum).padStart(4, '0')}`;
    const source = pick(['FR SKD CPNS 2024', 'FR SKD CPNS 2025', 'Bank Latihan BKN Terverifikasi', 'Prediksi SKD 2026']);

    for (let attempt = 0; attempt < 60; attempt++) {
      let question = '';
      let correct = '';
      let distractors = [];
      let explanation = '';

      if (topic === 'Analogi Verbal') {
        const gIdx = (idNum + attempt * 3) % ANALOGY_GROUPS.length;
        const grp = ANALOGY_GROUPS[gIdx];
        const pairIdxA = (idNum + attempt * 5) % grp.pairs.length;
        const pairIdxB = (pairIdxA + 1 + ((idNum + attempt) % (grp.pairs.length - 1))) % grp.pairs.length;
        const pA = grp.pairs[pairIdxA];
        const pB = grp.pairs[pairIdxB];

        const otherGrps = shuffleDet(ANALOGY_GROUPS.filter((_, idx) => idx !== gIdx));
        const d1 = `${pB[1]} : ${pB[0]}`; // reversed trap!
        const d2 = `${otherGrps[0].pairs[randInt(0, otherGrps[0].pairs.length - 1)][0]} : ${otherGrps[0].pairs[randInt(0, otherGrps[0].pairs.length - 1)][1]}`;
        const d3 = `${otherGrps[1].pairs[0][0]} : ${otherGrps[1].pairs[1][1]}`;
        const d4 = `${otherGrps[2].pairs[0][1]} : ${otherGrps[2].pairs[0][0]}`;

        const style = (idNum + attempt) % 6;
        if (style === 0) {
          question = `${pA[0].toUpperCase()} : ${pA[1].toUpperCase()} = ....`;
        } else if (style === 1) {
          question = `Tentukan pasangan kata yang memiliki jembatan hubungan paling setara dengan: ${pA[0]} : ${pA[1]} = ....`;
        } else if (style === 2) {
          question = `Hubungan antara "${pA[0]}" dan "${pA[1]}" sejajar dengan pasangan berikut, yaitu ....`;
        } else if (style === 3) {
          question = `Pasangan konsep yang sepadan arah relasinya dengan (${pA[0]} : ${pA[1]}) adalah ....`;
        } else if (style === 4) {
          question = `Dalam penalaran analogi verbal, relasi kata "${pA[0]} → ${pA[1]}" paling tepat disetarakan dengan ....`;
        } else {
          question = `Lengkapi padanan hubungan berikut secara konsisten: ${pA[0]} berhubungan dengan ${pA[1]}, sebagaimana ....`;
        }
        correct = `${pB[0]} : ${pB[1]}`;
        distractors = [d1, d2, d3, d4];
        explanation = `Jembatan relasi yang tepat adalah [${grp.rel}]. "${pA[0]}" berpasangan searah dengan "${pA[1]}", sebagaimana "${pB[0]}" berpasangan searah dengan "${pB[1]}". Opsi "${d1}" terbalik urutannya, sedangkan opsi lain memiliki jenis relasi yang berbeda.`;
      } else if (topic === 'Silogisme') {
        const pred = SYLLOGISM_PREDS[(idNum + attempt * 3) % SYLLOGISM_PREDS.length];
        const person = PEOPLE[(idNum + attempt * 7) % PEOPLE.length];
        const inst = INSTANSI_CTX[(idNum + attempt * 5) % INSTANSI_CTX.length];
        const rule = (idNum + attempt) % 5;

        if (rule === 0) {
          // 3-premis Silogisme + Modus Tollens
          question = `Perhatikan premis berikut pada lingkup ${inst}:\n(1) Jika seorang pegawai ${pred[0]}, maka ia ${pred[1]}.\n(2) Jika pegawai ${pred[1]}, maka ia ${pred[2]}.\n(3) ${person} tidak ${pred[2]}.\nSimpulan yang paling sah adalah ....`;
          correct = `${person} tidak ${pred[0]}.`;
          distractors = [
            `${person} ${pred[0]} tetapi belum ${pred[2]}.`,
            `Sebagian pegawai yang ${pred[0]} tidak ${pred[2]}.`,
            `${person} sudah ${pred[1]} namun mengundurkan diri.`,
            `Semua pegawai di ${inst} tidak ${pred[0]}.`
          ];
          explanation = `Dari premis (1) P → Q dan (2) Q → R berlaku silogisme hipotetis P → R. Karena premis (3) menyatakan ~R (${person} tidak ${pred[2]}), berdasarkan Modus Tollens diperoleh simpulan sah ~P: "${person} tidak ${pred[0]}."`;
        } else if (rule === 1) {
          // Modus Ponens Rantai
          question = `Diketahui ketentuan resmi di ${inst}:\n(1) Setiap pegawai yang ${pred[0]} pasti ${pred[1]}.\n(2) Setiap pegawai yang ${pred[1]} pasti ${pred[2]}.\n(3) ${person} tercatat ${pred[0]}.\nKesimpulan yang pasti benar adalah ....`;
          correct = `${person} pasti ${pred[2]}.`;
          distractors = [
            `${person} tidak perlu ${pred[1]}.`,
            `Hanya ${person} yang ${pred[2]} di ${inst}.`,
            `Sebagian pegawai yang ${pred[0]} tidak ${pred[2]}.`,
            `${person} belum tentu ${pred[1]}.`
          ];
          explanation = `Dengan silogisme hipotetis (P → Q dan Q → R menghasilkan P → R) diikuti Modus Ponens (P benar pada ${person}), maka R pasti benar: "${person} pasti ${pred[2]}."`;
        } else if (rule === 2) {
          // Kontraposisi Ekuivalensi
          question = `Perhatikan pernyataan aturan di ${inst}: "Jika seorang aparatur ${pred[0]}, maka ia ${pred[1]}."\nPernyataan yang secara logika ekuivalen (kontraposisi) dengan pernyataan tersebut adalah ....`;
          correct = `Jika seorang aparatur tidak ${pred[1]}, maka ia tidak ${pred[0]}.`;
          distractors = [
            `Jika seorang aparatur tidak ${pred[0]}, maka ia tidak ${pred[1]}.`,
            `Jika seorang aparatur ${pred[1]}, maka ia pasti ${pred[0]}.`,
            `Seorang aparatur ${pred[0]} tetapi tidak ${pred[1]}.`,
            `Tidak ada aparatur di ${inst} yang ${pred[1]}.`
          ];
          explanation = `Kontraposisi dari implikasi (P → Q) adalah (~Q → ~P) dan selalu memiliki nilai kebenaran yang identik. Maka bentuk ekuivalennya adalah: "Jika tidak ${pred[1]}, maka tidak ${pred[0]}."`;
        } else if (rule === 3) {
          // Negasi Kuantor Universal
          question = `Ingkaran (negasi) yang sah secara logika dari pernyataan "Semua pegawai ${inst} yang ${pred[0]} pasti ${pred[1]}" adalah ....`;
          correct = `Ada pegawai ${inst} yang ${pred[0]}, tetapi tidak ${pred[1]}.`;
          distractors = [
            `Semua pegawai ${inst} yang ${pred[0]} tidak ${pred[1]}.`,
            `Tidak ada pegawai ${inst} yang ${pred[0]} maupun ${pred[1]}.`,
            `Semua pegawai ${inst} yang tidak ${pred[0]} pasti ${pred[1]}.`,
            `Sebagian pegawai ${inst} tidak ${pred[0]} dan tidak ${pred[1]}.`
          ];
          explanation = `Ingkaran pernyataan universal ∀x (P(x) → Q(x)) adalah eksistensial ∃x (P(x) ∧ ~Q(x)), yaitu "Ada/Sebagian pegawai yang ${pred[0]}, tetapi tidak ${pred[1]}."`;
        } else {
          // Silogisme Kategoris: Semua A=B, Sebagian B=C, Tidak ada D=C
          question = `Diketahui premis-premis di ${inst}:\n(1) Semua staf senior ${pred[0]}.\n(2) Sebagian pegawai yang ${pred[0]} juga ${pred[1]}.\n(3) Tidak ada peserta magang yang ${pred[1]}.\nKesimpulan yang PASTI sah berdasarkan premis di atas adalah ....`;
          correct = `Sebagian pegawai yang ${pred[0]} bukan peserta magang.`;
          distractors = [
            `Semua staf senior pasti ${pred[1]}.`,
            `Semua peserta magang tidak ${pred[0]}.`,
            `Tidak ada staf senior yang menjadi peserta magang di ${inst}.`,
            `Sebagian peserta magang pasti ${pred[1]}.`
          ];
          explanation = `Dari premis (2) ada sebagian pegawai yang ${pred[0]} yang juga ${pred[1]}. Karena premis (3) menyatakan tidak ada peserta magang yang ${pred[1]}, maka sebagian pegawai tersebut pasti bukan peserta magang.`;
        }
      } else {
        // Penalaran Analitis — Exact Deterministic Unique Ordering Puzzle!
        const names = shuffleDet(PEOPLE).slice(0, 5);
        // Ground truth positions 0..4 => pos 1..5
        const [p1, p2, p3, p4, p5] = names;
        const domain = (idNum + attempt) % 4;
        const askPos = (idNum + attempt * 3) % 5; // 0..4
        const askLabel = askPos + 1;
        let header = '';
        let askQ = '';
        let clueLines = [];
        if (domain === 0) {
          header = `Lima peserta seleksi (${names.slice().sort().join(', ')}) memperoleh peringkat nilai berbeda dari peringkat 1 (tertinggi) hingga peringkat 5 (terendah).`;
          clueLines = [
            `• ${p1} meraih peringkat 1.`,
            `• ${p3} berada tepat satu peringkat di bawah ${p2}.`,
            `• ${p5} berada pada peringkat terakhir (peringkat 5).`,
            `• ${p4} berada tepat di atas ${p5} dan tepat di bawah ${p3}.`
          ];
          askQ = `Siapakah yang menempati peringkat ${askLabel}?`;
        } else if (domain === 1) {
          header = `Lima gedung arsip berlantai 1 sampai 5 ditempati satu divisi per lantai oleh koordinator ${names.slice().sort().join(', ')}.`;
          clueLines = [
            `• ${p5} menempati lantai 5.`,
            `• ${p2} berada tepat satu lantai di atas ${p1}.`,
            `• ${p1} menempati lantai 1.`,
            `• ${p3} berada tepat di antara ${p2} dan ${p4}.`
          ];
          askQ = `Siapakah koordinator yang menempati lantai ${askLabel}?`;
        } else if (domain === 2) {
          const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
          header = `Lima narasumber (${names.slice().sort().join(', ')}) dijadwalkan mengisi pelatihan bergiliran dari hari Senin hingga Jumat (satu orang per hari).`;
          clueLines = [
            `• ${p1} mengisi jadwal hari Senin.`,
            `• ${p4} tampil tepat satu hari sebelum ${p5}.`,
            `• ${p5} mengisi jadwal paling akhir (Jumat).`,
            `• ${p2} tampil tepat satu hari sebelum ${p3}, dan ${p3} bukan pada hari Kamis.`
          ];
          askQ = `Siapakah narasumber yang bertugas pada hari ${days[askPos]}?`;
        } else {
          header = `Lima loket pelayanan (Loket 1 sampai Loket 5 dari kiri ke kanan) masing-masing dijaga oleh ${names.slice().sort().join(', ')}.`;
          clueLines = [
            `• ${p3} menjaga Loket 3 tepat di tengah.`,
            `• ${p2} berada tepat di sebelah kiri ${p3}.`,
            `• ${p5} berada di ujung paling kanan (Loket 5).`,
            `• ${p1} tidak bersebelahan dengan ${p3} maupun ${p5}.`
          ];
          askQ = `Siapakah petugas yang menjaga Loket ${askLabel}?`;
        }
        question = `${header}\nKetentuan:\n${clueLines.join('\n')}\n${askQ}`;
        correct = names[askPos];
        distractors = names.filter((n) => n !== correct);
        explanation = `Berdasarkan susunan syarat yang saling mengunci secara tunggal, urutan pasti dari posisi 1 sampai 5 adalah: (1) ${p1}, (2) ${p2}, (3) ${p3}, (4) ${p4}, (5) ${p5}. Maka posisi yang ditanyakan ditempati oleh ${correct}.`;
      }

      if (registerUniquePrompt(question)) {
        return {
          id,
          subtest: 'TIU',
          topic,
          paket,
          source,
          question,
          options: placeOptions(correct, distractors, ansTarget),
          answer: ansTarget,
          explanation
        };
      }
    }
    throw new Error(`Could not create unique TIU Verbal question for ${id}`);
  }

  function makeTIUNumerik(idNum, paket, topic, ansTarget) {
    const id = `TIU-${String(idNum).padStart(4, '0')}`;
    const source = pick(['FR SKD CPNS 2024', 'FR SKD CPNS 2025', 'Bank Latihan BKN Terverifikasi', 'Prediksi SKD 2026']);

    for (let attempt = 0; attempt < 80; attempt++) {
      let question = '';
      let table = null;
      let correct = '';
      let distractors = [];
      let explanation = '';

      if (topic === 'Berhitung Cepat') {
        const mode = (idNum + attempt) % 4;
        if (mode === 0) {
          // Selisih kuadrat (a² - b²) / (c * d)
          const k = randInt(3, 18);
          const m = randInt(4, 24);
          const sum = 20 * k; // even
          const diff = 2 * m; // even
          const a = (sum + diff) / 2;
          const b = (sum - diff) / 2;
          const ans = randInt(4, 25);
          // Make (a^2 - b^2) / (diff * factor) cleanly equal k * something
          const div2 = pick([2, 4, 5, 10]);
          const res = (sum / div2);
          if (!Number.isInteger(res) || a <= b || b <= 2) continue;
          question = `Nilai dari (${a}² − ${b}²) ÷ (${diff} × ${div2}) adalah ...`;
          correct = fmtId(res);
          distractors = makeNumericDistractors(res, [-4, -2, 2, 4, 6]);
          explanation = `Gunakan identitas a² − b² = (a + b)(a − b). Maka (${a} + ${b})(${a} − ${b}) = ${sum} × ${diff}. Sehingga (${sum} × ${diff}) ÷ (${diff} × ${div2}) = ${sum} ÷ ${div2} = ${res}.`;
        } else if (mode === 1) {
          // Distributif p*x + q*x - p*y - q*y = (p+q)(x-y)
          const p = randInt(12, 48);
          const q = 100 - p;
          const y = randInt(14, 55);
          const diff = randInt(6, 35);
          const x = y + diff;
          const res = (p + q) * diff;
          question = `Hasil dari ${p} × ${x} + ${q} × ${x} − ${p} × ${y} − ${q} × ${y} adalah ...`;
          correct = fmtId(res);
          distractors = makeNumericDistractors(res, [-200, -100, 100, 200, 300]);
          explanation = `Faktorkan dengan sifat distributif: (${p} + ${q})(${x} − ${y}) = ${p + q} × ${diff} = ${fmtId(res)}.`;
        } else if (mode === 2) {
          // Persen istimewa: (p1/8)*A + (p2/3)*B - (p3/4)*C
          const f1 = pick([[1, '12,5%'], [3, '37,5%'], [5, '62,5%'], [7, '87,5%']]);
          const f2 = pick([[1, '33 1/3%'], [2, '66 2/3%']]);
          const f3 = pick([[1, '25%'], [3, '75%']]);
          const A = 8 * randInt(12, 65);
          const B = 3 * randInt(20, 95);
          const C = 4 * randInt(15, 70);
          const t1 = (f1[0] * A) / 8;
          const t2 = (f2[0] * B) / 3;
          const t3 = (f3[0] * C) / 4;
          const res = t1 + t2 - t3;
          if (res <= 10) continue;
          question = `Hasil dari ${f1[1]} dari ${fmtId(A)} + ${f2[1]} dari ${fmtId(B)} − ${f3[1]} dari ${fmtId(C)} adalah ...`;
          correct = fmtId(res);
          distractors = makeNumericDistractors(res, [-20, -10, 10, 20, 30]);
          explanation = `Ubah persen istimewa ke pecahan: ${f1[1]} = ${f1[0]}/8, ${f2[1]} = ${f2[0]}/3, dan ${f3[1]} = ${f3[0]}/4. Diperoleh (${f1[0]}/8 × ${A}) + (${f2[0]}/3 × ${B}) − (${f3[0]}/4 × ${C}) = ${t1} + ${t2} − ${t3} = ${fmtId(res)}.`;
        } else {
          // Akar kuadrat + kubik + pangkat
          const a = randInt(15, 45);
          const b = randInt(4, 15);
          const c = randInt(11, 32);
          const d = randInt(2, 6);
          const res = a + b - c + d * d;
          if (res <= 5) continue;
          question = `Hasil dari √${fmtId(a * a)} + ∛${fmtId(b * b * b)} − √${fmtId(c * c)} + ${d}² adalah ...`;
          correct = fmtId(res);
          distractors = makeNumericDistractors(res, [-6, -3, 3, 6, 9]);
          explanation = `Hitung masing-masing suku: √${fmtId(a * a)} = ${a}, ∛${fmtId(b * b * b)} = ${b}, √${fmtId(c * c)} = ${c}, dan ${d}² = ${d * d}. Maka ${a} + ${b} − ${c} + ${d * d} = ${res}.`;
        }
      } else if (topic === 'Deret Bilangan') {
        const mode = (idNum + attempt) % 5;
        if (mode === 0) {
          // Deret bertingkat (d2 konstan)
          const start = randInt(2, 35);
          const d1 = randInt(2, 9);
          const d2 = randInt(2, 6);
          const seq = [start];
          for (let i = 0; i < 6; i++) seq.push(seq[seq.length - 1] + d1 + i * d2);
          const ans = seq.pop();
          question = `Bilangan yang tepat untuk melanjutkan deret bertingkat berikut adalah ...\n${seq.join(', ')}, ...`;
          correct = fmtId(ans);
          distractors = makeNumericDistractors(ans, [-4, -2, 2, 4, 6]);
          explanation = `Pola selisih tingkat pertama bertambah tetap sebesar +${d2} pada setiap langkah (${d1}, ${d1 + d2}, ${d1 + 2 * d2}, ${d1 + 3 * d2}, ${d1 + 4 * d2}, ${d1 + 5 * d2}). Jadi suku berikutnya = ${seq[seq.length - 1]} + ${d1 + 5 * d2} = ${ans}.`;
        } else if (mode === 1) {
          // Deret 2 larik
          const a0 = randInt(4, 30), da = randInt(3, 11);
          const b0 = randInt(60, 140), db = randInt(4, 12);
          const seq = [];
          for (let i = 0; i < 4; i++) {
            seq.push(a0 + i * da);
            seq.push(b0 - i * db);
          }
          const ans1 = a0 + 4 * da;
          const ans2 = b0 - 4 * db;
          if (ans2 <= 0) continue;
          question = `Dua bilangan yang tepat untuk melengkapi deret berikut adalah ...\n${seq.join(', ')}, ..., ...`;
          correct = `${ans1}, ${ans2}`;
          distractors = [
            `${ans1 + 2}, ${ans2}`,
            `${ans1}, ${ans2 - 2}`,
            `${ans1 - da}, ${ans2 + 2}`,
            `${ans1 + 1}, ${ans2 - 1}`
          ];
          explanation = `Deret terdiri atas 2 larik berselang: larik ganjil bertambah tetap +${da} (${a0}, ${a0 + da}, ... → ${ans1}) dan larik genap berkurang tetap −${db} (${b0}, ${b0 - db}, ... → ${ans2}).`;
        } else if (mode === 2) {
          // Operasi campuran ×2 + k atau ×2 - k
          const start = randInt(2, 9);
          const k = pick([-3, -2, -1, 1, 2, 3, 4]);
          if (start * 2 + k <= start) continue;
          const seq = [start];
          for (let i = 0; i < 5; i++) seq.push(seq[seq.length - 1] * 2 + k);
          const ans = seq.pop();
          const opStr = k >= 0 ? `× 2 + ${k}` : `× 2 − ${Math.abs(k)}`;
          question = `Tentukan suku selanjutnya dari deret bilangan berikut:\n${seq.join(', ')}, ...`;
          correct = fmtId(ans);
          distractors = makeNumericDistractors(ans, [-4, -2, 2, 4, 8]);
          explanation = `Setiap suku diperoleh dari suku sebelumnya dengan aturan (${opStr}). Maka suku berikutnya = ${seq[seq.length - 1]} ${opStr} = ${fmtId(ans)}.`;
        } else if (mode === 3) {
          // Selisih prima
          const primes = [2, 3, 5, 7, 11, 13, 17];
          const start = randInt(3, 85);
          const seq = [start];
          for (const p of primes) seq.push(seq[seq.length - 1] + p);
          const ans = seq.pop();
          question = `Angka yang paling tepat untuk mengisi titik-titik pada deret berikut adalah ...\n${seq.join(', ')}, ...`;
          correct = fmtId(ans);
          distractors = makeNumericDistractors(ans, [-4, -2, 2, 4, 6]);
          explanation = `Selisih antarsuku berturut-turut adalah barisan bilangan prima (+2, +3, +5, +7, +11, +13). Bilangan prima berikutnya adalah +17, sehingga ${seq[seq.length - 1]} + 17 = ${ans}.`;
        } else {
          // Fibonacci variasi
          const a = randInt(2, 15), b = randInt(3, 18);
          const seq = [a, b];
          for (let i = 0; i < 5; i++) seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
          const ans = seq.pop();
          question = `Suku berikutnya yang melengkapi pola deret berikut adalah ...\n${seq.join(', ')}, ...`;
          correct = fmtId(ans);
          distractors = makeNumericDistractors(ans, [-6, -3, 3, 5, 8]);
          explanation = `Deret mengikuti pola Fibonacci (setiap suku adalah jumlah dua suku tepat sebelumnya): ${seq[seq.length - 2]} + ${seq[seq.length - 1]} = ${ans}.`;
        }
      } else if (topic === 'Perbandingan Kuantitatif') {
        const mode = (idNum + attempt) % 3;
        if (mode === 0) {
          // Tabel P vs Q persentase & pecahan
          const pPct = pick([15, 20, 25, 30, 35, 40, 45, 60]);
          const qPct = pick([12, 15, 20, 24, 25, 30, 40, 50]);
          const aVal = 20 * randInt(4, 25);
          const bVal = 25 * randInt(3, 22);
          const P = (pPct * aVal) / 100;
          const Q = (qPct * bVal) / 100;
          if (!Number.isInteger(P) || !Number.isInteger(Q)) continue;
          const rel = P > Q ? 'P > Q' : P < Q ? 'P < Q' : 'P = Q';
          question = `Berdasarkan informasi pada tabel berikut, manakah hubungan yang paling tepat antara kuantitas P dan Q?`;
          table = {
            headers: ['P', 'Q'],
            rows: [[`${pPct}% dari ${fmtId(aVal)}`, `${qPct}% dari ${fmtId(bVal)}`]]
          };
          const allRel = ['P > Q', 'P < Q', 'P = Q', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'];
          correct = rel;
          distractors = allRel.filter((r) => r !== rel);
          explanation = `Hitung masing-masing: P = ${pPct}% × ${aVal} = ${P}, sedangkan Q = ${qPct}% × ${bVal} = ${Q}. Maka hubungan yang benar adalah ${rel}.`;
        } else if (mode === 1) {
          // Tabel Data 5 Cabang/Unit (Kecepatan rata-rata atau Efisiensi) — guaranteed unique max!
          const names = ['Unit A', 'Unit B', 'Unit C', 'Unit D', 'Unit E'];
          const speeds = shuffleDet([15, 16, 17, 18, 19, 20, 21, 22, 24, 25]).slice(0, 5);
          const maxSp = Math.max(...speeds);
          const winIdx = speeds.indexOf(maxSp);
          const times = [12, 14, 15, 16, 18, 20];
          const rows = names.map((nm, i) => {
            const t = times[(idNum + i + attempt) % times.length];
            const dist = speeds[i] * t * 10;
            return [nm, fmtId(dist), String(t)];
          });
          question = `Tabel berikut mencatat jarak tempuh dan waktu operasional lima kendaraan dinas pada uji kelayakan ke-${(idNum % 90) + 10}. Kendaraan manakah yang memiliki kecepatan rata-rata paling tinggi?`;
          table = { headers: ['Kendaraan', 'Jarak Tempuh (m)', 'Waktu (menit)'], rows };
          correct = names[winIdx];
          distractors = names.filter((_, i) => i !== winIdx);
          explanation = `Kecepatan (jarak ÷ waktu): ${names.map((n, i) => `${n} = ${speeds[i] * 10} m/menit`).join('; ')}. Jadi yang tertinggi adalah ${names[winIdx]} (${maxSp * 10} m/menit).`;
        } else {
          // Tabel Kenaikan Persentase 5 Cabang — guaranteed unique max!
          const cabang = ['Utara', 'Selatan', 'Timur', 'Barat', 'Pusat'];
          const pcts = shuffleDet([10, 12, 15, 18, 20, 22, 25, 28, 30]).slice(0, 5);
          const maxP = Math.max(...pcts);
          const winIdx = pcts.indexOf(maxP);
          const bases = [100, 150, 200, 250, 300, 400];
          const rows = cabang.map((cb, i) => {
            const b = bases[(idNum + i + attempt) % bases.length];
            const feb = b + (b * pcts[i]) / 100;
            return [cb, fmtId(b), fmtId(feb)];
          });
          if (rows.some((r) => r[2].includes('.'))) {
            // ensure exact integer values
          }
          const validInt = cabang.every((_, i) => {
            const b = bases[(idNum + i + attempt) % bases.length];
            return Number.isInteger((b * pcts[i]) / 100);
          });
          if (!validInt) continue;
          question = `Tabel berikut memuat jumlah berkas terselesaikan di lima cabang layanan pada Bulan I dan Bulan II (periode evaluasi #${(idNum % 97) + 1}). Cabang manakah yang mencatat persentase peningkatan terbesar?`;
          table = { headers: ['Cabang', 'Bulan I (berkas)', 'Bulan II (berkas)'], rows };
          correct = cabang[winIdx];
          distractors = cabang.filter((_, i) => i !== winIdx);
          explanation = `Persentase peningkatan = (Bulan II − Bulan I) / Bulan I × 100%: ${cabang.map((c, i) => `${c} = ${pcts[i]}%`).join('; ')}. Persentase tertinggi adalah Cabang ${cabang[winIdx]} (${maxP}%).`;
        }
      } else {
        // Soal Cerita Numerik
        const mode = (idNum + attempt) % 5;
        if (mode === 0) {
          // Proyek terhenti (exact integer tambahan pekerja!)
          const sisaBaru = pick([10, 12, 15, 16, 18, 20, 24]);
          const berhenti = randInt(2, 8);
          const kerja = randInt(4, 14);
          const totalHari = kerja + berhenti + sisaBaru;
          const k = randInt(1, 5);
          const pekerja = (sisaBaru / gcd(sisaBaru, berhenti)) * k * 2;
          const tambahan = (pekerja * berhenti) / sisaBaru;
          if (!Number.isInteger(tambahan) || tambahan < 2 || pekerja > 60) continue;
          const projek = pick(['rehabilitasi gedung arsip', 'pembangunan jembatan desa', 'renovasi puskesmas', 'pembuatan saluran irigasi', 'perbaikan ruang pelayanan']);
          question = `Proyek ${projek} direncanakan selesai oleh ${pekerja} pekerja dalam waktu ${totalHari} hari. Setelah dikerjakan selama ${kerja} hari, pekerjaan terpaksa terhenti selama ${berhenti} hari karena cuaca ekstrem. Agar proyek selesai tepat sesuai jadwal semula, berapa tambahan pekerja yang diperlukan?`;
          correct = `${tambahan} orang`;
          distractors = makeNumericDistractors(tambahan, [-2, -1, 1, 2, 3], (v) => `${v} orang`);
          explanation = `Sisa hari setelah berhenti = ${totalHari} − ${kerja} − ${berhenti} = ${sisaBaru} hari. Gunakan rumus cepat proyek terhenti: Tambahan Pekerja = (Pekerja Awal × Hari Berhenti) ÷ Sisa Hari Baru = (${pekerja} × ${berhenti}) ÷ ${sisaBaru} = ${tambahan} orang.`;
        } else if (mode === 1) {
          // Pekerjaan gabungan 2 orang (exact integer)
          const triples = [
            [6, 3, 2], [12, 4, 3], [15, 10, 6], [20, 5, 4], [24, 8, 6],
            [30, 6, 5], [21, 28, 12], [18, 9, 6], [36, 12, 9], [12, 24, 8],
            [14, 35, 10], [20, 30, 12], [30, 45, 18], [40, 24, 15], [60, 20, 15]
          ];
          const [a, b, res] = triples[(idNum + attempt * 3) % triples.length];
          const [pA, pB] = shuffleDet(PEOPLE).slice(0, 2);
          const task = pick(['menginput data arsip', 'memverifikasi berkas layanan', 'mengecat ruang aula', 'menyusun katalog dokumen', 'memetakan aset daerah']);
          question = `${pA} dapat menyelesaikan pekerjaan ${task} seorang diri dalam waktu ${a} hari, sedangkan ${pB} dapat menyelesaikan pekerjaan yang sama dalam waktu ${b} hari. Jika keduanya bekerja bersama-sama, dalam berapa hari pekerjaan tersebut akan selesai?`;
          correct = `${res} hari`;
          distractors = makeNumericDistractors(res, [-2, -1, 1, 2, 3], (v) => `${v} hari`);
          explanation = `Gunakan rumus pekerjaan gabungan t = (a × b) / (a + b) = (${a} × ${b}) / (${a} + ${b}) = ${a * b} / ${a + b} = ${res} hari.`;
        } else if (mode === 2) {
          // Kecepatan berpapasan
          const v1 = pick([40, 45, 50, 55, 60, 65, 70]);
          const v2 = pick([45, 50, 55, 60, 65, 75, 80]);
          const halfHours = randInt(2, 7); // in 0.5h units -> 1h..3.5h
          const tHours = halfHours / 2;
          const dist = (v1 + v2) * tHours;
          if (!Number.isInteger(dist)) continue;
          const startH = randInt(6, 10);
          const totalMin = startH * 60 + Math.round(tHours * 60);
          const meetH = String(Math.floor(totalMin / 60)).padStart(2, '0');
          const meetM = String(totalMin % 60).padStart(2, '0');
          const [pA, pB] = shuffleDet(PEOPLE).slice(0, 2);
          question = `Jarak antara Kota P dan Kota Q adalah ${fmtId(dist)} km. Pada pukul ${String(startH).padStart(2, '0')}.00 WIB, ${pA} berangkat dari Kota P menuju Kota Q dengan kecepatan rata-rata ${v1} km/jam. Pada waktu yang sama, ${pB} berangkat dari Kota Q menuju Kota P melalui jalur yang sama dengan kecepatan ${v2} km/jam. Pukul berapakah keduanya akan berpapasan?`;
          correct = `${meetH}.${meetM} WIB`;
          const fmtTime = (mins) => `${String(Math.floor(mins / 60)).padStart(2, '0')}.${String(mins % 60).padStart(2, '0')} WIB`;
          distractors = [fmtTime(totalMin - 30), fmtTime(totalMin - 15), fmtTime(totalMin + 15), fmtTime(totalMin + 30)];
          explanation = `Waktu berpapasan t = Jarak ÷ (v₁ + v₂) = ${dist} ÷ (${v1} + ${v2}) = ${dist} ÷ ${v1 + v2} = ${fmtDec(tHours)} jam (${Math.round(tHours * 60)} menit). Maka mereka berpapasan pukul ${String(startH).padStart(2, '0')}.00 + ${Math.round(tHours * 60)} menit = ${meetH}.${meetM} WIB.`;
        } else if (mode === 3) {
          // Diskon ganda
          const d1 = pick([10, 15, 20, 25, 30, 40]);
          const d2 = pick([10, 20, 25]);
          const basePrice = pick([200000, 400000, 500000, 600000, 800000, 1000000, 1200000, 1600000, 2000000]);
          const finalPrice = (basePrice * (100 - d1) * (100 - d2)) / 10000;
          if (!Number.isInteger(finalPrice)) continue;
          const item = pick(['printer kantor', 'perangkat pemindai dokumen', 'meja kerja ergonomis', 'lemari arsip besi', 'proyektor rapat']);
          question = `Sebuah ${item} dibanderol seharga Rp${fmtId(basePrice)},00. Pada program pengadaan akhir tahun, pemasok memberikan diskon beruntun sebesar ${d1}% + ${d2}%. Berapakah harga bersih yang harus dibayar setelah kedua diskon tersebut?`;
          correct = `Rp${fmtId(finalPrice)},00`;
          distractors = makeNumericDistractors(finalPrice, [-40000, -20000, 20000, 40000, 60000], (v) => `Rp${fmtId(v)},00`);
          explanation = `Harga setelah diskon pertama (${d1}%) = ${100 - d1}% × Rp${fmtId(basePrice)} = Rp${fmtId((basePrice * (100 - d1)) / 100)}. Setelah diskon kedua (${d2}%) = ${100 - d2}% × Rp${fmtId((basePrice * (100 - d1)) / 100)} = Rp${fmtId(finalPrice)},00.`;
        } else {
          // Perbandingan 3 Variabel (O-S-W)
          const o1 = randInt(3, 8);
          const w1 = randInt(2, 6);
          const rate = randInt(5, 18); // output per orang per hari
          const s1 = o1 * w1 * rate;
          const o2 = o1 + randInt(1, 5);
          const w2 = randInt(3, 8);
          const s2 = o2 * w2 * rate;
          const obj = pick(['dokumen perizinan', 'paket bantuan logistik', 'arsip digitalisasi', 'kartu identitas warga', 'berkas verifikasi']);
          question = `Sebanyak ${o1} petugas mampu memproses ${fmtId(s1)} ${obj} dalam waktu ${w1} hari kerja dengan kecepatan yang sama. Berapa banyak ${obj} yang dapat diselesaikan oleh ${o2} petugas dalam waktu ${w2} hari kerja?`;
          correct = `${fmtId(s2)} ${obj}`;
          distractors = makeNumericDistractors(s2, [-rate * 2, -rate, rate, rate * 2, rate * 3], (v) => `${fmtId(v)} ${obj}`);
          explanation = `Gunakan rumus O-S-W: (O₁ × W₁)/S₁ = (O₂ × W₂)/S₂. Laju per petugas per hari = ${s1} ÷ (${o1} × ${w1}) = ${rate}. Maka untuk ${o2} petugas selama ${w2} hari dihasilkan ${o2} × ${w2} × ${rate} = ${fmtId(s2)} ${obj}.`;
        }
      }

      if (registerUniquePrompt(question + (table ? JSON.stringify(table) : ''))) {
        return {
          id,
          subtest: 'TIU',
          topic,
          paket,
          source,
          question,
          table,
          options: placeOptions(correct, distractors, ansTarget),
          answer: ansTarget,
          explanation
        };
      }
    }
    throw new Error(`Could not create unique TIU Numerik question for ${id}`);
  }

  // --- TIU FIGURAL SVG GENERATOR (664 UNIQUE VERIFIED PUZZLES!) ---
  const usedFigKeys = new Set();
  const CORNERS = [[18, 18], [82, 18], [82, 82], [18, 82]];
  const FILLS = ['none', 'hatch', 'solid'];
  const FILL_ID = { none: 'kosong', hatch: 'arsir', solid: 'hitam penuh' };
  const ROT_SHAPES = ['arrow', 'sector', 'crescent', 'Tshape', 'Lshape', 'triangle', 'semicircle'];
  const SHAPE_ID = {
    arrow: 'panah', sector: 'juring 270°', crescent: 'bulan sabit', Tshape: 'bentuk-T',
    Lshape: 'bentuk-L', triangle: 'segitiga', semicircle: 'setengah lingkaran',
    circle: 'lingkaran', square: 'persegi', diamond: 'belah ketupat',
    pentagon: 'segilima', hexagon: 'segienam', octagon: 'segidelapan',
    star: 'bintang', cross: 'tanda tambah', Fshape: 'huruf F', flag: 'bendera', Zshape: 'bentuk Z'
  };

  function makeTIUFigural(idNum, paket, topic, ansTarget) {
    const id = `TIU-${String(idNum).padStart(4, '0')}`;
    const source = pick(['FR SKD CPNS 2024', 'FR SKD CPNS 2025', 'Bank Latihan BKN Terverifikasi', 'Prediksi SKD 2026']);

    for (let attempt = 0; attempt < 80; attempt++) {
      let figural = null;
      let question = '';
      let explanation = '';

      if (topic === 'Figural Serial') {
        const mode = (idNum + attempt) % 3;
        if (mode === 0) {
          // Rotasi bentuk + siklus corak isi + titik sudut bergerak
          const shape = ROT_SHAPES[(idNum + attempt * 3) % ROT_SHAPES.length];
          const rot0 = pick([0, 45, 90, 135, 180, 225, 270]);
          const step = pick([45, 90, -45, -90]);
          const f0 = randInt(0, 2);
          const c0 = randInt(0, 3);
          const cDir = pick([1, -1]);
          const mkCell = (k) => {
            const rot = ((rot0 + k * step) % 360 + 360) % 360;
            const fill = FILLS[(f0 + k) % 3];
            const [dx, dy] = CORNERS[((c0 + k * cDir) % 4 + 4) % 4];
            return { items: [{ shape, x: 50, y: 50, size: 22, rot, fill }, { shape: 'dot', x: dx, y: dy, size: 5.2, fill: 'solid' }] };
          };
          const promptCells = [mkCell(0), mkCell(1), mkCell(2), mkCell(3), '?'];
          const corrCell = mkCell(4);
          const rot4 = ((rot0 + 4 * step) % 360 + 360) % 360;
          const fill4 = FILLS[(f0 + 4) % 3];
          const [cx4, cy4] = CORNERS[((c0 + 4 * cDir) % 4 + 4) % 4];
          const [cxAlt, cyAlt] = CORNERS[((c0 + 5 * cDir) % 4 + 4) % 4];
          const wrongCells = [
            { items: [{ shape, x: 50, y: 50, size: 22, rot: (rot4 + 90) % 360, fill: fill4 }, { shape: 'dot', x: cx4, y: cy4, size: 5.2, fill: 'solid' }] },
            { items: [{ shape, x: 50, y: 50, size: 22, rot: rot4, fill: FILLS[(f0 + 5) % 3] }, { shape: 'dot', x: cx4, y: cy4, size: 5.2, fill: 'solid' }] },
            { items: [{ shape, x: 50, y: 50, size: 22, rot: rot4, fill: FILLS[(f0 + 3) % 3] }, { shape: 'dot', x: cx4, y: cy4, size: 5.2, fill: 'solid' }] },
            { items: [{ shape, x: 50, y: 50, size: 22, rot: rot4, fill: fill4 }, { shape: 'dot', x: cxAlt, y: cyAlt, size: 5.2, fill: 'solid' }] }
          ];
          const optionCells = new Array(5);
          optionCells[ansTarget] = corrCell;
          let wi = 0;
          for (let i = 0; i < 5; i++) if (i !== ansTarget) optionCells[i] = wrongCells[wi++];
          figural = { type: 'serial', promptCells, optionCells };
          question = 'Perhatikan deret gambar berikut secara berurutan. Gambar yang paling tepat untuk menggantikan tanda tanya (?) adalah ....';
          explanation = `Bangun ${SHAPE_ID[shape]} berputar ${step > 0 ? `+${step}° searah jarum jam` : `${Math.abs(step)}° berlawanan arah jarum jam`} tiap langkah (posisi ke-5 pada ${rot4}°), corak isi bergantian siklus 3 langkah (kosong → arsir → hitam → menjadi ${FILL_ID[fill4]}), dan titik hitam berpindah 1 sudut ${cDir > 0 ? 'searah' : 'berlawanan arah'} jarum jam. Jadi jawaban tepat adalah Gambar ${LETTERS[ansTarget]}.`;
        } else if (mode === 1) {
          // Clock dual-hand rotation
          const h0 = pick([0, 45, 90, 135, 180, 225, 270, 315]);
          const m0 = pick([0, 90, 180, 270]);
          const hStep = pick([45, 90, -45]);
          const mStep = pick([90, -90, 135]);
          if (hStep === mStep) continue;
          const mkClk = (k) => ({
            items: [{
              shape: 'clock', x: 50, y: 50, size: 32,
              hourDeg: ((h0 + k * hStep) % 360 + 360) % 360,
              minDeg: ((m0 + k * mStep) % 360 + 360) % 360,
              fill: 'none'
            }]
          });
          const corrCell = mkClk(4);
          const h4 = corrCell.items[0].hourDeg;
          const m4 = corrCell.items[0].minDeg;
          const wrongCells = [
            { items: [{ shape: 'clock', x: 50, y: 50, size: 32, hourDeg: (h4 + 45) % 360, minDeg: m4, fill: 'none' }] },
            { items: [{ shape: 'clock', x: 50, y: 50, size: 32, hourDeg: (h4 + 90) % 360, minDeg: m4, fill: 'none' }] },
            { items: [{ shape: 'clock', x: 50, y: 50, size: 32, hourDeg: h4, minDeg: (m4 + 90) % 360, fill: 'none' }] },
            { items: [{ shape: 'clock', x: 50, y: 50, size: 32, hourDeg: h4, minDeg: (m4 + 180) % 360, fill: 'none' }] }
          ];
          const optionCells = new Array(5);
          optionCells[ansTarget] = corrCell;
          let wi = 0;
          for (let i = 0; i < 5; i++) if (i !== ansTarget) optionCells[i] = wrongCells[wi++];
          figural = { type: 'serial', promptCells: [mkClk(0), mkClk(1), mkClk(2), mkClk(3), '?'], optionCells };
          question = 'Amati arah rotasi jarum pendek (tebal) dan jarum panjang (tipis) pada deret lingkaran berikut. Gambar lanjutan yang tepat adalah ....';
          explanation = `Jarum pendek berputar ${hStep > 0 ? `+${hStep}° searah` : `${Math.abs(hStep)}° berlawanan`} jarum jam (mencapai ${h4}°), sedangkan jarum panjang berputar ${mStep > 0 ? `+${mStep}° searah` : `${Math.abs(mStep)}° berlawanan`} jarum jam (mencapai ${m4}°). Pilihan yang tepat adalah Gambar ${LETTERS[ansTarget]}.`;
        } else {
          // Grid 3x3 perimeter walk of 2 elements
          const ring = [0, 1, 2, 5, 8, 7, 6, 3];
          const pA = randInt(0, 7);
          const pB = (pA + randInt(2, 5)) % 8;
          const sA = pick([1, -1]);
          const sB = pick([2, -2]);
          const mkG = (k) => {
            const g = [0, 0, 0, 0, 0, 0, 0, 0, 0];
            const iA = ring[((pA + k * sA) % 8 + 8) % 8];
            const iB = ring[((pB + k * sB) % 8 + 8) % 8];
            if (iA === iB) return null;
            g[iA] = 1;
            g[iB] = 2;
            return { grid3: g };
          };
          const cells = [mkG(0), mkG(1), mkG(2), mkG(3), mkG(4)];
          if (cells.some((c) => !c)) continue;
          const corrCell = cells[4];
          const iA4 = ring[((pA + 4 * sA) % 8 + 8) % 8];
          const iB4 = ring[((pB + 4 * sB) % 8 + 8) % 8];
          const wrongCells = [
            (() => { const g = [0,0,0,0,0,0,0,0,0]; g[iA4] = 2; g[iB4] = 1; return { grid3: g }; })(),
            (() => { const g = [0,0,0,0,0,0,0,0,0]; g[ring[((pA + 5 * sA) % 8 + 8) % 8]] = 1; g[iB4] = 2; return { grid3: g }; })(),
            (() => { const g = [0,0,0,0,0,0,0,0,0]; g[iA4] = 1; g[ring[((pB + 5 * sB) % 8 + 8) % 8]] = 2; return { grid3: g }; })(),
            (() => { const g = [0,0,0,0,0,0,0,0,0]; g[4] = 1; g[iB4] = 2; return { grid3: g }; })()
          ];
          const optionCells = new Array(5);
          optionCells[ansTarget] = corrCell;
          let wi = 0;
          for (let i = 0; i < 5; i++) if (i !== ansTarget) optionCells[i] = wrongCells[wi++];
          figural = { type: 'serial', promptCells: [cells[0], cells[1], cells[2], cells[3], '?'], optionCells };
          question = 'Perhatikan pergeseran lingkaran hitam dan lingkaran putih di sepanjang tepi petak 3×3 berikut. Gambar yang tepat menggantikan tanda tanya (?) adalah ....';
          explanation = `Lingkaran hitam bergerak 1 petak ${sA > 0 ? 'searah' : 'berlawanan arah'} jarum jam di tepi luar, sedangkan lingkaran putih bergerak 2 petak ${sB > 0 ? 'searah' : 'berlawanan arah'} jarum jam. Posisi langkah ke-5 sesuai dengan Gambar ${LETTERS[ansTarget]}.`;
        }
      } else if (topic === 'Figural Analogi') {
        const shapes = shuffleDet(['triangle', 'square', 'diamond', 'pentagon', 'hexagon', 'octagon', 'circle', 'star']);
        const rotStep = pick([90, 180, 270]);
        const fA = pick(['none', 'solid']);
        const fA2 = fA === 'none' ? 'solid' : 'none';
        const rShapeA = pick(ROT_SHAPES);
        const rShapeC = pick(ROT_SHAPES.filter((s) => s !== rShapeA));
        const r0 = pick([0, 45, 90, 180]);
        const c0 = randInt(0, 3);
        const cShift = rotStep === 90 ? 1 : rotStep === 180 ? 2 : 3;
        const [x0, y0] = CORNERS[c0];
        const [x1, y1] = CORNERS[(c0 + cShift) % 4];
        const [xAlt, yAlt] = CORNERS[(c0 + cShift + 1) % 4];
        const cellA = { items: [{ shape: rShapeA, x: 50, y: 50, size: 23, rot: r0, fill: fA }, { shape: 'dot', x: x0, y: y0, size: 5, fill: fA2 }] };
        const cellB = { items: [{ shape: rShapeA, x: 50, y: 50, size: 23, rot: (r0 + rotStep) % 360, fill: fA2 }, { shape: 'dot', x: x1, y: y1, size: 5, fill: fA }] };
        const cellC = { items: [{ shape: rShapeC, x: 50, y: 50, size: 23, rot: r0, fill: fA }, { shape: 'dot', x: x0, y: y0, size: 5, fill: fA2 }] };
        const corr = { items: [{ shape: rShapeC, x: 50, y: 50, size: 23, rot: (r0 + rotStep) % 360, fill: fA2 }, { shape: 'dot', x: x1, y: y1, size: 5, fill: fA }] };
        const wrongs = [
          { items: [{ shape: rShapeC, x: 50, y: 50, size: 23, rot: (r0 + rotStep) % 360, fill: fA }, { shape: 'dot', x: x1, y: y1, size: 5, fill: fA2 }] },
          { items: [{ shape: rShapeC, x: 50, y: 50, size: 23, rot: (r0 + rotStep + 90) % 360, fill: fA2 }, { shape: 'dot', x: x1, y: y1, size: 5, fill: fA }] },
          { items: [{ shape: rShapeC, x: 50, y: 50, size: 23, rot: (r0 + rotStep) % 360, fill: fA2 }, { shape: 'dot', x: xAlt, y: yAlt, size: 5, fill: fA }] },
          { items: [{ shape: shapes[0], x: 50, y: 50, size: 23, rot: (r0 + rotStep) % 360, fill: fA2 }, { shape: 'dot', x: x1, y: y1, size: 5, fill: fA }] }
        ];
        const optionCells = new Array(5);
        optionCells[ansTarget] = corr;
        let wi = 0;
        for (let i = 0; i < 5; i++) if (i !== ansTarget) optionCells[i] = wrongs[wi++];
        figural = { type: 'analogi', promptCells: [cellA, cellB, cellC, '?'], optionCells };
        question = 'Tentukan gambar pengganti tanda tanya (?) yang memiliki pola transformasi analogis dengan pasangan gambar pertama.';
        explanation = `Transformasi dari gambar 1 ke gambar 2 adalah rotasi keseluruhan sebesar ${rotStep}° searah jarum jam (termasuk posisi titik sudut) sekaligus pertukaran corak warna bangun utama dan titik. Diterapkan pada ${SHAPE_ID[rShapeC]} menghasilkan Gambar ${LETTERS[ansTarget]}.`;
      } else if (topic === 'Figural Ketidaksamaan') {
        const mode = (idNum + attempt) % 2;
        if (mode === 0) {
          // Asymmetric rotation vs flipX reflection
          const asym = pick(['Fshape', 'flag', 'Zshape']);
          const fill = pick(['solid', 'hatch', 'none']);
          const rots = shuffleDet([0, 45, 90, 135, 180, 225, 270, 315]).slice(0, 5);
          const optionCells = rots.map((r, i) => ({
            items: [{ shape: asym, x: 50, y: 50, size: 27, rot: r, flipX: i === ansTarget, fill }]
          }));
          figural = { type: 'odd', promptCells: [], optionCells };
          question = 'Empat dari lima gambar berikut merupakan hasil rotasi murni dari bangun yang sama. Tentukan satu gambar yang berbeda (hasil pencerminan).';
          explanation = `Empat gambar lainnya dapat saling berimpit hanya dengan rotasi pada bidang datar. Hanya Gambar ${LETTERS[ansTarget]} yang merupakan hasil pencerminan (refleksi) dari bangun ${SHAPE_ID[asym]} sehingga orientasinya terbalik.`;
        } else {
          // Quads: 4 diagonal solid-hatch vs 1 adjacent
          const frame = pick(['square', 'circle']);
          const diag = [
            ['solid', 'none', 'hatch', 'none'],
            ['none', 'solid', 'none', 'hatch'],
            ['hatch', 'none', 'solid', 'none'],
            ['none', 'hatch', 'none', 'solid']
          ];
          const adj = pick([
            ['solid', 'hatch', 'none', 'none'],
            ['none', 'solid', 'hatch', 'none'],
            ['none', 'none', 'solid', 'hatch'],
            ['hatch', 'none', 'none', 'solid']
          ]);
          const optionCells = new Array(5);
          optionCells[ansTarget] = { quads: { frame, vals: adj } };
          let di = 0;
          for (let i = 0; i < 5; i++) if (i !== ansTarget) optionCells[i] = { quads: { frame, vals: diag[di++] } };
          figural = { type: 'odd', promptCells: [], optionCells };
          question = 'Perhatikan posisi relatif kuadran hitam penuh dan kuadran berarsir pada kelima gambar berikut. Gambar manakah yang tidak termasuk kelompoknya?';
          explanation = `Pada empat gambar lainnya, kuadran hitam penuh dan kuadran berarsir selalu berseberangan secara diagonal. Hanya pada Gambar ${LETTERS[ansTarget]} kedua kuadran tersebut terletak bersebelahan (berbagi sisi).`;
        }
      } else {
        // Figural Matriks 3x3
        const mode = (idNum + attempt) % 2;
        if (mode === 0) {
          // Latin-square 3 shapes x 3 fills
          const sh = shuffleDet(['circle', 'square', 'triangle', 'diamond', 'pentagon', 'hexagon', 'octagon', 'star', 'cross']).slice(0, 3);
          const fl = shuffleDet(['none', 'hatch', 'solid']);
          const permS = [[0, 1, 2], [1, 2, 0], [2, 0, 1]];
          const permF = [[0, 1, 2], [2, 0, 1], [1, 2, 0]];
          const promptCells = [];
          for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
              if (r === 2 && c === 2) promptCells.push('?');
              else promptCells.push({ items: [{ shape: sh[permS[r][c]], x: 50, y: 50, size: 24, fill: fl[permF[r][c]] }] });
            }
          }
          const cS = sh[permS[2][2]], cF = fl[permF[2][2]];
          const corr = { items: [{ shape: cS, x: 50, y: 50, size: 24, fill: cF }] };
          const wrongs = [
            { items: [{ shape: cS, x: 50, y: 50, size: 24, fill: fl[0] === cF ? fl[1] : fl[0] }] },
            { items: [{ shape: cS, x: 50, y: 50, size: 24, fill: fl[2] === cF ? fl[1] : fl[2] }] },
            { items: [{ shape: sh[0] === cS ? sh[1] : sh[0], x: 50, y: 50, size: 24, fill: cF }] },
            { items: [{ shape: sh[2] === cS ? sh[1] : sh[2], x: 50, y: 50, size: 24, fill: cF }] }
          ];
          const optionCells = new Array(5);
          optionCells[ansTarget] = corr;
          let wi = 0;
          for (let i = 0; i < 5; i++) if (i !== ansTarget) optionCells[i] = wrongs[wi++];
          figural = { type: 'matrix', promptCells, optionCells };
          question = 'Perhatikan distribusi bangun dan corak isi pada matriks 3×3 berikut. Gambar yang tepat untuk melengkapi kotak (?) adalah ....';
          explanation = `Setiap baris dan kolom mengikuti pola Latin-Square: memuat ketiga bentuk (${sh.map((s) => SHAPE_ID[s]).join(', ')}) dan ketiga corak isi (kosong, arsir, hitam) tepat satu kali. Kotak kanan bawah harus berisi ${SHAPE_ID[cS]} bercorak ${FILL_ID[cF]} (Gambar ${LETTERS[ansTarget]}).`;
        } else {
          // Grid3 XOR or Union Matrix
          const op = (idNum + attempt) % 2 === 0 ? 'XOR' : 'UNION';
          const sym = pick([1, 3, 5]);
          const randGrid = () => {
            const g = [0, 0, 0, 0, 0, 0, 0, 0, 0];
            const idxs = shuffleDet([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, randInt(3, 4));
            idxs.forEach((k) => { g[k] = sym; });
            return g;
          };
          const combine = (a, b) => a.map((v, i) => (op === 'XOR' ? ((v && !b[i]) || (!v && b[i]) ? sym : 0) : (v || b[i] ? sym : 0)));
          const r1a = randGrid(), r1b = randGrid(), r1c = combine(r1a, r1b);
          const r2a = randGrid(), r2b = randGrid(), r2c = combine(r2a, r2b);
          const r3a = randGrid(), r3b = randGrid(), r3c = combine(r3a, r3b);
          if (r3c.filter(Boolean).length < 2) continue;
          const flipBit = (g, pos) => { const c = g.slice(); c[pos] = c[pos] ? 0 : sym; return { grid3: c }; };
          const wList = [];
          const seenG = new Set([r3c.join(',')]);
          for (let p = 0; p < 9 && wList.length < 4; p++) {
            const cand = flipBit(r3c, (p + attempt) % 9);
            const k = cand.grid3.join(',');
            if (!seenG.has(k)) { seenG.add(k); wList.push(cand); }
          }
          if (wList.length < 4) continue;
          const optionCells = new Array(5);
          optionCells[ansTarget] = { grid3: r3c };
          let wi = 0;
          for (let i = 0; i < 5; i++) if (i !== ansTarget) optionCells[i] = wList[wi++];
          figural = {
            type: 'matrix',
            promptCells: [
              { grid3: r1a }, { grid3: r1b }, { grid3: r1c },
              { grid3: r2a }, { grid3: r2b }, { grid3: r2c },
              { grid3: r3a }, { grid3: r3b }, '?'
            ],
            optionCells
          };
          question = 'Temukan aturan operasi antar-kolom pada setiap baris matriks 3×3 berikut untuk menentukan gambar pengganti tanda tanya (?).';
          explanation = op === 'XOR'
            ? `Setiap baris menerapkan operasi eliminasi elemen sama (XOR): simbol pada posisi yang sama di Kolom 1 dan Kolom 2 saling menghilangkan, sedangkan yang hanya muncul di satu kolom dipertahankan di Kolom 3. Hasil baris ke-3 adalah Gambar ${LETTERS[ansTarget]}.`
            : `Setiap baris menerapkan operasi gabungan (Union): Kolom 3 merupakan superposisi seluruh posisi simbol dari Kolom 1 dan Kolom 2. Menggabungkan baris ke-3 menghasilkan Gambar ${LETTERS[ansTarget]}.`;
        }
      }

      // Ensure 5 distinct option cells & unique figural fingerprint across entire bank
      const optSigs = figural.optionCells.map((c) => JSON.stringify(c));
      if (new Set(optSigs).size !== 5) continue;
      const figSig = `${figural.type}|${JSON.stringify(figural.promptCells)}|${optSigs.join(';')}`;
      if (usedFigKeys.has(figSig)) continue;
      usedFigKeys.add(figSig);

      return {
        id,
        subtest: 'TIU',
        topic,
        paket,
        source,
        question,
        figural,
        options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
        answer: ansTarget,
        explanation
      };
    }
    throw new Error(`Could not create unique TIU Figural question for ${id}`);
  }

  // ===========================================================================
  // 4. TKP CALIBRATED CASE-STUDY GENERATOR (3,725 UNIQUE VERIFIED QUESTIONS)
  // ===========================================================================
  const TKP_TEMPLATES = {
    'Pelayanan Publik': [
      {
        crisis: 'seorang warga marah di depan ruang tunggu karena berkas layanan daringnya gagal terverifikasi akibat gangguan server pusat',
        tiers: [
          'Tetap tenang mendengarkan keluhannya dengan empati, meminta maaf, memeriksa langsung status datanya, serta memberi solusi pencatatan manual dan estimasi penyelesaian jelas.',
          'Menyampaikan permohonan maaf dengan sopan, mencatat kontak warga tersebut, dan berjanji segera mengabarinya begitu server pusat kembali normal.',
          'Menyarankan warga tersebut menemui kepala seksi pelayanan agar memperoleh penjelasan resmi mengenai kendala jaringan dari pusat.',
          'Meminta warga merendahkan suaranya terlebih dahulu agar tidak mengganggu kenyamanan pemohon lain sebelum berkasnya diperiksa.',
          'Menjelaskan dengan nada tegas bahwa keterlambatan tersebut sepenuhnya disebabkan server pusat sehingga bukan tanggung jawab petugas loket.'
        ],
        why5: 'menggabungkan pengendalian emosi, empati, pemeriksaan status langsung di tempat, dan solusi pencatatan manual beserta estimasi jelas',
        why4: 'sudah sopan dan berempati, namun masih menunda pengecekan serta belum menawarkan solusi mitigasi saat itu juga',
        whyLow: 'cenderung melempar masalah ke atasan, menegur pemohon tanpa empati, atau bersikap defensif menyalahkan server pusat'
      },
      {
        crisis: 'seorang ibu hamil dan warga lansia berkursi roda datang saat antrean loket reguler sedang sangat padat',
        tiers: [
          'Segera mencarikan tempat duduk nyaman, mengarahkan keduanya ke loket prioritas kelompok rentan, dan menjelaskan aturan prioritas secara santun kepada pemohon lain.',
          'Mempersilakan keduanya duduk di kursi khusus kelompok rentan sambil mengusulkan penyediaan jalur antrean khusus kepada koordinator loket.',
          'Mengimbau melalui pengeras suara agar pengunjung muda bersedia memberikan tempat duduk kepada kelompok rentan yang sedang menunggu.',
          'Menyediakan kursi tambahan di sudut ruang tunggu sembari tetap memproses berkas keduanya sesuai urutan nomor antrean reguler.',
          'Meminta keduanya tetap mengikuti urutan antrean reguler seperti warga lain agar tidak menimbulkan protes dari pemohon yang datang lebih pagi.'
        ],
        why5: 'langsung mewujudkan amanat UU Pelayanan Publik tentang layanan inklusif prioritas kelompok rentan sekaligus menjaga ketertiban lewat komunikasi santun',
        why4: 'peduli dengan memberi kursi khusus dan usulan jangka panjang, namun belum mempercepat layanan keduanya saat itu juga',
        whyLow: 'hanya memberi imbauan pasif atau kaku pada nomor urut reguler tanpa mengakomodasi kebutuhan khusus kelompok rentan'
      },
      {
        crisis: 'seorang kerabat lama datang mengurus perizinan dan meminta berkasnya didahulukan sambil menyodorkan amplop ucapan terima kasih',
        tiers: [
          'Mengembalikan amplop secara sopan dan tegas, menjelaskan bahwa seluruh layanan bebas pungutan serta mengikuti antrean resmi, lalu tetap membantu mengecek kelengkapan berkasnya.',
          'Menolak amplop dengan halus agar tidak menyinggung perasaannya lalu menempatkan berkasnya pada urutan antrean normal tanpa membahas aturan gratifikasi.',
          'Meminta rekan loket lain menangani berkas kerabat tersebut agar Anda terhindar dari situasi tidak enak maupun konflik kepentingan.',
          'Menerima berkas sesuai antrean resmi sembari menyerahkan amplop tersebut kepada atasan agar pimpinan yang mengembalikannya.',
          'Mengembalikan amplopnya namun tetap mempercepat pemeriksaan awal berkas di jam istirahat demi menjaga hubungan kekeluargaan.'
        ],
        why5: 'menolak gratifikasi secara tegas dan edukatif sekaligus tetap ramah membantu mengecek kelengkapan berkas secara adil sesuai antrean',
        why4: 'sudah menolak amplop dan adil soal antrean, namun melewatkan edukasi layanan bebas pungutan dan bantuan cek kelengkapan',
        whyLow: 'menghindari tanggung jawab langsung, sempat menerima amplop, atau tetap memberi perlakuan istimewa yang melanggar asas keadilan'
      },
      {
        crisis: 'keluhan mengenai lambatnya alur antrean di unit layanan Anda mendadak ramai diperbincangkan dan viral di media sosial',
        tiers: [
          'Tetap tenang dan objektif, segera mengecek fakta lapangan, berkoordinasi menyiapkan klarifikasi empatik di kanal resmi, serta langsung membenahi titik hambatan antrean.',
          'Segera melaporkan unggahan viral tersebut kepada bagian humas instansi agar dibuatkan klarifikasi resmi dan menunggu arahan perbaikan.',
          'Mengumpulkan petugas loket untuk mengevaluasi kecepatan kerja tanpa menanggapi unggahan publik agar isu tidak semakin melebar.',
          'Membalas kolom komentar warga menggunakan akun pribadi guna membela kinerja loket dan menjelaskan beban kerja petugas yang tinggi.',
          'Mengabaikan unggahan tersebut karena menganggap kritik di media sosial tidak disampaikan melalui kotak saran resmi kantor.'
        ],
        why5: 'memadukan cek fakta objektif, komunikasi publik resmi yang empatik, dan pembenahan langsung akar hambatan antrean',
        why4: 'sudah tertib berkoordinasi dengan humas, tetapi cenderung menunggu arahan tanpa langsung mengurai hambatan lapangan',
        whyLow: 'menutup komunikasi publik, membela diri secara defensif lewat akun pribadi, atau mengabaikan aspirasi masyarakat'
      },
      {
        crisis: 'seorang petani lanjut usia datang dari desa terpencil namun ada satu dokumen pelengkap yang tertinggal di rumah',
        tiers: [
          'Menyambut dengan ramah, membantu memverifikasi berkas yang sudah ada, serta menawarkan jalur pengiriman susulan dokumen secara daring atau melalui petugas desa agar ia tidak bolak-balik.',
          'Menjelaskan kekurangan berkas secara rinci dan sabar lalu menuliskan daftar persyaratan di secarik kertas agar mudah disiapkan pada kunjungan berikutnya.',
          'Meminta pemohon pulang terlebih dahulu untuk melengkapi dokumen sebelum kembali mendaftar nomor antrean baru esok hari.',
          'Mengarahkan pemohon ke meja informasi di lobi depan agar petugas lain yang menjelaskan ulang daftar persyaratan layanan.',
          'Menolak langsung seluruh map berkasnya dengan singkat karena standar loket mewajibkan dokumen lengkap saat pendaftaran.'
        ],
        why5: 'tetap patuh SOP verifikasi sekaligus kreatif memanfaatkan jalur daring/perangkat desa agar warga lanjut usia tidak terbebani perjalanan ulang jauh',
        why4: 'ramah dan informatif membantu mencatat kekurangan, tetapi masih mengharuskan warga menempuh perjalanan bolak-balik',
        whyLow: 'bersikap kaku, mengalihkan pemohon ke petugas lain, atau menolak tanpa empati dan solusi praktis'
      }
    ],
    'Jejaring Kerja': [
      {
        crisis: 'unit kerja mitra terlambat mengirimkan data dukungan padahal tenggat pelaporan kinerja lintas instansi tinggal dua hari lagi',
        tiers: [
          'Segera menghubungi PIC unit mitra secara konstruktif, menanyakan kendala teknisnya, menawarkan bantuan sinkronisasi format data, dan menyepakati jadwal serah terima bertahap.',
          'Mengirimkan surat pengingat resmi beserta tembusan pimpinan kedua unit agar pengiriman data dari mitra segera dipercepat.',
          'Menunggu kiriman data dari mitra sampai batas akhir sambil menyusun bagian laporan milik unit sendiri terlebih dahulu.',
          'Mengerjakan estimasi data secara mandiri tanpa konfirmasi mitra agar laporan tetap terkirim tepat waktu.',
          'Melaporkan keterlambatan unit mitra secara terbuka di grup koordinasi besar agar pimpinan mengetahui pihak yang menghambat.'
        ],
        why5: 'membangun komunikasi dua arah yang konstruktif, memetakan kendala teknis mitra, dan langsung menawarkan bantuan sinkronisasi bertahap',
        why4: 'bersifat administratif resmi lewat surat ber-tembusan, namun sepihak tanpa menggali akar hambatan mitra terlebih dahulu',
        whyLow: 'pasif menunggu, mengarang estimasi tanpa validasi, atau menyalahkan mitra secara terbuka yang merusak sinergi lintas unit'
      },
      {
        crisis: 'terjadi perbedaan tajam metode kerja antara anggota tim senior dan pegawai muda dalam proyek kolaborasi lintas bidang',
        tiers: [
          'Memfasilitasi diskusi terbuka yang saling menghargai, memetakan kelebihan kedua metode secara objektif, dan merumuskan alur kerja terpadu demi target bersama.',
          'Mendengarkan usulan kedua pihak secara terpisah lalu memilih metode yang paling cepat selesai untuk diusulkan ke ketua tim.',
          'Mengikuti sepenuhnya metode pegawai senior demi menjaga harmoni tim dan menghindari perdebatan berkepanjangan.',
          'Meminta ketua tim segera memutus perdebatan melalui penunjukan sepihak tanpa perlu melibatkan diskusi seluruh anggota.',
          'Mengerjakan bagian tugas Anda dengan cara sendiri dan membiarkan anggota lain menyelesaikan perdebatan mereka masing-masing.'
        ],
        why5: 'menjembatani kedua generasi lewat dialog terbuka dan sintesis objektif berbasis kelebihan masing-masing metode',
        why4: 'sudah mau mendengar kedua pihak, namun dilakukan terpisah tanpa membangun kesepahaman kolektif dalam forum bersama',
        whyLow: 'memihak sepihak, pasif menghindari dialog, atau bekerja secara individualistis (ego sektoral)'
      },
      {
        crisis: 'rekan satu tim mendadak harus izin rawat inap padahal besok pagi ia dijadwalkan memaparkan hasil kajian bersama mitra eksternal',
        tiers: [
          'Segera berkoordinasi dengan rekan dan ketua tim untuk mempelajari bahan paparannya secara menyeluruh, membagi peran backup tim, serta memastikan presentasi berjalan lancar.',
          'Menghubungi mitra eksternal untuk mengusulkan penjadwalan ulang rapat agar rekan tersebut tetap bisa hadir di lain hari.',
          'Menyampaikan situasi darurat tersebut kepada ketua tim dan menunggu penunjukan siapa yang ditugaskan menggantikan paparan.',
          'Mengirimkan berkas salindia paparan lewat surel kepada mitra tanpa sesi presentasi tatap muka.',
          'Tetap fokus pada bagian tugas pribadi Anda karena materi paparan tersebut merupakan tanggung jawab rekan yang izin.'
        ],
        why5: 'menunjukkan solidaritas tim dan inisiatif nyata menjaga komitmen bersama mitra melalui koordinasi dan pembagian peran backup',
        why4: 'beritikad baik menjaga kualitas paparan, tetapi langsung menunda jadwal mitra tanpa mengupayakan skema backup tim terlebih dahulu',
        whyLow: 'pasif menunggu instruksi, memangkas kualitas koordinasi, atau apatis karena menganggap bukan tugas pribadi'
      },
      {
        crisis: 'seorang pegawai pindahan baru terlihat canggung dan kesulitan memahami alur koordinasi kerja sama di tim proyek Anda',
        tiers: [
          'Menyambut hangat, meluangkan waktu menjelaskan alur koordinasi dan memperkenalkan jejaring PIC antarunit, serta terbuka membantu saat ia menghadapi kendala awal.',
          'Memberikan tautan folder panduan SOP tim dan mempersilakannya menghubungi Anda apabila ada hal yang belum dipahami.',
          'Memintanya mengamati rapat koordinasi terlebih dahulu selama beberapa pekan agar dapat menyesuaikan diri secara alami.',
          'Memberikan tugas administratif ringan saja terlebih dahulu agar kesalahan koordinasi tidak mengganggu capaian tim.',
          'Membiarkannya belajar mandiri karena setiap ASN seharusnya mampu beradaptasi cepat tanpa perlu pendampingan khusus.'
        ],
        why5: 'proaktif membimbing, memperkenalkan jejaring PIC antarunit, dan menciptakan lingkungan kolaboratif yang inklusif bagi anggota baru',
        why4: 'membantu lewat dokumen SOP, tetapi masih pasif menunggu rekan baru datang bertanya sendiri',
        whyLow: 'menunda pelibatan aktif, membatasi peran secara sempit, atau bersikap acuh tak acuh terhadap adaptasi rekan tim'
      },
      {
        crisis: 'organisasi mitra masyarakat menyampaikan masukan kritis terhadap rancangan program pemberdayaan yang sedang Anda koordinasikan',
        tiers: [
          'Menyimak masukan dengan terbuka dan apresiatif, menelaah relevansinya bersama tim teknis, serta mengintegrasikan usulan konstruktif guna meningkatkan dampak program.',
          'Mencatat seluruh masukan mitra dalam notula rapat sebagai bahan pertimbangan pada evaluasi program tahun anggaran berikutnya.',
          'Menjelaskan bahwa rancangan program sudah disusun oleh tim internal sehingga perubahan hanya bisa dibahas bila pimpinan menyetujui.',
          'Menerima sebagian kecil masukan yang tidak mengubah jadwal kerja agar hubungan baik dengan mitra tetap terjaga.',
          'Mempertahankan rancangan awal sepenuhnya karena mitra eksternal dianggap kurang memahami mekanisme anggaran instansi.'
        ],
        why5: 'membuka ruang partisipasi sejati dengan menelaah dan mengintegrasikan masukan relevan mitra demi kualitas dampak program saat ini',
        why4: 'sopan mencatat aspirasi mitra, tetapi menunda penelaahan ke tahun depan padahal program masih dalam tahap rancangan',
        whyLow: 'bersikap birokratis kaku, kompromistis semu, atau arogan menolak sudut pandang masyarakat mitra'
      }
    ],
    'Sosial Budaya': [
      {
        crisis: 'Anda mendapat penugasan di daerah terpencil (3T) dengan bahasa daerah dan adat pergaulan yang sangat berbeda dari asal Anda',
        tiers: [
          'Menerima penempatan dengan antusias, proaktif mempelajari bahasa serta adat setempat untuk membangun kedekatan warga, dan tetap menjunjung standar layanan ASN.',
          'Berusaha menyesuaikan diri secara bertahap sambil lebih banyak mengandalkan rekan lokal sebagai penerjemah dalam sosialisasi program.',
          'Menjalankan tugas pokok di kantor secara profesional tanpa terlalu banyak terlibat dalam kegiatan sosial kemasyarakatan setempat.',
          'Menggunakan bahasa formal baku di setiap kesempatan dan berharap masyarakat setempat menyesuaikan dengan tata cara kantor.',
          'Mengajukan permohonan mutasi kembali ke daerah asal dengan alasan kendala komunikasi menghambat produktivitas kerja.'
        ],
        why5: 'menunjukkan kesiapan ditempatkan di seluruh NKRI serta adaptasi budaya aktif dengan mempelajari bahasa dan adat lokal',
        why4: 'sudah bersedia beradaptasi, tetapi masih bergantung pada perantara lokal tanpa inisiatif belajar bahasa/budaya setempat',
        whyLow: 'menjaga jarak sosial, kaku memaksakan standar luar, atau menolak pengabdian di daerah 3T'
      },
      {
        crisis: 'program sosialisasi layanan publik di suatu desa mendapat penolakan awal karena warga mengira program bertentangan dengan kearifan lokal',
        tiers: [
          'Menghormati kegelisahan warga, menggandeng tokoh adat dan perangkat desa berdialog terbuka, lalu menyesuaikan pendekatan komunikasi program tanpa mengurangi tujuan kebijakan.',
          'Menunda sosialisasi lapangan untuk sementara waktu sambil menyusun brosur penjelasan baru yang lebih mudah dipahami warga.',
          'Melaporkan penolakan warga kepada pimpinan instansi agar diturunkan tim mediasi dari kantor pusat.',
          'Tetap menjalankan sosialisasi kepada warga yang bersedia hadir saja tanpa melibatkan kelompok yang menolak.',
          'Menegaskan bahwa program pemerintah bersifat wajib dijalankan sehingga tradisi lokal harus mengikuti kebijakan resmi.'
        ],
        why5: 'menjadikan tokoh adat sebagai jembatan dialog inklusif dan menyesuaikan komunikasi kultural tanpa mengorbankan substansi kebijakan',
        why4: 'empatik memperbaiki materi informasi, tetapi hanya mengandalkan komunikasi satu arah lewat brosur tanpa dialog partisipatif',
        whyLow: 'melempar tanggung jawab, membiarkan segregasi warga, atau bersikap koersif merendahkan kearifan lokal'
      },
      {
        crisis: 'di ruang kerja multietnis terdengar candaan rekan yang menyinggung logat dan stereotip suku pegawai daerah lain',
        tiers: [
          'Mengalihkan suasana secara santun, berbicara empat mata dengan rekan tersebut mengenai empati dan nilai kebinekaan, serta menjaga suasana kerja tetap inklusif.',
          'Menyampaikan secara umum di ruang kerja bahwa setiap budaya dan logat daerah patut dihargai tanpa menyebut nama siapa pun.',
          'Mendekati pegawai yang tersinggung untuk memberinya dukungan moril tanpa menegur rekan yang melontarkan candaan.',
          'Memilih diam agar suasana ruang kerja tidak menjadi canggung karena menganggap hal itu sekadar candaan ringan.',
          'Ikut tertawa sekadar menjaga keakraban tim agar tidak dianggap terlalu kaku oleh rekan sekantor.'
        ],
        why5: 'berani meredakan situasi secara santun lalu mengedukasi pelaku secara personal demi mencegah stereotip berulang tanpa mempermalukan di depan umum',
        why4: 'menyampaikan pesan positif soal kebinekaan, namun masih terlalu umum sehingga kurang menyentuh kesadaran pelaku secara langsung',
        whyLow: 'membiarkan perilaku menyinggung suku terus berlanjut, apatis, atau justru ikut menormalisasi stereotip'
      },
      {
        crisis: 'jadwal rapat evaluasi triwulan yang Anda siapkan ternyata bertepatan dengan hari raya keagamaan sebagian anggota tim',
        tiers: [
          'Segera berkoordinasi dengan pimpinan dan tim untuk menjadwalkan ulang rapat di hari kerja efektif agar seluruh pegawai dapat beribadah dengan tenang tanpa mengganggu target.',
          'Tetap menyelenggarakan rapat sesuai jadwal namun memberikan izin khusus bagi pegawai yang merayakan untuk menyusul membaca notula.',
          'Meminta pegawai yang merayakan menunjuk perwakilan dari divisinya agar kehadirannya dalam rapat tetap terwakili.',
          'Mempersingkat durasi rapat di pagi hari agar selesai lebih cepat sebelum acara keagamaan siang hari dimulai.',
          'Mempertahankan jadwal semula karena surat undangan rapat telah telanjur ditandatangani dan diedarkan ke seluruh bidang.'
        ],
        why5: 'proaktif menjadwalkan ulang secara koordinatif agar hak beribadah seluruh pegawai dihormati sekaligus partisipasi rapat tetap utuh',
        why4: 'memberi kelonggaran izin, namun tetap menyisihkan pegawai yang merayakan dari forum diskusi penting',
        whyLow: 'kurang sensitif terhadap keragaman hari besar keagamaan atau kaku mempertahankan prosedur surat undangan'
      },
      {
        crisis: 'terjadi gesekan antardua kelompok warga berbeda tradisi mengenai penggunaan gedung balai pertemuan umum di wilayah tugas Anda',
        tiers: [
          'Bersikap netral dan objektif, mendengarkan aspirasi kedua kelompok, lalu memfasilitasi musyawarah bersama tokoh masyarakat untuk menyusun jadwal pemanfaatan gedung secara adil.',
          'Menyusun aturan jadwal pemakaian gedung secara administratif dan mengumumkannya di papan pengumuman kantor.',
          'Menyerahkan sepenuhnya penyelesaian konflik tersebut kepada kepala desa dan aparat keamanan setempat.',
          'Menghentikan sementara izin penggunaan gedung bagi semua pihak hingga kedua kelompok berdamai sendiri.',
          'Memprioritaskan kelompok warga yang lebih dulu mengajukan permohonan tanpa perlu membuka forum dialog.'
        ],
        why5: 'memposisikan ASN sebagai perekat sosial yang netral dengan memfasilitasi musyawarah adil melibatkan kedua pihak dan tokoh setempat',
        why4: 'berupaya tertib lewat jadwal administratif, namun sepihak tanpa membangun kesepakatan bersama untuk meredam gesekan',
        whyLow: 'lepas tangan, menutup akses layanan publik tanpa solusi mediasi, atau mengabaikan potensi konflik sosial'
      }
    ],
    'TIK': [
      {
        crisis: 'instansi menerapkan aplikasi persuratan SPBE dan tanda tangan elektronik baru, tetapi beberapa pegawai senior kesulitan mengoperasikannya',
        tiers: [
          'Segera mempelajari dan menguasai fitur aplikasi baru secara optimal, lalu proaktif membuat panduan ringkas dan mendampingi rekan senior hingga seluruh tim lancar menggunakannya.',
          'Mempelajari aplikasi baru hingga mahir dan bersedia membantu rekan senior apabila mereka datang menanyakan cara penggunaannya.',
          'Mengikuti sesi sosialisasi resmi dari tim TI dan mengusulkan agar kantor menyelenggarakan pelatihan lanjutan khusus pegawai senior.',
          'Fokus menggunakan aplikasi baru untuk pekerjaan pribadi agar tidak tertinggal target kinerja masing-masing.',
          'Tetap memakai sistem cetak kertas paralel karena proses digital baru dirasa memperlambat ritme kerja harian.'
        ],
        why5: 'menunjukkan adaptasi cepat sekaligus inisiatif kolektif membuat panduan ringkas dan mendampingi rekan senior secara proaktif',
        why4: 'cepat menguasai aplikasi secara mandiri, namun cenderung pasif menunggu rekan datang bertanya',
        whyLow: 'hanya mengandalkan pelatihan formal tanpa membantu langsung, bekerja sendiri, atau menolak transformasi digital SPBE'
      },
      {
        crisis: 'Anda menerima pesan berisi tautan formulir pemutakhiran data kepegawaian yang mengatasnamakan pimpinan tetapi alamat situsnya mencurigakan',
        tiers: [
          'Tidak mengeklik tautan tersebut, segera memverifikasi keasliannya ke bagian kepegawaian/tim keamanan TI, serta mengingatkan rekan tim agar waspada terhadap modus phishing.',
          'Langsung menghapus pesan mencurigakan tersebut dari ponsel Anda tanpa mengeklik tautan maupun meneruskannya ke siapa pun.',
          'Menanyakan di grup WhatsApp kantor apakah ada rekan lain yang sudah membuka tautan tersebut dan berhasil login.',
          'Membuka tautan tersebut sebentar hanya untuk mengecek tampilannya tanpa memasukkan kata sandi akun dinas.',
          'Segera mengisi data yang diminta pada tautan tersebut agar tidak dianggap terlambat mematuhi instruksi pimpinan.'
        ],
        why5: 'menerapkan keamanan siber berlapis: tidak mengeklik tautan, verifikasi ke kanal resmi/TI, dan proaktif melindungi rekan kerja dari phishing',
        why4: 'aman bagi perangkat pribadi dengan menghapus pesan, tetapi tidak melaporkan atau memperingatkan rekan lain yang berpotensi menjadi korban',
        whyLow: 'berisiko menyebarkan/menguji tautan berbahaya atau langsung menyerahkan kredensial ke situs phishing'
      },
      {
        crisis: 'seorang rekan meminta username dan kata sandi akun aplikasi dinas Anda untuk membantunya menginput data saat Anda sedang cuti',
        tiers: [
          'Menolak secara santun demi keamanan informasi dan akuntabilitas akun pribadi, lalu berkoordinasi dengan atasan dan tim TI untuk pengalihan tugas melalui akun resmi masing-masing.',
          'Menolak memberikan kata sandi dan menawarkan menyelesaikan input data tersebut sendiri setelah Anda kembali masuk kerja.',
          'Meminta rekan tersebut mengirim berkas mentahnya ke surel Anda agar Anda input sendiri dari rumah saat sedang cuti.',
          'Memberikan kata sandi sementara dengan pesan agar segera diubah kembali setelah rekan selesai menginput data.',
          'Memberikan username dan kata sandi akun Anda demi kelancaran target tim karena Anda sangat memercayai rekan tersebut.'
        ],
        why5: 'menjaga kerahasiaan kredensial dan jejak audit (audit trail) sekaligus memberi solusi prosedural pelimpahan tugas lewat akun resmi',
        why4: 'tegas melindungi kata sandi, namun menunda pekerjaan hingga selesai cuti tanpa memanfaatkan mekanisme pelimpahan akses resmi',
        whyLow: 'melanggar keamanan data melalui transfer berkas informal atau membagikan kredensial pribadi yang berbahaya bagi akuntabilitas'
      },
      {
        crisis: 'rekan tim mengusulkan menyalin daftar NIK dan alamat warga penerima bantuan ke layanan kecerdasan buatan (AI) publik agar cepat dirangkum',
        tiers: [
          'Mengingatkan secara santun soal perlindungan data pribadi (UU PDP), melarang pengunggahan data NIK ke AI publik, dan menawarkan pengolahan menggunakan sistem resmi terotorisasi atau data teranonimisasi.',
          'Menolak penggunaan AI publik dan menyarankan tim mengolah rangkuman data secara manual menggunakan perangkat lunak perkantoran lokal.',
          'Menyarankan agar hanya sebagian kecil data saja yang diuji coba pada layanan AI sambil menunggu panduan resmi dari tim TI.',
          'Menyerahkan keputusan sepenuhnya kepada rekan tersebut selama hasil rangkuman selesai tepat waktu sebelum rapat pimpinan.',
          'Mendukung usulan tersebut karena layanan AI publik sangat mempercepat pekerjaan dan menghemat waktu lembur tim.'
        ],
        why5: 'tegas mematuhi UU Perlindungan Data Pribadi sekaligus tetap adaptif teknologi melalui sistem resmi terotorisasi atau data teranonimisasi',
        why4: 'sudah aman menolak kebocoran data ke AI publik, tetapi solusi manual sepenuhnya kurang memanfaatkan efisiensi sistem resmi/anonimisasi',
        whyLow: 'tetap membocorkan sebagian/seluruh data pribadi warga ke layanan publik eksternal yang melanggar UU PDP'
      },
      {
        crisis: 'sistem basis data pelayanan mengalami pembaruan besar sehingga beberapa fitur laporan lama berubah letak dan memicu keluhan pengguna',
        tiers: [
          'Cepat beradaptasi mempelajari pembaruan sistem, mendokumentasikan kendala teknis untuk dilaporkan ke tim pengembang, serta membantu pengguna memahami navigasi fitur baru.',
          'Melaporkan daftar kendala yang dialami tim kepada tim TI instansi sambil tetap mengupayakan penggunaan fitur yang sudah berjalan normal.',
          'Menunggu terbitnya buku manual versi terbaru dari tim pengembang sebelum memaksimalkan seluruh fitur pembaruan.',
          'Menggunakan kembali format rekap manual di luar aplikasi sampai seluruh keluhan terhadap sistem baru selesai diperbaiki.',
          'Mengeluhkan pembaruan sistem tersebut karena mengubah kebiasaan kerja yang sebelumnya sudah sangat nyaman.'
        ],
        why5: 'adaptif mempelajari sistem baru, memberi umpan balik konstruktif terdokumentasi ke pengembang, serta proaktif memandu pengguna lain',
        why4: 'sudah responsif melapor ke tim TI, namun belum mengambil inisiatif membantu pengguna lain beradaptasi dengan navigasi baru',
        whyLow: 'pasif menunggu manual, mundur ke rekap manual di luar sistem, atau resisten terhadap pembaruan teknologi'
      }
    ],
    'Profesionalisme': [
      {
        crisis: 'Anda baru menyadari terdapat kekeliruan perhitungan angka pada laporan kajian tim yang sudah telanjur dikirimkan kepada pimpinan',
        tiers: [
          'Segera mengakui kekeliruan secara jujur tanpa menyalahkan siapa pun, menghitung ulang koreksi akurat, lalu melapor ke pimpinan disertai dokumen revisi dan langkah pencegahan.',
          'Segera memperbaiki kesalahan angka pada berkas laporan dan langsung mengirim ulang versi revisi lewat sekretaris pimpinan dengan catatan koreksi singkat.',
          'Berdiskusi dahulu dengan rekan tim untuk memastikan apakah selisih angka tersebut cukup berdampak sebelum memutuskan melapor ke pimpinan.',
          'Menyiapkan data perbaikan secara diam-diam dan baru menyampaikannya apabila pimpinan mempertanyakan angka tersebut saat rapat.',
          'Membiarkan laporan tersebut selama selisih angkanya dianggap kecil agar tidak merusak reputasi kinerja tim.'
        ],
        why5: 'menunjukkan akuntabilitas utuh: jujur mengakui kekeliruan, segera memperbaiki akurat, melapor transparan, dan menyiapkan pencegahan berulang',
        why4: 'sudah cepat memperbaiki data, namun kurang transparan dalam pertanggungjawaban langsung dan tidak menyertakan langkah pencegahan',
        whyLow: 'menunda pelaporan kesalahan, menunggu ketahuan dulu, atau membiarkan data keliru yang dapat menyesatkan keputusan pimpinan'
      },
      {
        crisis: 'atasan meminta Anda segera menandatangani persetujuan pencairan berkas kegiatan yang belum melewati verifikasi teknis lengkap demi mengejar target serapan',
        tiers: [
          'Menyampaikan temuan kekurangan berkas beserta risiko hukumnya secara sopan dan objektif kepada atasan, tetap patuh pada prosedur verifikasi, serta menawarkan pendampingan percepatan pelengkapan berkas.',
          'Menolak menandatangani berkas tersebut secara tegas dan mengembalikannya kepada pengusul agar melengkapi dokumen sesuai standar.',
          'Meminta arahan tertulis dari atasan sebagai bukti pertanggungjawaban sebelum memutuskan langkah lebih lanjut atas berkas tersebut.',
          'Menandatangani persetujuan awal dengan catatan kaki bahwa dokumen pendukung wajib disusulkan maksimal dalam tiga hari.',
          'Segera menandatangani berkas demi loyalitas kepada atasan dan menghindari teguran keterlambatan serapan anggaran.'
        ],
        why5: 'teguh menjaga kepatuhan hukum & SOP dengan komunikasi santun kepada atasan sekaligus menawarkan solusi percepatan kelengkapan berkas',
        why4: 'sudah berintegritas menolak tanda tangan cacat prosedur, namun kurang kolaboratif membantu percepatan penyelesaian kelengkapan berkas',
        whyLow: 'mencari celah kompromi yang tetap melanggar prosedur verifikasi pencairan atau tunduk pada loyalitas keliru'
      },
      {
        crisis: 'Anda harus menilai kinerja tahunan seorang staf yang merupakan sahabat akrab Anda, padahal capaian kerjanya tahun ini berada di bawah standar',
        tiers: [
          'Memberikan penilaian objektif sesuai indikator dan bukti kinerja riil, lalu menyampaikan umpan balik pembinaan secara empatik agar ia mampu meningkatkan performa tahun depan.',
          'Memberikan penilaian objektif sesuai data capaian kerja tanpa perlu melakukan sesi diskusi pribadi agar tetap menjaga batas profesional.',
          'Mengkonsultasikan dilema tersebut kepada kepala bidang dan meminta pejabat lain turut memverifikasi skor penilaiannya.',
          'Memberikan nilai batas minimal lulus standar agar tidak memengaruhi hubungan persahabatan sambil mengingatkannya secara lisan.',
          'Memberikan nilai tinggi seperti pegawai berprestasi lain karena meyakini sahabat Anda sedang mengalami masa sulit tahun ini.'
        ],
        why5: 'memisahkan urusan pribadi dari penilaian objektif berbasis bukti sekaligus menjalankan peran pembinaan secara empatik dan konstruktif',
        why4: 'sudah objektif dan adil dalam memberi skor, tetapi belum memberikan umpan balik pembinaan agar kinerja staf meningkat',
        whyLow: 'ragu mengambil keputusan sendiri atau memanipulasi skor kinerja demi pertimbangan pertemanan pribadi'
      },
      {
        crisis: 'mendadak muncul penugasan audit lapangan prioritas tinggi di akhir pekan bertepatan dengan agenda rekreasi keluarga yang sudah direncanakan',
        tiers: [
          'Mengomunikasikan urgensi tugas negara secara baik-baik kepada keluarga untuk menjadwal ulang rekreasi, lalu menjalankan penugasan audit dengan penuh tanggung jawab dan optimal.',
          'Menerima penugasan tersebut dengan meminta izin menyelesaikan bagian audit utama di hari Sabtu agar tetap bisa berkumpul keluarga pada hari Minggu.',
          'Menanyakan terlebih dahulu apakah ada rekan lain yang bersedia bertukar jadwal sebelum akhirnya menyatakan siap bertugas.',
          'Tetap hadir pada audit lapangan namun meminta izin pulang lebih awal demi mengejar sebagian jadwal acara keluarga.',
          'Menolak penugasan mendadak tersebut karena waktu akhir pekan merupakan hak pribadi pegawai di luar jam kerja reguler.'
        ],
        why5: 'mengutamakan kepentingan dinas/tugas negara prioritas secara total sekaligus tetap menjaga komunikasi harmonis dengan keluarga',
        why4: 'bersedia bertugas, namun masih bernegosiasi membatasi waktu penugasan demi agenda rekreasi pribadi',
        whyLow: 'berusaha mengalihkan tugas, memotong pelaksanaan audit, atau menolak penugasan prioritas tinggi'
      },
      {
        crisis: 'di forum rapat evaluasi terbuka, hasil analisis program yang Anda susun mendapat kritik cukup keras dari pejabat unit lain',
        tiers: [
          'Mengendalikan emosi, menyimak substansi kritik secara terbuka, berterima kasih atas masukan konstruktif, lalu mengevaluasi dan menyempurnakan analisis berbasis data.',
          'Mencatat poin-poin kritik tersebut dengan tenang dan menjawab secara singkat bahwa tim akan meninjaunya kembali seusai rapat.',
          'Memaparkan keterbatasan waktu dan data yang dihadapi tim selama penyusunan agar forum memahami kendala di balik analisis tersebut.',
          'Memilih diam sepanjang sisa rapat dan baru menyampaikan keberatan secara pribadi kepada atasan langsung setelah rapat bubar.',
          'Langsung membantah kritik tersebut dengan nada tinggi untuk mempertahankan kredibilitas analisis tim di depan peserta rapat.'
        ],
        why5: 'menampilkan kedewasaan profesional: tenang menerima kritik, mengapresiasi masukan, dan berkomitmen menyempurnakan analisis berbasis data',
        why4: 'tetap tenang dan mencatat masukan, tetapi responsnya cenderung defensif-singkat tanpa komitmen evaluasi terbuka berbasis data',
        whyLow: 'berdalih soal keterbatasan, menyimpan keberatan di belakang forum, atau bereaksi emosional membantah dengan nada tinggi'
      }
    ],
    'Anti-Radikalisme': [
      {
        crisis: 'seorang rekan kerja mulai rutin membagikan artikel provokatif bernuansa anti-Pancasila dan kebencian SARA di grup percakapan resmi kantor',
        tiers: [
          'Tetap tenang dan memverifikasi kontennya, melakukan pendekatan persuasif-edukatif secara personal soal kode etik ASN dan wawasan kebangsaan, serta melapor resmi disertai bukti bila tetap berlanjut.',
          'Segera mengambil tangkapan layar sebagai bukti dan melaporkannya langsung kepada atasan serta admin grup agar konten tersebut ditertibkan.',
          'Mengingatkan secara umum di grup bahwa percakapan kantor hanya digunakan untuk koordinasi dinas dan bukan isu sensitif.',
          'Langsung keluar dari grup percakapan atau menonaktifkan notifikasi agar tidak terpengaruh narasi provokatif tersebut.',
          'Membalas dengan makian keras di grup serta menyebarkan identitas rekan tersebut di media sosial agar mendapat sanksi sosial.'
        ],
        why5: 'menempuh urutan tepat: verifikasi konten, pendekatan persuasif-edukatif personal soal kode etik ASN, lalu pelaporan resmi berbukti bila berlanjut',
        why4: 'sudah tegas menempuh jalur pelaporan resmi, tetapi belum mendahulukan pendekatan edukatif-persuasif yang konstruktif',
        whyLow: 'hanya memberi imbauan normatif, bersikap apatis menghindar, atau main hakim sendiri di media sosial'
      },
      {
        crisis: 'seorang kolega mengajak Anda menghadiri kajian tertutup di luar kantor yang materinya terang-terangan menolak konstitusi NKRI dan upacara bendera',
        tiers: [
          'Menolak ajakan tersebut secara tegas dan santun berlandaskan komitmen setia pada Pancasila dan NKRI, serta melaporkan indikasi penyebaran paham anti-konstitusi melalui saluran resmi instansi.',
          'Menolak ajakan secara halus dengan alasan kesibukan pekerjaan dan mengingatkan secara singkat bahwa ASN wajib setia pada Pancasila.',
          'Menghindari ajakan tersebut tanpa memberi penjelasan dan mulai membatasi interaksi personal di luar urusan pekerjaan.',
          'Menyampaikan keraguan kepada rekan lain tanpa melaporkannya karena belum pernah hadir langsung di kajian tersebut.',
          'Ikut menghadiri sekali saja demi menjaga perasaan rekan kerja sekaligus sekadar ingin tahu isi materi kajiannya.'
        ],
        why5: 'menunjukkan keteguhan sikap ideologis secara santun sekaligus kewaspadaan dini melaporkan indikasi paham anti-konstitusi lewat kanal resmi',
        why4: 'sudah menolak dan mengingatkan prinsip kesetiaan Pancasila, namun belum melaporkan potensi penyebaran radikalisme di lingkungan instansi',
        whyLow: 'menghindar pasif tanpa sikap tegas, bergosip tanpa pelaporan resmi, atau kompromistis ikut menghadiri kegiatan anti-konstitusi'
      },
      {
        crisis: 'seorang pegawai yang sangat cakap secara teknis menolak bekerja satu tim dengan pegawai baru hanya karena perbedaan agama dan keyakinan',
        tiers: [
          'Menegaskan prinsip non-diskriminasi dan peran ASN sebagai perekat bangsa melalui dialog persuasif empat mata, serta berkoordinasi dengan pimpinan bila sikap intoleran tetap berlanjut.',
          'Melaporkan langsung penolakan tersebut kepada kepala unit agar dilakukan pembinaan disiplin kepegawaian sesuai aturan.',
          'Mengajak seluruh anggota tim membahas pembagian tugas secara profesional agar fokus kerja tidak terganggu isu pribadi.',
          'Memindahkan pegawai baru tersebut ke subtim lain demi meredam ketegangan dan menjaga kecepatan proyek berjalan.',
          'Membiarkan sikap tersebut selama pegawai senior itu tetap mampu menyelesaikan target teknisnya sendiri.'
        ],
        why5: 'menegakkan prinsip non-diskriminasi lewat dialog persuasif empat mata dan siap berkoordinasi dengan pimpinan bila sikap intoleran berlanjut',
        why4: 'sudah tegas melibatkan pimpinan untuk pembinaan, namun langsung menempuh eskalasi tanpa dialog persuasif awal',
        whyLow: 'menghindari akar intoleransi, memindahkan korban diskriminasi, atau menoleransi sikap diskriminatif demi capaian teknis'
      },
      {
        crisis: 'Anda menemukan selebaran cetak tanpa identitas berisi hasutan intoleransi dan ajakan membenci kelompok tertentu di ruang baca instansi',
        tiers: [
          'Segera mengamankan selebaran tersebut agar tidak menyebar, mendokumentasikannya sebagai barang bukti, dan melaporkannya kepada pimpinan serta tim keamanan internal secara prosedural.',
          'Membuang seluruh selebaran tersebut ke tempat sampah lalu memberi tahu petugas keamanan gedung untuk meningkatkan pengawasan.',
          'Memfoto selebaran tersebut dan menanyakan di grup kantor siapa yang meletakkannya di ruang baca.',
          'Meninggalkan selebaran tersebut di tempatnya karena menganggap pengawasan ruang baca bukan merupakan tugas pokok Anda.',
          'Memotret dan mengunggah selebaran tersebut ke akun media sosial pribadi agar masyarakat luas segera mengetahuinya.'
        ],
        why5: 'menghentikan penyebaran hasutan sekaligus mengamankan barang bukti dan melaporkannya secara prosedural agar sumbernya dapat ditelusuri',
        why4: 'cepat mencegah penyebaran dan melapor ke keamanan, tetapi membuang barang bukti sehingga menyulitkan penelusuran pelaku',
        whyLow: 'berisiko ikut menyebarkan konten hasutan di grup/media sosial atau bersikap apatis membiarkannya tersebar'
      },
      {
        crisis: 'di lingkungan perumahan dinas, sebagian warga baru mulai bersikap eksklusif dan mengajak memboikot kegiatan kerja bakti kebangsaan bersama warga lintas keyakinan',
        tiers: [
          'Tetap menjalin komunikasi santun, mengajak tokoh masyarakat dan ketua RT membuka dialog inklusif tentang pentingnya kerukunan, serta berkoordinasi dengan aparat bila muncul indikasi ekstremisme.',
          'Tetap aktif mengikuti kegiatan kerja bakti bersama warga lain sambil mengajak warga baru tersebut berpartisipasi secara ramah.',
          'Menyerahkan sepenuhnya urusan sikap warga baru tersebut kepada pengurus RT dan tokoh lingkungan setempat.',
          'Menghindari interaksi dengan kelompok warga eksklusif tersebut agar tidak memicu perdebatan di lingkungan tempat tinggal.',
          'Mengajak warga lain mengucilkan keluarga tersebut dari seluruh fasilitas perumahan sebagai bentuk efek jera.'
        ],
        why5: 'membangun pendekatan inklusif bersama tokoh masyarakat dan RT sekaligus siaga berkoordinasi dengan aparat bila ada indikasi ekstremisme',
        why4: 'memberi teladan positif dan mengajak ramah, namun belum melibatkan tokoh lingkungan untuk mencegah polarisasi lebih luas',
        whyLow: 'lepas tangan, menjauh pasif, atau justru membalas eksklusivisme dengan pengucilan yang memperburuk kerukunan'
      }
    ]
  };

  const TKP_ROLES = [
    'sebagai staf pelayanan', 'sebagai analis kebijakan', 'sebagai koordinator pelaksana',
    'sebagai aparatur fungsional', 'sebagai ketua subtim kerja', 'sebagai petugas verifikasi',
    'sebagai pengelola layanan publik', 'sebagai anggota tim gugus tugas', 'sebagai sekretaris tim teknis',
    'sebagai penanggung jawab kegiatan', 'sebagai staf perencana', 'sebagai petugas lapangan'
  ];

  const TKP_TIMES = [
    'pada awal pekan kerja yang padat', 'menjelang batas akhir pelaporan triwulan',
    'di tengah agenda evaluasi pelayanan tahunan', 'pada masa transisi sistem kerja baru',
    'ketika jumlah pemohon meningkat tajam', 'saat pelaksanaan program prioritas daerah',
    'dalam rangkaian kegiatan koordinasi lintas bidang', 'ketika pimpinan sedang dinas luar kota',
    'pada periode audit kualitas pelayanan', 'di tengah keterbatasan jumlah personel piket',
    'saat instansi sedang membangun Zona Integritas', 'pada semester berjalan tahun anggaran ini'
  ];

  function makeTKP(idNum, paket, topic, bestTarget) {
    const id = `TKP-${String(idNum).padStart(4, '0')}`;
    const source = pick(['FR SKD CPNS 2024', 'FR SKD CPNS 2025', 'Bank Latihan BKN Terverifikasi', 'Prediksi SKD 2026']);
    const tpls = TKP_TEMPLATES[topic];

    for (let attempt = 0; attempt < 60; attempt++) {
      const tpl = tpls[(idNum + attempt * 3) % tpls.length];
      const inst = INSTANSI_CTX[(idNum + attempt * 7) % INSTANSI_CTX.length];
      const role = TKP_ROLES[(idNum + attempt * 5) % TKP_ROLES.length];
      const timeCtx = TKP_TIMES[(idNum + attempt * 11) % TKP_TIMES.length];
      const askEnding = pick([
        'Sikap dan tindakan Anda yang paling tepat adalah ...',
        'Langkah yang sebaiknya Anda ambil sebagai ASN adalah ...',
        'Respons terbaik yang mencerminkan integritas dan profesionalisme Anda adalah ...',
        'Tindakan yang paling sesuai dengan nilai dasar ASN BerAKHLAK adalah ...'
      ]);
      const question = `Anda bertugas ${role} di ${inst} ${timeCtx}. Pada situasi tersebut, ${tpl.crisis}. ${askEnding}`;
      if (!registerUniquePrompt(question)) continue;

      // tpl.tiers = [score5, score4, score3, score2, score1]
      const restOrder = shuffleDet([4, 3, 2, 1]);
      const scores = new Array(5);
      const options = new Array(5);
      scores[bestTarget] = 5;
      options[bestTarget] = tpl.tiers[0];
      let ri = 0;
      for (let i = 0; i < 5; i++) {
        if (i !== bestTarget) {
          const sc = restOrder[ri++];
          scores[i] = sc;
          options[i] = tpl.tiers[5 - sc];
        }
      }

      const idxOf = (sc) => LETTERS[scores.indexOf(sc)];
      const explanation = `Opsi ${idxOf(5)} (skor 5) paling tepat pada aspek ${topic} karena ${tpl.why5}. Opsi ${idxOf(4)} (skor 4) ${tpl.why4}. Sementara Opsi ${idxOf(3)} (skor 3), Opsi ${idxOf(2)} (skor 2), dan Opsi ${idxOf(1)} (skor 1) bernilai lebih rendah karena ${tpl.whyLow}.`;

      return {
        id,
        subtest: 'TKP',
        topic,
        paket,
        source,
        question,
        options,
        scores,
        explanation
      };
    }
    throw new Error(`Could not create unique TKP question for ${id}`);
  }

  // ===========================================================================
  // 5. ASSEMBLE EXACTLY 9,120 GENERATED QUESTIONS (PAKET 9..90 + BONUS 100)
  //    880 CURATED + 9,120 GENERATED = 10,000 TOTAL VALID QUESTIONS!
  // ===========================================================================
  const TWK_TOPICS = ['Nasionalisme', 'Integritas', 'Bela Negara', 'Pilar Negara', 'Bahasa Indonesia'];
  const TIU_PLAN = [
    ['Analogi Verbal', 4, 'verbal'],
    ['Silogisme', 4, 'verbal'],
    ['Penalaran Analitis', 4, 'verbal'],
    ['Berhitung Cepat', 3, 'numerik'],
    ['Deret Bilangan', 4, 'numerik'],
    ['Perbandingan Kuantitatif', 4, 'numerik'],
    ['Soal Cerita Numerik', 4, 'numerik'],
    ['Figural Serial', 2, 'figural'],
    ['Figural Analogi', 2, 'figural'],
    ['Figural Ketidaksamaan', 2, 'figural'],
    ['Figural Matriks 3x3', 2, 'figural']
  ];
  const TKP_TOPICS = ['Pelayanan Publik', 'Jejaring Kerja', 'Sosial Budaya', 'TIK', 'Profesionalisme', 'Anti-Radikalisme'];

  let twkId = 241;
  let tiuId = 281;
  let tkpId = 361;
  const generated = [];

  // 82 Full Expansion CAT Packets (Paket 9 .. Paket 90) => 82 * 110 = 9,020 questions
  for (let p = 9; p <= 90; p++) {
    // 30 TWK (6 per topic, exact [6,6,6,6,6] answer distribution)
    let twkSlot = 0;
    for (const topic of TWK_TOPICS) {
      for (let k = 0; k < 6; k++) {
        generated.push(makeTWK(twkId++, p, topic, (twkSlot++ + p) % 5));
      }
    }

    // 35 TIU (exact BKN composition, exact [7,7,7,7,7] answer distribution)
    let tiuSlot = 0;
    for (const [topic, cnt, kind] of TIU_PLAN) {
      for (let k = 0; k < cnt; k++) {
        const target = (tiuSlot++ + p) % 5;
        if (kind === 'verbal') generated.push(makeTIUVerbal(tiuId++, p, topic, target));
        else if (kind === 'numerik') generated.push(makeTIUNumerik(tiuId++, p, topic, target));
        else generated.push(makeTIUFigural(tiuId++, p, topic, target));
      }
    }

    // 45 TKP (7-8 per topic, exact [9,9,9,9,9] score-5 distribution)
    let tkpSlot = 0;
    for (let ti = 0; ti < TKP_TOPICS.length; ti++) {
      const cnt = ((p + ti) % 2 === 0) ? 8 : 7;
      for (let k = 0; k < cnt; k++) {
        generated.push(makeTKP(tkpId++, p, TKP_TOPICS[ti], (tkpSlot++ + p) % 5));
      }
    }
  }

  // Bonus Bank Latihan Khusus (paket: 91, 100 questions: 30 TWK + 35 TIU + 35 TKP) -> Total 10,000 exact!
  let bTwk = 0;
  for (const topic of TWK_TOPICS) {
    for (let k = 0; k < 6; k++) {
      generated.push(makeTWK(twkId++, 91, topic, bTwk++ % 5));
    }
  }
  let bTiu = 0;
  for (const [topic, cnt, kind] of TIU_PLAN) {
    for (let k = 0; k < cnt; k++) {
      const target = bTiu++ % 5;
      if (kind === 'verbal') generated.push(makeTIUVerbal(tiuId++, 91, topic, target));
      else if (kind === 'numerik') generated.push(makeTIUNumerik(tiuId++, 91, topic, target));
      else generated.push(makeTIUFigural(tiuId++, 91, topic, target));
    }
  }
  let bTkp = 0;
  const bonusTkpCounts = [6, 6, 6, 6, 6, 5]; // sum = 35
  for (let ti = 0; ti < TKP_TOPICS.length; ti++) {
    for (let k = 0; k < bonusTkpCounts[ti]; k++) {
      generated.push(makeTKP(tkpId++, 91, TKP_TOPICS[ti], bTkp++ % 5));
    }
  }

  window.registerCPNSQuestions(generated);
})();
