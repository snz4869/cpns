// Bank Soal TIU Figural (32 soal: Serial, Analogi, Ketidaksamaan, Matriks 3x3)
// Model FR SKD CPNS 2024 & SKD CPNS 2021-2023 (KepmenPANRB 321/2024)
window.registerCPNSQuestions([
  // =========================================================================
  // FIGURAL SERIAL (TIU-109 .. TIU-116) — 2 soal per Paket (1..4)
  // =========================================================================
  {
    id: 'TIU-109',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 1,
    topic: 'Figural Serial',
    question: 'Perhatikan deret gambar berikut secara berurutan. Gambar yang paling tepat untuk menggantikan tanda tanya (?) adalah ....',
    figural: {
      type: 'serial',
      promptCells: [
        { items: [{ shape: 'arrow', x: 50, y: 50, size: 27, rot: 0, tails: 0, fill: 'solid' }] },
        { items: [{ shape: 'arrow', x: 50, y: 50, size: 27, rot: 45, tails: 1, fill: 'none' }] },
        { items: [{ shape: 'arrow', x: 50, y: 50, size: 27, rot: 90, tails: 2, fill: 'solid' }] },
        { items: [{ shape: 'arrow', x: 50, y: 50, size: 27, rot: 135, tails: 3, fill: 'none' }] },
        '?'
      ],
      optionCells: [
        { items: [{ shape: 'arrow', x: 50, y: 50, size: 27, rot: 180, tails: 4, fill: 'none' }] },
        { items: [{ shape: 'arrow', x: 50, y: 50, size: 27, rot: 180, tails: 3, fill: 'solid' }] },
        { items: [{ shape: 'arrow', x: 50, y: 50, size: 27, rot: 180, tails: 4, fill: 'solid' }] },
        { items: [{ shape: 'arrow', x: 50, y: 50, size: 27, rot: 225, tails: 4, fill: 'solid' }] },
        { items: [{ shape: 'arrow', x: 50, y: 50, size: 27, rot: 135, tails: 4, fill: 'solid' }] }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 2,
    explanation: 'Terdapat tiga pola berurutan pada setiap langkah: (1) panah berputar 45° searah jarum jam (0° → 45° → 90° → 135° → 180°, menunjuk ke bawah), (2) jumlah garis ekor bertambah 1 setiap langkah (0 → 1 → 2 → 3 → 4), dan (3) warna kepala panah bergantian hitam–putih–hitam–putih–hitam. Maka gambar berikutnya adalah panah menunjuk ke bawah, berkepala hitam, dengan 4 garis ekor (Gambar C).'
  },
  {
    id: 'TIU-110',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 1,
    topic: 'Figural Serial',
    question: 'Amati pergeseran dua elemen di dalam petak 3×3 berikut. Gambar lanjutan yang sesuai dengan pola pergerakannya adalah ....',
    figural: {
      type: 'serial',
      promptCells: [
        { grid3: [1, 0, 0, 0, 0, 0, 0, 2, 0] },
        { grid3: [0, 1, 0, 0, 0, 2, 0, 0, 0] },
        { grid3: [0, 2, 1, 0, 0, 0, 0, 0, 0] },
        { grid3: [0, 0, 0, 2, 0, 1, 0, 0, 0] },
        '?'
      ],
      optionCells: [
        { grid3: [0, 0, 0, 0, 0, 0, 2, 0, 1] },
        { grid3: [0, 0, 0, 0, 0, 0, 0, 1, 2] },
        { grid3: [2, 0, 0, 0, 0, 0, 0, 0, 1] },
        { grid3: [0, 0, 0, 0, 1, 0, 0, 2, 0] },
        { grid3: [0, 0, 0, 0, 0, 0, 0, 2, 1] }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 4,
    explanation: 'Kedua elemen bergerak sepanjang tepi luar petak 3×3 dengan arah berbeda: (1) lingkaran hitam bergerak 1 langkah searah jarum jam (kiri atas → tengah atas → kanan atas → kanan tengah → kanan bawah), dan (2) lingkaran putih bergerak 2 langkah berlawanan arah jarum jam (tengah bawah → kanan tengah → tengah atas → kiri tengah → tengah bawah). Jadi posisi berikutnya adalah lingkaran hitam di kanan bawah dan lingkaran putih di tengah bawah (Gambar E).'
  },
  {
    id: 'TIU-111',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 2,
    topic: 'Figural Serial',
    question: 'Tentukan gambar yang paling tepat untuk melengkapi rangkaian perubahan bentuk, arsiran, dan posisi titik berikut.',
    figural: {
      type: 'serial',
      promptCells: [
        {
          items: [
            { shape: 'triangle', x: 50, y: 50, size: 23, fill: 'none' },
            { shape: 'dot', x: 18, y: 18, size: 5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'square', x: 50, y: 50, size: 21, fill: 'hatch' },
            { shape: 'dot', x: 82, y: 18, size: 5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'pentagon', x: 50, y: 50, size: 23, fill: 'none' },
            { shape: 'dot', x: 82, y: 82, size: 5, fill: 'solid' }
          ]
        },
        '?'
      ],
      optionCells: [
        {
          items: [
            { shape: 'hexagon', x: 50, y: 50, size: 23, fill: 'hatch' },
            { shape: 'dot', x: 18, y: 82, size: 5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'hexagon', x: 50, y: 50, size: 23, fill: 'none' },
            { shape: 'dot', x: 18, y: 82, size: 5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'hexagon', x: 50, y: 50, size: 23, fill: 'hatch' },
            { shape: 'dot', x: 18, y: 18, size: 5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'hexagon', x: 50, y: 50, size: 23, fill: 'solid' },
            { shape: 'dot', x: 18, y: 82, size: 5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'pentagon', x: 50, y: 50, size: 23, fill: 'hatch' },
            { shape: 'dot', x: 18, y: 82, size: 5, fill: 'solid' }
          ]
        }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 0,
    explanation: 'Pola terdiri atas tiga perubahan simultan: (1) jumlah sisi bangun di tengah bertambah 1 tiap langkah: segitiga (3) → persegi (4) → segilima (5) → segienam (6), (2) isi bangun bergantian kosong–arsir–kosong–arsir, dan (3) titik hitam berpindah 90° searah jarum jam antar sudut (kiri atas → kanan atas → kanan bawah → kiri bawah). Maka kelanjutannya adalah segienam berarsir dengan titik hitam di sudut kiri bawah (Gambar A).'
  },
  {
    id: 'TIU-112',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 2,
    topic: 'Figural Serial',
    question: 'Perhatikan rotasi kuadran dan perubahan bentuk bingkai pada seri gambar berikut. Gambar yang tepat untuk menggantikan tanda tanya (?) adalah ....',
    figural: {
      type: 'serial',
      promptCells: [
        { quads: { frame: 'circle', vals: ['solid', 'none', 'none', 'hatch'] } },
        { quads: { frame: 'square', vals: ['none', 'solid', 'hatch', 'none'] } },
        { quads: { frame: 'circle', vals: ['none', 'hatch', 'solid', 'none'] } },
        '?'
      ],
      optionCells: [
        { quads: { frame: 'circle', vals: ['hatch', 'none', 'none', 'solid'] } },
        { quads: { frame: 'square', vals: ['solid', 'none', 'none', 'hatch'] } },
        { quads: { frame: 'square', vals: ['none', 'none', 'hatch', 'solid'] } },
        { quads: { frame: 'square', vals: ['hatch', 'none', 'none', 'solid'] } },
        { quads: { frame: 'circle', vals: ['solid', 'none', 'none', 'hatch'] } }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 3,
    explanation: 'Ada tiga aturan yang berjalan bersamaan: (1) bingkai bergantian lingkaran → persegi → lingkaran → persegi, (2) kuadran hitam penuh berputar 90° searah jarum jam (kiri atas → kanan atas → kanan bawah → kiri bawah), dan (3) kuadran berarsir berputar 90° berlawanan arah jarum jam (kiri bawah → kanan bawah → kanan atas → kiri atas). Jadi gambar keempat berupa persegi dengan kuadran arsir di kiri atas dan kuadran hitam di kiri bawah (Gambar D).'
  },
  {
    id: 'TIU-113',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 3,
    topic: 'Figural Serial',
    question: 'Amati rotasi dan siklus warna pada bangun huruf F berikut secara berurutan. Gambar yang tepat untuk posisi terakhir adalah ....',
    figural: {
      type: 'serial',
      promptCells: [
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 25, rot: 0, fill: 'solid' }] },
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 25, rot: 315, fill: 'hatch' }] },
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 25, rot: 270, fill: 'none' }] },
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 25, rot: 225, fill: 'solid' }] },
        '?'
      ],
      optionCells: [
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 25, rot: 180, fill: 'none' }] },
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 25, rot: 180, fill: 'hatch' }] },
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 25, rot: 180, flipX: true, fill: 'hatch' }] },
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 25, rot: 135, fill: 'hatch' }] },
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 25, rot: 180, fill: 'solid' }] }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 1,
    explanation: 'Bangun huruf F mengalami rotasi murni 45° berlawanan arah jarum jam pada setiap langkah (0° → 315° → 270° → 225° → 180°, terbalik dengan tulang punggung di kanan dan lengan menghadap ke kiri bawah) tanpa pencerminan. Sementara isinya mengikuti siklus 3 pola: hitam → arsir → kosong → hitam → arsir. Gambar C keliru karena merupakan hasil pencerminan; jawaban yang benar adalah Gambar B.'
  },
  {
    id: 'TIU-114',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 3,
    topic: 'Figural Serial',
    question: 'Perhatikan penambahan ruas garis jari-jari, warna titik pusat, dan perubahan bingkai luar berikut. Gambar selanjutnya yang tepat adalah ....',
    figural: {
      type: 'serial',
      promptCells: [
        {
          lines: [[50, 50, 50, 22]],
          items: [
            { shape: 'circle', x: 50, y: 50, size: 34, fill: 'none' },
            { shape: 'dot', x: 50, y: 50, size: 6.5, fill: 'solid' }
          ]
        },
        {
          lines: [[50, 50, 50, 22], [50, 50, 70, 30]],
          items: [
            { shape: 'square', x: 50, y: 50, size: 34, fill: 'none' },
            { shape: 'dot', x: 50, y: 50, size: 6.5, fill: 'none' }
          ]
        },
        {
          lines: [[50, 50, 50, 22], [50, 50, 70, 30], [50, 50, 78, 50]],
          items: [
            { shape: 'circle', x: 50, y: 50, size: 34, fill: 'none' },
            { shape: 'dot', x: 50, y: 50, size: 6.5, fill: 'solid' }
          ]
        },
        {
          lines: [[50, 50, 50, 22], [50, 50, 70, 30], [50, 50, 78, 50], [50, 50, 70, 70]],
          items: [
            { shape: 'square', x: 50, y: 50, size: 34, fill: 'none' },
            { shape: 'dot', x: 50, y: 50, size: 6.5, fill: 'none' }
          ]
        },
        '?'
      ],
      optionCells: [
        {
          lines: [[50, 50, 50, 22], [50, 50, 70, 30], [50, 50, 78, 50], [50, 50, 70, 70], [50, 50, 50, 78]],
          items: [
            { shape: 'circle', x: 50, y: 50, size: 34, fill: 'none' },
            { shape: 'dot', x: 50, y: 50, size: 6.5, fill: 'none' }
          ]
        },
        {
          lines: [[50, 50, 50, 22], [50, 50, 70, 30], [50, 50, 78, 50], [50, 50, 70, 70], [50, 50, 50, 78]],
          items: [
            { shape: 'square', x: 50, y: 50, size: 34, fill: 'none' },
            { shape: 'dot', x: 50, y: 50, size: 6.5, fill: 'solid' }
          ]
        },
        {
          lines: [[50, 50, 50, 22], [50, 50, 70, 30], [50, 50, 78, 50], [50, 50, 70, 70]],
          items: [
            { shape: 'circle', x: 50, y: 50, size: 34, fill: 'none' },
            { shape: 'dot', x: 50, y: 50, size: 6.5, fill: 'solid' }
          ]
        },
        {
          lines: [[50, 50, 50, 22], [50, 50, 70, 30], [50, 50, 78, 50], [50, 50, 70, 70], [50, 50, 30, 30]],
          items: [
            { shape: 'circle', x: 50, y: 50, size: 34, fill: 'none' },
            { shape: 'dot', x: 50, y: 50, size: 6.5, fill: 'solid' }
          ]
        },
        {
          lines: [[50, 50, 50, 22], [50, 50, 70, 30], [50, 50, 78, 50], [50, 50, 70, 70], [50, 50, 50, 78]],
          items: [
            { shape: 'circle', x: 50, y: 50, size: 34, fill: 'none' },
            { shape: 'dot', x: 50, y: 50, size: 6.5, fill: 'solid' }
          ]
        }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 4,
    explanation: 'Setiap langkah mengalami tiga pola teratur: (1) bertambah 1 ruas garis jari-jari searah jarum jam setiap 45° mulai dari arah pukul 12.00 (12.00 → +01.30 → +03.00 → +04.30 → +06.00 sehingga menjadi 5 jari-jari), (2) bingkai luar bergantian lingkaran–persegi–lingkaran–persegi–lingkaran, dan (3) titik pusat bergantian hitam–putih–hitam–putih–hitam. Maka jawaban yang tepat adalah Gambar E.'
  },
  {
    id: 'TIU-115',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 4,
    topic: 'Figural Serial',
    question: 'Cermati pola perpindahan segitiga dan kotak hitam pada petak 3×3 berikut. Posisi kelanjutan yang tepat adalah ....',
    figural: {
      type: 'serial',
      promptCells: [
        { grid3: [5, 3, 0, 0, 0, 0, 0, 0, 0] },
        { grid3: [0, 0, 3, 5, 0, 0, 0, 0, 0] },
        { grid3: [0, 0, 0, 0, 0, 3, 5, 0, 0] },
        { grid3: [5, 0, 0, 0, 3, 0, 0, 0, 0] },
        '?'
      ],
      optionCells: [
        { grid3: [0, 0, 0, 5, 0, 0, 0, 3, 0] },
        { grid3: [0, 3, 0, 0, 0, 0, 5, 0, 0] },
        { grid3: [0, 3, 0, 5, 0, 0, 0, 0, 0] },
        { grid3: [0, 0, 3, 5, 0, 0, 0, 0, 0] },
        { grid3: [5, 3, 0, 0, 0, 0, 0, 0, 0] }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 2,
    explanation: 'Kedua elemen memiliki lintasan sendiri: (1) segitiga hitam selalu berada di kolom kiri dan bergerak turun 1 kotak secara siklik (baris 1 → baris 2 → baris 3 → kembali ke baris 1 → baris 2/kiri tengah), sedangkan (2) kotak hitam berputar 1 langkah searah jarum jam pada blok 2×2 kanan atas (tengah atas → kanan atas → kanan tengah → pusat → kembali ke tengah atas). Jadi posisi berikutnya adalah segitiga di kiri tengah dan kotak hitam di tengah atas (Gambar C).'
  },
  {
    id: 'TIU-116',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 4,
    topic: 'Figural Serial',
    question: 'Perhatikan arah rotasi setengah lingkaran di tengah dan pergerakan titik hitam di sekelilingnya. Gambar lanjutan yang sesuai adalah ....',
    figural: {
      type: 'serial',
      promptCells: [
        {
          items: [
            { shape: 'semicircle', x: 50, y: 50, size: 24, rot: 0, fill: 'hatch' },
            { shape: 'dot', x: 50, y: 16, size: 5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'semicircle', x: 50, y: 50, size: 24, rot: 90, fill: 'solid' },
            { shape: 'dot', x: 26, y: 26, size: 5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'semicircle', x: 50, y: 50, size: 24, rot: 180, fill: 'hatch' },
            { shape: 'dot', x: 16, y: 50, size: 5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'semicircle', x: 50, y: 50, size: 24, rot: 270, fill: 'solid' },
            { shape: 'dot', x: 26, y: 74, size: 5, fill: 'solid' }
          ]
        },
        '?'
      ],
      optionCells: [
        {
          items: [
            { shape: 'semicircle', x: 50, y: 50, size: 24, rot: 0, fill: 'hatch' },
            { shape: 'dot', x: 50, y: 84, size: 5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'semicircle', x: 50, y: 50, size: 24, rot: 0, fill: 'solid' },
            { shape: 'dot', x: 50, y: 84, size: 5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'semicircle', x: 50, y: 50, size: 24, rot: 180, fill: 'hatch' },
            { shape: 'dot', x: 50, y: 84, size: 5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'semicircle', x: 50, y: 50, size: 24, rot: 0, fill: 'hatch' },
            { shape: 'dot', x: 74, y: 74, size: 5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'semicircle', x: 50, y: 50, size: 24, rot: 0, fill: 'hatch' },
            { shape: 'dot', x: 50, y: 16, size: 5, fill: 'solid' }
          ]
        }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 0,
    explanation: 'Tiga pola bekerja bersamaan: (1) setengah lingkaran berputar 90° searah jarum jam (kubah atas → kanan → bawah → kiri → kembali ke atas), (2) isinya bergantian arsir–hitam–arsir–hitam–arsir, dan (3) titik hitam mengorbit 45° berlawanan arah jarum jam (atas/12.00 → kiri atas/10.30 → kiri/09.00 → kiri bawah/07.30 → bawah/06.00). Hasil akhirnya adalah setengah lingkaran berarsir menghadap atas dengan titik hitam di bagian bawah (Gambar A).'
  },

  // =========================================================================
  // FIGURAL ANALOGI (TIU-117 .. TIU-124) — 2 soal per Paket (1..4)
  // =========================================================================
  {
    id: 'TIU-117',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 1,
    topic: 'Figural Analogi',
    question: 'Perhatikan hubungan perubahan antara gambar pertama dan kedua. Dengan pola yang sama, gambar yang tepat untuk menggantikan tanda tanya (?) adalah ....',
    figural: {
      type: 'analogi',
      promptCells: [
        {
          items: [
            { shape: 'square', x: 50, y: 50, size: 30, fill: 'none' },
            { shape: 'triangle', x: 50, y: 52, size: 14, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'triangle', x: 50, y: 50, size: 32, fill: 'none' },
            { shape: 'square', x: 50, y: 56, size: 9.5, fill: 'none' }
          ]
        },
        {
          items: [
            { shape: 'pentagon', x: 50, y: 50, size: 31, fill: 'none' },
            { shape: 'diamond', x: 50, y: 50, size: 13, fill: 'solid' }
          ]
        },
        '?'
      ],
      optionCells: [
        {
          items: [
            { shape: 'diamond', x: 50, y: 50, size: 31, fill: 'none' },
            { shape: 'pentagon', x: 50, y: 50, size: 11, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'diamond', x: 50, y: 50, size: 31, fill: 'none' },
            { shape: 'pentagon', x: 50, y: 50, size: 11, fill: 'none' }
          ]
        },
        {
          items: [
            { shape: 'pentagon', x: 50, y: 50, size: 31, fill: 'none' },
            { shape: 'diamond', x: 50, y: 50, size: 13, fill: 'none' }
          ]
        },
        {
          items: [
            { shape: 'diamond', x: 50, y: 50, size: 31, fill: 'none' },
            { shape: 'pentagon', x: 50, y: 50, size: 11, fill: 'hatch' }
          ]
        },
        {
          items: [
            { shape: 'hexagon', x: 50, y: 50, size: 31, fill: 'none' },
            { shape: 'diamond', x: 50, y: 50, size: 13, fill: 'none' }
          ]
        }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 1,
    explanation: 'Pada pasangan pertama, bangun luar (persegi) dan bangun dalam (segitiga) bertukar posisi, sekaligus isi bangun dalam berubah dari hitam penuh menjadi kosong/putih. Menerapkan aturan yang sama pada pasangan kedua (segilima di luar dan belah ketupat hitam di dalam), hasilnya adalah belah ketupat kosong di luar dan segilima kosong di dalam (Gambar B).'
  },
  {
    id: 'TIU-118',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 1,
    topic: 'Figural Analogi',
    question: 'Analisislah transformasi kuadran pada pasangan pertama untuk menemukan gambar yang tepat bagi pasangan kedua berikut.',
    figural: {
      type: 'analogi',
      promptCells: [
        { quads: { frame: 'square', vals: ['solid', 'none', 'none', 'dot'] } },
        { quads: { frame: 'square', vals: ['dot', 'none', 'solid', 'solid'] } },
        { quads: { frame: 'circle', vals: ['none', 'solid', 'dot', 'none'] } },
        '?'
      ],
      optionCells: [
        { quads: { frame: 'circle', vals: ['solid', 'dot', 'none', 'solid'] } },
        { quads: { frame: 'circle', vals: ['none', 'none', 'solid', 'dot'] } },
        { quads: { frame: 'circle', vals: ['solid', 'none', 'dot', 'solid'] } },
        { quads: { frame: 'circle', vals: ['solid', 'solid', 'none', 'dot'] } },
        { quads: { frame: 'circle', vals: ['none', 'solid', 'solid', 'dot'] } }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 3,
    explanation: 'Transformasi dari gambar 1 ke gambar 2 terdiri atas dua tahap: (1) seluruh kuadran diputar 90° searah jarum jam (titik di kiri bawah berpindah ke kiri atas; hitam di kiri atas berpindah ke kanan atas), lalu (2) warna hitam dan putih saling dibalik (kuadran hitam menjadi putih dan 2 kuadran putih menjadi hitam, sedangkan kuadran bertitik tetap). Pada gambar 3 (lingkaran), rotasi 90° searah jarum jam memindahkan titik dari kanan bawah ke kiri bawah dan hitam dari kanan atas ke kanan bawah; inversi warna kemudian menjadikan kanan bawah putih serta kiri atas dan kanan atas hitam (Gambar D).'
  },
  {
    id: 'TIU-119',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 2,
    topic: 'Figural Analogi',
    question: 'Tentukan gambar pengganti tanda tanya (?) yang memiliki hubungan pencerminan dan perubahan warna serupa dengan pasangan pertama.',
    figural: {
      type: 'analogi',
      promptCells: [
        { items: [{ shape: 'flag', x: 50, y: 50, size: 27, rot: 0, fill: 'solid' }] },
        { items: [{ shape: 'flag', x: 50, y: 50, size: 27, rot: 0, flipX: true, fill: 'none' }] },
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 26, rot: 0, fill: 'none' }] },
        '?'
      ],
      optionCells: [
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 26, rot: 180, fill: 'solid' }] },
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 26, rot: 0, flipX: true, fill: 'none' }] },
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 26, rot: 0, flipX: true, fill: 'solid' }] },
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 26, rot: 0, fill: 'solid' }] },
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 26, rot: 180, flipX: true, fill: 'solid' }] }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 2,
    explanation: 'Pada pasangan pertama, bendera dicerminkan secara horizontal (kiri ↔ kanan sehingga bendera menghadap ke kiri dengan tiang tetap tegak dan bola di bawah) disertai inversi warna (hitam menjadi putih). Jika aturan yang sama diterapkan pada huruf F putih menghadap kanan, hasilnya adalah huruf F tegak menghadap ke kiri berwarna hitam penuh (Gambar C). Gambar A keliru karena merupakan hasil rotasi 180°, bukan pencerminan horizontal.'
  },
  {
    id: 'TIU-120',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 2,
    topic: 'Figural Analogi',
    question: 'Amati perubahan bangun poligon, arsiran, dan jumlah titik pada pasangan pertama, lalu terapkan pola yang sama untuk melengkapi pasangan kedua.',
    figural: {
      type: 'analogi',
      promptCells: [
        {
          items: [
            { shape: 'dot', x: 41, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 59, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'triangle', x: 50, y: 58, size: 21, fill: 'none' }
          ]
        },
        {
          items: [
            { shape: 'dot', x: 32, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 50, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 68, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'square', x: 50, y: 58, size: 19, fill: 'hatch' }
          ]
        },
        {
          items: [
            { shape: 'dot', x: 32, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 50, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 68, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'pentagon', x: 50, y: 58, size: 21, fill: 'none' }
          ]
        },
        '?'
      ],
      optionCells: [
        {
          items: [
            { shape: 'dot', x: 24, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 41, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 59, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 76, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'hexagon', x: 50, y: 58, size: 21, fill: 'none' }
          ]
        },
        {
          items: [
            { shape: 'dot', x: 32, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 50, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 68, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'hexagon', x: 50, y: 58, size: 21, fill: 'hatch' }
          ]
        },
        {
          items: [
            { shape: 'dot', x: 24, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 41, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 59, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 76, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'pentagon', x: 50, y: 58, size: 21, fill: 'hatch' }
          ]
        },
        {
          items: [
            { shape: 'dot', x: 24, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 41, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 59, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 76, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'hexagon', x: 50, y: 58, size: 21, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'dot', x: 24, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 41, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 59, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 76, y: 18, size: 4.5, fill: 'solid' },
            { shape: 'hexagon', x: 50, y: 58, size: 21, fill: 'hatch' }
          ]
        }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 4,
    explanation: 'Pasangan pertama menunjukkan tiga perubahan: (1) jumlah sisi poligon bertambah 1 (segitiga 3 sisi → persegi 4 sisi), (2) isi poligon berubah dari kosong menjadi arsir, dan (3) jumlah titik hitam di atas bertambah 1 (2 titik → 3 titik). Menerapkan pola yang sama pada segilima kosong dengan 3 titik menghasilkan segienam berarsir dengan 4 titik hitam (Gambar E).'
  },
  {
    id: 'TIU-121',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 3,
    topic: 'Figural Analogi',
    question: 'Perhatikan perubahan posisi dan warna lingkaran pada petak 3×3 berikut. Gambar yang tepat untuk menggantikan tanda tanya (?) adalah ....',
    figural: {
      type: 'analogi',
      promptCells: [
        { grid3: [1, 1, 1, 1, 0, 0, 0, 2, 0] },
        { grid3: [0, 2, 2, 1, 0, 2, 0, 0, 2] },
        { grid3: [2, 0, 1, 2, 0, 0, 2, 2, 0] },
        '?'
      ],
      optionCells: [
        { grid3: [1, 1, 1, 1, 0, 0, 0, 0, 2] },
        { grid3: [2, 2, 2, 2, 0, 0, 0, 0, 1] },
        { grid3: [0, 0, 2, 0, 0, 1, 1, 1, 1] },
        { grid3: [1, 1, 1, 0, 0, 1, 2, 0, 0] },
        { grid3: [0, 1, 1, 0, 0, 1, 2, 0, 1] }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 0,
    explanation: 'Dari gambar 1 ke gambar 2, seluruh petak 3×3 diputar 90° searah jarum jam (deretan 3 kotak di baris atas berpindah ke kolom kanan, kotak kiri tengah berpindah ke tengah atas, dan titik tengah bawah berpindah ke kiri tengah), disertai inversi warna (lingkaran hitam ↔ lingkaran putih). Pada gambar 3, memutar seluruh petak 90° searah jarum jam memindahkan deretan 3 lingkaran di kolom kiri menjadi baris atas, lingkaran tengah bawah menjadi kiri tengah, dan lingkaran kanan atas menjadi kanan bawah; setelah inversi warna diperoleh Gambar A.'
  },
  {
    id: 'TIU-122',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 3,
    topic: 'Figural Analogi',
    question: 'Analisislah perubahan jumlah, orientasi, dan arsiran bangun pada pasangan pertama untuk menentukan gambar pasangan kedua.',
    figural: {
      type: 'analogi',
      promptCells: [
        { items: [{ shape: 'semicircle', x: 50, y: 50, size: 28, rot: 0, fill: 'solid' }] },
        {
          items: [
            { shape: 'semicircle', x: 30, y: 50, size: 16, rot: 180, fill: 'hatch' },
            { shape: 'semicircle', x: 70, y: 50, size: 16, rot: 180, fill: 'hatch' }
          ]
        },
        { items: [{ shape: 'triangle', x: 50, y: 50, size: 26, rot: 0, fill: 'solid' }] },
        '?'
      ],
      optionCells: [
        {
          items: [
            { shape: 'triangle', x: 30, y: 50, size: 15, rot: 0, fill: 'hatch' },
            { shape: 'triangle', x: 70, y: 50, size: 15, rot: 0, fill: 'hatch' }
          ]
        },
        {
          items: [
            { shape: 'triangle', x: 30, y: 50, size: 15, rot: 180, fill: 'solid' },
            { shape: 'triangle', x: 70, y: 50, size: 15, rot: 180, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'triangle', x: 50, y: 30, size: 15, rot: 180, fill: 'hatch' },
            { shape: 'triangle', x: 50, y: 70, size: 15, rot: 180, fill: 'hatch' }
          ]
        },
        {
          items: [
            { shape: 'triangle', x: 30, y: 50, size: 15, rot: 180, fill: 'hatch' },
            { shape: 'triangle', x: 70, y: 50, size: 15, rot: 180, fill: 'hatch' }
          ]
        },
        {
          items: [
            { shape: 'triangle', x: 30, y: 50, size: 15, rot: 180, fill: 'none' },
            { shape: 'triangle', x: 70, y: 50, size: 15, rot: 180, fill: 'none' }
          ]
        }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 3,
    explanation: 'Satu bangun besar berwarna hitam dipecah menjadi dua bangun identik berukuran lebih kecil yang berjajar secara horizontal, diputar 180° (terbalik atas–bawah), dan isinya berubah dari hitam penuh menjadi arsir. Menerapkan aturan ini pada satu segitiga hitam menghadap atas menghasilkan dua segitiga berarsir menghadap bawah yang berjajar horizontal (Gambar D).'
  },
  {
    id: 'TIU-123',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 4,
    topic: 'Figural Analogi',
    question: 'Perhatikan perubahan arah panah, jumlah ekor, warna kepala, serta posisi titik sudut berikut. Gambar yang tepat untuk melengkapi analogi adalah ....',
    figural: {
      type: 'analogi',
      promptCells: [
        {
          items: [
            { shape: 'arrow', x: 50, y: 50, size: 26, rot: 0, tails: 1, fill: 'solid' },
            { shape: 'dot', x: 22, y: 22, size: 5.5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'arrow', x: 50, y: 50, size: 26, rot: 90, tails: 2, fill: 'none' },
            { shape: 'dot', x: 78, y: 78, size: 5.5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'arrow', x: 50, y: 50, size: 26, rot: 180, tails: 2, fill: 'none' },
            { shape: 'dot', x: 78, y: 22, size: 5.5, fill: 'solid' }
          ]
        },
        '?'
      ],
      optionCells: [
        {
          items: [
            { shape: 'arrow', x: 50, y: 50, size: 26, rot: 270, tails: 3, fill: 'none' },
            { shape: 'dot', x: 22, y: 78, size: 5.5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'arrow', x: 50, y: 50, size: 26, rot: 270, tails: 3, fill: 'solid' },
            { shape: 'dot', x: 22, y: 78, size: 5.5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'arrow', x: 50, y: 50, size: 26, rot: 90, tails: 3, fill: 'solid' },
            { shape: 'dot', x: 22, y: 78, size: 5.5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'arrow', x: 50, y: 50, size: 26, rot: 270, tails: 2, fill: 'solid' },
            { shape: 'dot', x: 22, y: 78, size: 5.5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'arrow', x: 50, y: 50, size: 26, rot: 270, tails: 3, fill: 'solid' },
            { shape: 'dot', x: 78, y: 78, size: 5.5, fill: 'solid' }
          ]
        }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 1,
    explanation: 'Terdapat empat perubahan dari gambar 1 ke gambar 2: (1) panah berputar 90° searah jarum jam (atas → kanan), (2) jumlah ekor bertambah 1 (1 → 2), (3) warna kepala panah dibalik (hitam → putih), dan (4) titik sudut berpindah secara diagonal 180° (kiri atas → kanan bawah). Pada pasangan kedua, panah menunjuk bawah dengan 2 ekor dan kepala putih berputar 90° searah jarum jam menjadi menunjuk ke kiri dengan 3 ekor dan kepala hitam, sementara titik di kanan atas berpindah diagonal ke kiri bawah (Gambar B).'
  },
  {
    id: 'TIU-124',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 4,
    topic: 'Figural Analogi',
    question: 'Amati rotasi keseluruhan objek dan perubahan isi bangun pada pasangan pertama. Gambar yang sesuai untuk melengkapi pasangan kedua adalah ....',
    figural: {
      type: 'analogi',
      promptCells: [
        {
          items: [
            { shape: 'cross', x: 50, y: 50, size: 25, rot: 0, fill: 'none' },
            { shape: 'dot', x: 20, y: 20, size: 5, fill: 'solid' },
            { shape: 'dot', x: 80, y: 20, size: 5, fill: 'solid' },
            { shape: 'dot', x: 80, y: 80, size: 5, fill: 'solid' },
            { shape: 'dot', x: 20, y: 80, size: 5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'cross', x: 50, y: 50, size: 25, rot: 45, fill: 'solid' },
            { shape: 'dot', x: 50, y: 16, size: 5, fill: 'solid' },
            { shape: 'dot', x: 84, y: 50, size: 5, fill: 'solid' },
            { shape: 'dot', x: 50, y: 84, size: 5, fill: 'solid' },
            { shape: 'dot', x: 16, y: 50, size: 5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'square', x: 50, y: 50, size: 22, rot: 0, fill: 'none' },
            { shape: 'dot', x: 50, y: 16, size: 5, fill: 'solid' },
            { shape: 'dot', x: 84, y: 50, size: 5, fill: 'solid' },
            { shape: 'dot', x: 50, y: 84, size: 5, fill: 'solid' },
            { shape: 'dot', x: 16, y: 50, size: 5, fill: 'solid' }
          ]
        },
        '?'
      ],
      optionCells: [
        {
          items: [
            { shape: 'square', x: 50, y: 50, size: 22, rot: 45, fill: 'none' },
            { shape: 'dot', x: 20, y: 20, size: 5, fill: 'solid' },
            { shape: 'dot', x: 80, y: 20, size: 5, fill: 'solid' },
            { shape: 'dot', x: 80, y: 80, size: 5, fill: 'solid' },
            { shape: 'dot', x: 20, y: 80, size: 5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'square', x: 50, y: 50, size: 22, rot: 45, fill: 'solid' },
            { shape: 'dot', x: 50, y: 16, size: 5, fill: 'solid' },
            { shape: 'dot', x: 84, y: 50, size: 5, fill: 'solid' },
            { shape: 'dot', x: 50, y: 84, size: 5, fill: 'solid' },
            { shape: 'dot', x: 16, y: 50, size: 5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'square', x: 50, y: 50, size: 22, rot: 45, fill: 'solid' },
            { shape: 'dot', x: 20, y: 20, size: 5, fill: 'solid' },
            { shape: 'dot', x: 80, y: 20, size: 5, fill: 'solid' },
            { shape: 'dot', x: 80, y: 80, size: 5, fill: 'solid' },
            { shape: 'dot', x: 20, y: 80, size: 5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'square', x: 50, y: 50, size: 22, rot: 0, fill: 'solid' },
            { shape: 'dot', x: 20, y: 20, size: 5, fill: 'solid' },
            { shape: 'dot', x: 80, y: 20, size: 5, fill: 'solid' },
            { shape: 'dot', x: 80, y: 80, size: 5, fill: 'solid' },
            { shape: 'dot', x: 20, y: 80, size: 5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'square', x: 50, y: 50, size: 22, rot: 45, fill: 'hatch' },
            { shape: 'dot', x: 20, y: 20, size: 5, fill: 'solid' },
            { shape: 'dot', x: 80, y: 20, size: 5, fill: 'solid' },
            { shape: 'dot', x: 80, y: 80, size: 5, fill: 'solid' },
            { shape: 'dot', x: 20, y: 80, size: 5, fill: 'solid' }
          ]
        }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 2,
    explanation: 'Pada pasangan pertama, seluruh kesatuan gambar (bangun tengah beserta keempat titiknya) diputar 45° sehingga tanda plus (+) menjadi silang (×) dan keempat titik sudut berpindah ke arah atas–kanan–bawah–kiri, sekaligus bangun tengah terisi warna hitam penuh. Menerapkan rotasi 45° dan pengisian warna hitam pada persegi tegak dengan 4 titik di sisi atas–kanan–bawah–kiri menghasilkan persegi miring (45°) berwarna hitam dengan 4 titik di keempat sudut (Gambar C).'
  },

  // =========================================================================
  // FIGURAL KETIDAKSAMAAN (TIU-125 .. TIU-132) — 2 soal per Paket (1..4)
  // =========================================================================
  {
    id: 'TIU-125',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 1,
    topic: 'Figural Ketidaksamaan',
    question: 'Empat dari lima gambar berikut merupakan hasil rotasi dari bangun yang sama. Tentukan satu gambar yang berbeda (tidak dapat diperoleh hanya dengan rotasi).',
    figural: {
      type: 'odd',
      promptCells: [],
      optionCells: [
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 26, rot: 0, fill: 'solid' }] },
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 26, rot: 90, fill: 'solid' }] },
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 26, rot: 180, fill: 'solid' }] },
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 26, rot: 180, flipX: true, fill: 'solid' }] },
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 26, rot: 270, fill: 'solid' }] }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 3,
    explanation: 'Gambar A (0°), B (90°), C (180°), dan E (270°) seluruhnya merupakan hasil rotasi murni dari huruf F normal: jika kita menyusuri tulang punggung dari ujung kaki menuju kepala atas, kedua lengan huruf F selalu mengarah ke sisi kanan. Sebaliknya, pada Gambar D huruf F telah dicerminkan sehingga saat tulang punggungnya ditegakkan, lengannya menghadap ke sisi yang berlawanan.'
  },
  {
    id: 'TIU-126',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 1,
    topic: 'Figural Ketidaksamaan',
    question: 'Perhatikan hubungan antara bangun luar dan bangun dalam pada kelima gambar berikut. Manakah satu gambar yang tidak mengikuti pola kelompoknya?',
    figural: {
      type: 'odd',
      promptCells: [],
      optionCells: [
        {
          items: [
            { shape: 'pentagon', x: 50, y: 50, size: 30, fill: 'none' },
            { shape: 'square', x: 50, y: 50, size: 12, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'diamond', x: 50, y: 50, size: 29, fill: 'none' },
            { shape: 'diamond', x: 50, y: 50, size: 13, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'triangle', x: 50, y: 50, size: 30, fill: 'none' },
            { shape: 'triangle', x: 50, y: 50, size: 13, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'square', x: 50, y: 50, size: 28, fill: 'none' },
            { shape: 'square', x: 50, y: 50, size: 13, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'hexagon', x: 50, y: 50, size: 30, fill: 'none' },
            { shape: 'hexagon', x: 50, y: 50, size: 13, fill: 'solid' }
          ]
        }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 0,
    explanation: 'Pada Gambar B (belah ketupat), C (segitiga), D (persegi), dan E (segienam), bangun luar dan bangun dalam selalu sebangun (memiliki bentuk yang sama). Hanya pada Gambar A bangun luarnya berupa segilima sedangkan bangun dalamnya berupa persegi, sehingga Gambar A berbeda.'
  },
  {
    id: 'TIU-127',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 2,
    topic: 'Figural Ketidaksamaan',
    question: 'Amati posisi relatif kuadran hitam dan kuadran berarsir pada kelima gambar berikut. Gambar manakah yang berbeda dari empat gambar lainnya?',
    figural: {
      type: 'odd',
      promptCells: [],
      optionCells: [
        { quads: { frame: 'square', vals: ['solid', 'none', 'hatch', 'none'] } },
        { quads: { frame: 'square', vals: ['none', 'solid', 'none', 'hatch'] } },
        { quads: { frame: 'square', vals: ['hatch', 'none', 'solid', 'none'] } },
        { quads: { frame: 'square', vals: ['none', 'hatch', 'none', 'solid'] } },
        { quads: { frame: 'square', vals: ['solid', 'hatch', 'none', 'none'] } }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 4,
    explanation: 'Pada Gambar A, B, C, dan D, kuadran berwarna hitam penuh dan kuadran berarsir selalu terletak saling berseberangan secara diagonal (tidak berbagi sisi). Hanya pada Gambar E kedua kuadran tersebut terletak saling bersebelahan (berbagi sisi di bagian atas), sehingga Gambar E tidak termasuk kelompok.'
  },
  {
    id: 'TIU-128',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 2,
    topic: 'Figural Ketidaksamaan',
    question: 'Perhatikan keterkaitan antara bangun poligon di tengah dan jumlah titik hitam di sekelilingnya. Manakah satu gambar yang tidak sesuai dengan aturan kelompoknya?',
    figural: {
      type: 'odd',
      promptCells: [],
      optionCells: [
        {
          items: [
            { shape: 'triangle', x: 50, y: 50, size: 19, fill: 'none' },
            { shape: 'dot', x: 50, y: 16, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 79, y: 67, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 21, y: 67, size: 4.5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'square', x: 50, y: 50, size: 18, fill: 'none' },
            { shape: 'dot', x: 20, y: 20, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 80, y: 20, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 80, y: 80, size: 4.5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'pentagon', x: 50, y: 50, size: 19, fill: 'none' },
            { shape: 'dot', x: 50, y: 16, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 82, y: 40, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 70, y: 78, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 30, y: 78, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 18, y: 40, size: 4.5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'hexagon', x: 50, y: 50, size: 19, fill: 'none' },
            { shape: 'dot', x: 50, y: 16, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 79, y: 33, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 79, y: 67, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 50, y: 84, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 21, y: 67, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 21, y: 33, size: 4.5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'diamond', x: 50, y: 50, size: 19, fill: 'none' },
            { shape: 'dot', x: 50, y: 16, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 84, y: 50, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 50, y: 84, size: 4.5, fill: 'solid' },
            { shape: 'dot', x: 16, y: 50, size: 4.5, fill: 'solid' }
          ]
        }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 1,
    explanation: 'Empat gambar mengikuti aturan bahwa jumlah titik hitam di luar sama dengan jumlah sisi/sudut poligon di tengah: A (segitiga 3 sisi = 3 titik), C (segilima 5 sisi = 5 titik), D (segienam 6 sisi = 6 titik), dan E (belah ketupat 4 sisi = 4 titik). Pada Gambar B, bangun tengah berupa persegi (4 sisi) tetapi hanya dikelilingi 3 titik hitam, sehingga Gambar B berbeda.'
  },
  {
    id: 'TIU-129',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 3,
    topic: 'Figural Ketidaksamaan',
    question: 'Dari kelima gambar bendera berikut, empat di antaranya adalah hasil rotasi satu objek yang sama. Tentukan satu gambar yang merupakan hasil pencerminan.',
    figural: {
      type: 'odd',
      promptCells: [],
      optionCells: [
        { items: [{ shape: 'flag', x: 50, y: 50, size: 26, rot: 0, fill: 'hatch' }] },
        { items: [{ shape: 'flag', x: 50, y: 50, size: 26, rot: 72, fill: 'hatch' }] },
        { items: [{ shape: 'flag', x: 50, y: 50, size: 26, rot: 144, flipX: true, fill: 'hatch' }] },
        { items: [{ shape: 'flag', x: 50, y: 50, size: 26, rot: 216, fill: 'hatch' }] },
        { items: [{ shape: 'flag', x: 50, y: 50, size: 26, rot: 288, fill: 'hatch' }] }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 2,
    explanation: 'Bayangkan menyusuri tiang bendera dari pangkal berbola hitam menuju ujung atas tiang. Pada Gambar A, B, D, dan E, daun bendera segitiga selalu mengarah ke sisi kanan tiang (semuanya hasil rotasi murni). Hanya pada Gambar C daun bendera mengarah ke sisi kiri tiang karena telah mengalami pencerminan.'
  },
  {
    id: 'TIU-130',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 3,
    topic: 'Figural Ketidaksamaan',
    question: 'Perhatikan susunan tiga lingkaran hitam di dalam petak 3×3 berikut. Gambar manakah yang tidak membentuk pola geometris yang sama dengan empat gambar lainnya?',
    figural: {
      type: 'odd',
      promptCells: [],
      optionCells: [
        { grid3: [0, 0, 0, 1, 1, 1, 0, 0, 0] },
        { grid3: [0, 1, 0, 0, 1, 0, 0, 1, 0] },
        { grid3: [1, 0, 0, 0, 1, 0, 0, 0, 1] },
        { grid3: [0, 0, 1, 0, 1, 0, 1, 0, 0] },
        { grid3: [1, 0, 0, 0, 1, 1, 0, 0, 0] }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 4,
    explanation: 'Pada Gambar A (horizontal), B (vertikal), C (diagonal utama), dan D (diagonal sekunder), ketiga lingkaran hitam selalu tersusun segaris lurus dan simetris melewati kotak pusat. Hanya pada Gambar E susunan ketiga lingkaran berbelok (tidak segaris), sehingga Gambar E berbeda.'
  },
  {
    id: 'TIU-131',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 4,
    topic: 'Figural Ketidaksamaan',
    question: 'Perhatikan arah pasangan anak panah pada masing-masing kotak berikut. Manakah satu gambar yang tidak memiliki kesamaan sifat dengan empat gambar lainnya?',
    figural: {
      type: 'odd',
      promptCells: [],
      optionCells: [
        {
          items: [
            { shape: 'arrow', x: 34, y: 50, size: 20, rot: 0, tails: 1, fill: 'solid' },
            { shape: 'arrow', x: 66, y: 50, size: 20, rot: 180, tails: 1, fill: 'none' }
          ]
        },
        {
          items: [
            { shape: 'arrow', x: 50, y: 34, size: 20, rot: 90, tails: 1, fill: 'solid' },
            { shape: 'arrow', x: 50, y: 66, size: 20, rot: 90, tails: 1, fill: 'none' }
          ]
        },
        {
          items: [
            { shape: 'arrow', x: 50, y: 34, size: 20, rot: 90, tails: 1, fill: 'solid' },
            { shape: 'arrow', x: 50, y: 66, size: 20, rot: 270, tails: 1, fill: 'none' }
          ]
        },
        {
          items: [
            { shape: 'arrow', x: 37, y: 37, size: 20, rot: 45, tails: 1, fill: 'solid' },
            { shape: 'arrow', x: 63, y: 63, size: 20, rot: 225, tails: 1, fill: 'none' }
          ]
        },
        {
          items: [
            { shape: 'arrow', x: 63, y: 37, size: 20, rot: 135, tails: 1, fill: 'solid' },
            { shape: 'arrow', x: 37, y: 63, size: 20, rot: 315, tails: 1, fill: 'none' }
          ]
        }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 1,
    explanation: 'Pada Gambar A, C, D, dan E, kedua anak panah (berkepala hitam dan berkepala putih) selalu sejajar namun menunjuk ke arah yang saling berlawanan (selisih sudut 180°). Hanya pada Gambar B kedua anak panah menunjuk ke arah yang sama (sama-sama ke kanan), sehingga Gambar B berbeda.'
  },
  {
    id: 'TIU-132',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 4,
    topic: 'Figural Ketidaksamaan',
    question: 'Amati sifat kesimetrian kelima bangun datar berarsir berikut. Manakah satu bangun yang tidak termasuk ke dalam kelompok empat bangun lainnya?',
    figural: {
      type: 'odd',
      promptCells: [],
      optionCells: [
        { items: [{ shape: 'Fshape', x: 50, y: 50, size: 26, rot: 0, fill: 'hatch' }] },
        { items: [{ shape: 'trapezoid', x: 50, y: 50, size: 26, rot: 0, fill: 'hatch' }] },
        { items: [{ shape: 'triangle', x: 50, y: 50, size: 26, rot: 0, fill: 'hatch' }] },
        { items: [{ shape: 'pentagon', x: 50, y: 50, size: 26, rot: 0, fill: 'hatch' }] },
        { items: [{ shape: 'star', x: 50, y: 50, size: 26, points: 5, fill: 'hatch' }] }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 0,
    explanation: 'Bangun pada Gambar B (trapesium sama kaki: 1 sumbu simetri), C (segitiga sama sisi: 3 sumbu simetri), D (segilima beraturan: 5 sumbu simetri), dan E (bintang bersudut lima: 5 sumbu simetri) seluruhnya bersifat simetris karena memiliki minimal satu sumbu simetri lipat. Hanya bangun huruf F pada Gambar A yang bersifat asimetris (tidak memiliki sumbu simetri sama sekali).'
  },

  // =========================================================================
  // FIGURAL MATRIKS 3x3 (TIU-133 .. TIU-140) — 2 soal per Paket (1..4)
  // =========================================================================
  {
    id: 'TIU-133',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 1,
    topic: 'Figural Matriks 3x3',
    question: 'Perhatikan distribusi bentuk dan pola isi pada matriks 3×3 berikut. Gambar yang paling tepat untuk mengisi kotak bertanda tanya (?) adalah ....',
    figural: {
      type: 'matrix',
      promptCells: [
        { items: [{ shape: 'circle', x: 50, y: 50, size: 26, fill: 'none' }] },
        { items: [{ shape: 'square', x: 50, y: 50, size: 24, fill: 'hatch' }] },
        { items: [{ shape: 'triangle', x: 50, y: 50, size: 26, fill: 'solid' }] },
        { items: [{ shape: 'square', x: 50, y: 50, size: 24, fill: 'solid' }] },
        { items: [{ shape: 'triangle', x: 50, y: 50, size: 26, fill: 'none' }] },
        { items: [{ shape: 'circle', x: 50, y: 50, size: 26, fill: 'hatch' }] },
        { items: [{ shape: 'triangle', x: 50, y: 50, size: 26, fill: 'hatch' }] },
        { items: [{ shape: 'circle', x: 50, y: 50, size: 26, fill: 'solid' }] },
        '?'
      ],
      optionCells: [
        { items: [{ shape: 'square', x: 50, y: 50, size: 24, fill: 'hatch' }] },
        { items: [{ shape: 'square', x: 50, y: 50, size: 24, fill: 'solid' }] },
        { items: [{ shape: 'square', x: 50, y: 50, size: 24, fill: 'none' }] },
        { items: [{ shape: 'circle', x: 50, y: 50, size: 26, fill: 'none' }] },
        { items: [{ shape: 'triangle', x: 50, y: 50, size: 26, fill: 'none' }] }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 2,
    explanation: 'Matriks mengikuti pola distribusi Latin-square ganda: setiap baris maupun setiap kolom memuat tepat tiga bentuk berbeda (lingkaran, persegi, segitiga) dan tiga jenis isi berbeda (kosong, arsir, hitam). Pada baris ke-3 sudah ada segitiga (arsir) dan lingkaran (hitam), sehingga kotak kanan bawah harus berisi persegi kosong (Gambar C). Hal ini juga melengkapi kolom ke-3 yang telah memiliki segitiga (hitam) dan lingkaran (arsir).'
  },
  {
    id: 'TIU-134',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 1,
    topic: 'Figural Matriks 3x3',
    question: 'Temukan hubungan antar-kolom pada setiap baris matriks 3×3 berikut untuk menentukan gambar pengganti tanda tanya (?).',
    figural: {
      type: 'matrix',
      promptCells: [
        { grid3: [1, 0, 0, 0, 1, 0, 0, 0, 0] },
        { grid3: [0, 0, 1, 0, 1, 0, 1, 0, 0] },
        { grid3: [1, 0, 1, 0, 1, 0, 1, 0, 0] },
        { grid3: [0, 1, 0, 1, 0, 0, 0, 1, 0] },
        { grid3: [0, 1, 0, 0, 0, 1, 0, 0, 0] },
        { grid3: [0, 1, 0, 1, 0, 1, 0, 1, 0] },
        { grid3: [1, 0, 0, 0, 1, 0, 1, 0, 0] },
        { grid3: [0, 0, 1, 0, 1, 0, 0, 0, 1] },
        '?'
      ],
      optionCells: [
        { grid3: [1, 0, 1, 0, 1, 0, 1, 0, 1] },
        { grid3: [1, 0, 1, 0, 0, 0, 1, 0, 1] },
        { grid3: [0, 0, 0, 0, 1, 0, 0, 0, 0] },
        { grid3: [1, 1, 1, 0, 1, 0, 1, 0, 1] },
        { grid3: [1, 0, 1, 0, 1, 0, 0, 0, 1] }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 0,
    explanation: 'Pada setiap baris, gambar di Kolom 3 merupakan hasil superposisi/gabungan (union) dari titik hitam di Kolom 1 dan Kolom 2; titik yang muncul di kedua kolom tetap dipertahankan (terlihat pada titik pusat di baris 1 dan titik tengah atas di baris 2). Menggabungkan Kolom 1 (kiri atas, pusat, kiri bawah) dengan Kolom 2 (kanan atas, pusat, kanan bawah) pada baris ke-3 menghasilkan pola silang penuh 5 titik di empat sudut dan pusat (Gambar A).'
  },
  {
    id: 'TIU-135',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 2,
    topic: 'Figural Matriks 3x3',
    question: 'Cermati aturan operasi antara Kolom 1 dan Kolom 2 yang menghasilkan Kolom 3 pada setiap baris matriks berikut. Gambar yang tepat untuk mengisi tanda tanya (?) adalah ....',
    figural: {
      type: 'matrix',
      promptCells: [
        { grid3: [3, 3, 0, 0, 3, 0, 0, 0, 0] },
        { grid3: [0, 3, 3, 0, 3, 0, 0, 0, 0] },
        { grid3: [3, 0, 3, 0, 0, 0, 0, 0, 0] },
        { grid3: [0, 0, 0, 3, 3, 0, 3, 0, 0] },
        { grid3: [0, 0, 0, 0, 3, 3, 3, 0, 3] },
        { grid3: [0, 0, 0, 3, 0, 3, 0, 0, 3] },
        { grid3: [3, 0, 0, 3, 0, 0, 3, 3, 0] },
        { grid3: [3, 0, 3, 0, 0, 0, 3, 0, 3] },
        '?'
      ],
      optionCells: [
        { grid3: [3, 0, 3, 3, 0, 0, 3, 3, 3] },
        { grid3: [3, 0, 0, 0, 0, 0, 3, 0, 0] },
        { grid3: [0, 0, 3, 3, 0, 0, 3, 3, 3] },
        { grid3: [0, 0, 3, 3, 0, 0, 0, 3, 3] },
        { grid3: [3, 0, 3, 3, 0, 0, 0, 3, 0] }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 3,
    explanation: 'Matriks menerapkan aturan eliminasi elemen sama (XOR): kotak hitam yang berada di posisi sama pada Kolom 1 dan Kolom 2 akan saling menghilangkan, sedangkan kotak yang hanya muncul di salah satu kolom tetap ada di Kolom 3. Pada baris ke-3, posisi kiri atas dan kiri bawah muncul di kedua kolom sehingga hilang; posisi yang tersisa adalah kanan atas, kiri tengah, tengah bawah, dan kanan bawah (Gambar D).'
  },
  {
    id: 'TIU-136',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 2,
    topic: 'Figural Matriks 3x3',
    question: 'Perhatikan perubahan arah rotasi, jenis bangun, dan pola isi pada matriks 3×3 berikut. Gambar yang tepat untuk melengkapi bagian kosong (?) adalah ....',
    figural: {
      type: 'matrix',
      promptCells: [
        { items: [{ shape: 'arrow', x: 50, y: 50, size: 26, rot: 0, tails: 1, fill: 'none' }] },
        { items: [{ shape: 'arrow', x: 50, y: 50, size: 26, rot: 90, tails: 1, fill: 'hatch' }] },
        { items: [{ shape: 'arrow', x: 50, y: 50, size: 26, rot: 180, tails: 1, fill: 'solid' }] },
        { items: [{ shape: 'semicircle', x: 50, y: 50, size: 25, rot: 90, fill: 'hatch' }] },
        { items: [{ shape: 'semicircle', x: 50, y: 50, size: 25, rot: 180, fill: 'solid' }] },
        { items: [{ shape: 'semicircle', x: 50, y: 50, size: 25, rot: 270, fill: 'none' }] },
        { items: [{ shape: 'triangle', x: 50, y: 50, size: 25, rot: 180, fill: 'solid' }] },
        { items: [{ shape: 'triangle', x: 50, y: 50, size: 25, rot: 270, fill: 'none' }] },
        '?'
      ],
      optionCells: [
        { items: [{ shape: 'triangle', x: 50, y: 50, size: 25, rot: 0, fill: 'solid' }] },
        { items: [{ shape: 'triangle', x: 50, y: 50, size: 25, rot: 0, fill: 'hatch' }] },
        { items: [{ shape: 'triangle', x: 50, y: 50, size: 25, rot: 90, fill: 'hatch' }] },
        { items: [{ shape: 'triangle', x: 50, y: 50, size: 25, rot: 180, fill: 'hatch' }] },
        { items: [{ shape: 'triangle', x: 50, y: 50, size: 25, rot: 0, fill: 'none' }] }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 1,
    explanation: 'Ada tiga aturan serentak: (1) setiap baris menggunakan satu bangun konsisten (baris 1 panah, baris 2 setengah lingkaran, baris 3 segitiga), (2) bergerak ke kanan setiap kolom (dan juga ke bawah setiap baris) bangun berputar 90° searah jarum jam, sehingga pada baris 3: 180° → 270° → 0° (segitiga menghadap ke atas), dan (3) pola isi membentuk Latin-square (kosong, arsir, hitam) di setiap baris dan kolom, sehingga baris 3 yang sudah berisi hitam dan kosong harus dilengkapi dengan arsir. Maka jawabannya adalah segitiga berarsir menghadap ke atas (Gambar B).'
  },
  {
    id: 'TIU-137',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 3,
    topic: 'Figural Matriks 3x3',
    question: 'Amati pola gabungan ruas garis dari Kolom 1 dan Kolom 2 menuju Kolom 3 pada setiap baris matriks berikut. Gambar pengganti tanda tanya (?) yang tepat adalah ....',
    figural: {
      type: 'matrix',
      promptCells: [
        { lines: [[20, 20, 80, 20], [20, 20, 20, 80], [50, 20, 50, 80]] },
        { lines: [[20, 80, 80, 80], [80, 20, 80, 80], [50, 20, 50, 80]] },
        { lines: [[20, 20, 80, 20], [20, 80, 80, 80], [20, 20, 20, 80], [80, 20, 80, 80], [50, 20, 50, 80]] },
        { lines: [[20, 50, 80, 50], [20, 20, 80, 80]] },
        { lines: [[50, 20, 50, 80], [20, 20, 80, 80], [80, 20, 20, 80]] },
        { lines: [[20, 50, 80, 50], [50, 20, 50, 80], [20, 20, 80, 80], [80, 20, 20, 80]] },
        { lines: [[20, 20, 80, 20], [20, 20, 20, 80], [80, 20, 20, 80]] },
        { lines: [[20, 20, 80, 20], [20, 80, 80, 80], [80, 20, 80, 80], [20, 50, 80, 50]] },
        '?'
      ],
      optionCells: [
        { lines: [[20, 80, 80, 80], [20, 20, 20, 80], [80, 20, 80, 80], [80, 20, 20, 80], [20, 50, 80, 50]] },
        { lines: [[20, 20, 80, 20], [20, 80, 80, 80], [20, 20, 20, 80], [80, 20, 80, 80], [20, 20, 80, 80], [20, 50, 80, 50]] },
        { lines: [[20, 20, 80, 20], [20, 80, 80, 80], [20, 20, 20, 80], [80, 20, 80, 80], [80, 20, 20, 80], [20, 50, 80, 50]] },
        { lines: [[20, 20, 80, 20], [20, 80, 80, 80], [20, 20, 20, 80], [80, 20, 80, 80], [80, 20, 20, 80], [50, 20, 50, 80]] },
        { lines: [[20, 20, 80, 20], [20, 80, 80, 80], [20, 20, 20, 80], [80, 20, 80, 80], [80, 20, 20, 80]] }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 2,
    explanation: 'Pada setiap baris, gambar Kolom 3 dibentuk dengan menggabungkan (overlay/union) seluruh ruas garis dari Kolom 1 dan Kolom 2; garis yang tumpang tindih tetap dipertahankan (seperti garis vertikal tengah di baris 1 dan diagonal miring ke kanan bawah di baris 2). Pada baris ke-3, menggabungkan segitiga kiri atas (sisi atas, sisi kiri, diagonal /) dengan sisi atas–bawah–kanan serta garis tengah horizontal menghasilkan bingkai persegi penuh disertai diagonal / dan garis tengah horizontal (Gambar C).'
  },
  {
    id: 'TIU-138',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 3,
    topic: 'Figural Matriks 3x3',
    question: 'Perhatikan pola pertambahan jumlah simbol baik secara mendatar (baris) maupun menurun (kolom) pada matriks 3×3 berikut. Gambar yang tepat untuk mengisi tanda tanya (?) adalah ....',
    figural: {
      type: 'matrix',
      promptCells: [
        { grid3: [0, 0, 0, 0, 1, 0, 0, 0, 0] },
        { grid3: [1, 0, 0, 0, 0, 0, 0, 0, 1] },
        { grid3: [1, 0, 0, 0, 1, 0, 0, 0, 1] },
        { grid3: [0, 2, 0, 0, 0, 0, 0, 2, 0] },
        { grid3: [0, 0, 0, 2, 2, 2, 0, 0, 0] },
        { grid3: [0, 2, 0, 2, 2, 2, 0, 2, 0] },
        { grid3: [5, 0, 5, 0, 5, 0, 0, 0, 0] },
        { grid3: [5, 0, 5, 0, 5, 0, 5, 0, 5] },
        '?'
      ],
      optionCells: [
        { grid3: [5, 5, 5, 5, 0, 5, 5, 5, 5] },
        { grid3: [5, 5, 5, 5, 5, 5, 5, 5, 5] },
        { grid3: [5, 5, 5, 5, 0, 0, 5, 5, 5] },
        { grid3: [1, 1, 1, 1, 0, 1, 1, 1, 1] },
        { grid3: [2, 2, 2, 2, 0, 2, 2, 2, 2] }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 0,
    explanation: 'Jumlah elemen di setiap baris dan kolom memenuhi pola penjumlahan (Sel 1 + Sel 2 = Sel 3): Baris 1 berjumlah 1 + 2 = 3 (lingkaran hitam), Baris 2 berjumlah 2 + 3 = 5 (lingkaran putih), dan Baris 3 berjumlah 3 + 5 = 8 (segitiga hitam). Pola penjumlahan vertikal di Kolom 3 juga konsisten: 3 + 5 = 8. Karena baris ke-3 menggunakan simbol segitiga hitam, jawaban yang tepat adalah 8 segitiga hitam (Gambar A).'
  },
  {
    id: 'TIU-139',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 4,
    topic: 'Figural Matriks 3x3',
    question: 'Temukan aturan penggabungan kuadran hitam dan kesesuaian bingkai pada setiap baris matriks 3×3 berikut untuk menentukan gambar yang tepat.',
    figural: {
      type: 'matrix',
      promptCells: [
        { quads: { frame: 'circle', vals: ['solid', 'solid', 'none', 'none'] } },
        { quads: { frame: 'circle', vals: ['none', 'solid', 'solid', 'none'] } },
        { quads: { frame: 'circle', vals: ['solid', 'solid', 'solid', 'none'] } },
        { quads: { frame: 'square', vals: ['none', 'none', 'solid', 'solid'] } },
        { quads: { frame: 'square', vals: ['solid', 'none', 'none', 'solid'] } },
        { quads: { frame: 'square', vals: ['solid', 'none', 'solid', 'solid'] } },
        { quads: { frame: 'circle', vals: ['solid', 'none', 'none', 'solid'] } },
        { quads: { frame: 'circle', vals: ['solid', 'solid', 'none', 'none'] } },
        '?'
      ],
      optionCells: [
        { quads: { frame: 'square', vals: ['solid', 'solid', 'none', 'solid'] } },
        { quads: { frame: 'circle', vals: ['none', 'solid', 'none', 'solid'] } },
        { quads: { frame: 'circle', vals: ['solid', 'solid', 'solid', 'solid'] } },
        { quads: { frame: 'circle', vals: ['solid', 'none', 'solid', 'solid'] } },
        { quads: { frame: 'circle', vals: ['solid', 'solid', 'none', 'solid'] } }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 4,
    explanation: 'Pada setiap baris, bingkai tetap sama (baris 1 lingkaran, baris 2 persegi, baris 3 lingkaran) dan kuadran hitam pada Kolom 3 adalah gabungan (union) dari kuadran hitam Kolom 1 dan Kolom 2 (kuadran yang sama-sama hitam tetap dipertahankan). Pada baris ke-3, menggabungkan {kiri atas, kiri bawah} dengan {kiri atas, kanan atas} menghasilkan lingkaran dengan kuadran hitam di kiri atas, kanan atas, dan kiri bawah (hanya kanan bawah yang putih), yaitu Gambar E.'
  },
  {
    id: 'TIU-140',
    subtest: 'TIU',
    source: 'FR SKD CPNS 2024',
    paket: 4,
    topic: 'Figural Matriks 3x3',
    question: 'Analisislah pola penyebaran bangun luar, bangun dalam, serta isi bangun dalam pada matriks 3×3 berikut. Gambar yang tepat untuk mengisi kotak kosong (?) adalah ....',
    figural: {
      type: 'matrix',
      promptCells: [
        {
          items: [
            { shape: 'circle', x: 50, y: 50, size: 29, fill: 'none' },
            { shape: 'triangle', x: 50, y: 50, size: 11, fill: 'hatch' }
          ]
        },
        {
          items: [
            { shape: 'square', x: 50, y: 50, size: 27, fill: 'none' },
            { shape: 'diamond', x: 50, y: 50, size: 11, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'hexagon', x: 50, y: 50, size: 29, fill: 'none' },
            { shape: 'star', x: 50, y: 50, size: 11, points: 5, fill: 'none' }
          ]
        },
        {
          items: [
            { shape: 'square', x: 50, y: 50, size: 27, fill: 'none' },
            { shape: 'star', x: 50, y: 50, size: 11, points: 5, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'hexagon', x: 50, y: 50, size: 29, fill: 'none' },
            { shape: 'triangle', x: 50, y: 50, size: 11, fill: 'none' }
          ]
        },
        {
          items: [
            { shape: 'circle', x: 50, y: 50, size: 29, fill: 'none' },
            { shape: 'diamond', x: 50, y: 50, size: 11, fill: 'hatch' }
          ]
        },
        {
          items: [
            { shape: 'hexagon', x: 50, y: 50, size: 29, fill: 'none' },
            { shape: 'diamond', x: 50, y: 50, size: 11, fill: 'none' }
          ]
        },
        {
          items: [
            { shape: 'circle', x: 50, y: 50, size: 29, fill: 'none' },
            { shape: 'star', x: 50, y: 50, size: 11, points: 5, fill: 'hatch' }
          ]
        },
        '?'
      ],
      optionCells: [
        {
          items: [
            { shape: 'square', x: 50, y: 50, size: 27, fill: 'none' },
            { shape: 'triangle', x: 50, y: 50, size: 11, fill: 'hatch' }
          ]
        },
        {
          items: [
            { shape: 'square', x: 50, y: 50, size: 27, fill: 'none' },
            { shape: 'diamond', x: 50, y: 50, size: 11, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'hexagon', x: 50, y: 50, size: 29, fill: 'none' },
            { shape: 'triangle', x: 50, y: 50, size: 11, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'square', x: 50, y: 50, size: 27, fill: 'none' },
            { shape: 'triangle', x: 50, y: 50, size: 11, fill: 'solid' }
          ]
        },
        {
          items: [
            { shape: 'square', x: 50, y: 50, size: 27, fill: 'none' },
            { shape: 'triangle', x: 50, y: 50, size: 11, fill: 'none' }
          ]
        }
      ]
    },
    options: ['Gambar A', 'Gambar B', 'Gambar C', 'Gambar D', 'Gambar E'],
    answer: 3,
    explanation: 'Tiga atribut sekaligus mengikuti distribusi lengkap (Latin-square) di setiap baris dan kolom: (1) bangun luar terdiri atas lingkaran, persegi, dan segienam — baris 3 sudah memiliki segienam dan lingkaran sehingga membutuhkan persegi; (2) bangun dalam terdiri atas segitiga, belah ketupat, dan bintang — baris 3 sudah memiliki belah ketupat dan bintang sehingga membutuhkan segitiga; (3) isi bangun dalam terdiri atas hitam, arsir, dan kosong — baris 3 sudah memiliki arsir dan kosong sehingga membutuhkan hitam penuh. Maka jawaban yang tepat adalah persegi luar dengan segitiga hitam di dalam (Gambar D).'
  }
]);
