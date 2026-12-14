// Bank Soal TIU Numerik SKD CPNS (60 Soal: TIU-049 s.d. TIU-108)
// Terdistribusi merata pada Paket 1, 2, 3, dan 4 (masing-masing 15 soal)
window.registerCPNSQuestions([
  // =========================================================================
  // TOPIK 1: BERHITUNG CEPAT (12 Soal: TIU-049 .. TIU-060, 3 per paket)
  // =========================================================================
  {
    id: "TIU-049",
    subtest: "TIU",
    topic: "Berhitung Cepat",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Hasil dari 4 1/5 × 1,25 − 1,75 ÷ (7/12) + 2,5 adalah ...",
    table: null,
    options: ["3,75", "4,25", "4,75", "5,25", "5,75"],
    answer: 2,
    explanation:
      "Ubah semua bentuk ke pecahan biasa agar mudah disederhanakan: 4 1/5 × 1,25 = (21/5) × (5/4) = 21/4 = 5,25. Lalu 1,75 ÷ (7/12) = (7/4) × (12/7) = 3. Maka hasil akhirnya adalah 5,25 − 3 + 2,5 = 4,75."
  },
  {
    id: "TIU-050",
    subtest: "TIU",
    topic: "Berhitung Cepat",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Nilai dari (347² − 153²) ÷ (194 × 25) adalah ...",
    table: null,
    options: ["16", "20", "22", "24", "25"],
    answer: 1,
    explanation:
      "Gunakan identitas selisih dua kuadrat a² − b² = (a + b)(a − b). Maka 347² − 153² = (347 + 153)(347 − 153) = 500 × 194. Sehingga (500 × 194) ÷ (194 × 25) = 500 ÷ 25 = 20."
  },
  {
    id: "TIU-051",
    subtest: "TIU",
    topic: "Berhitung Cepat",
    paket: 1,
    source: "SKD CPNS 2023",
    question: "Hasil dari 37,5% dari 640 + 66 2/3% dari 270 − 12,5% dari 480 adalah ...",
    table: null,
    options: ["320", "340", "350", "360", "380"],
    answer: 3,
    explanation:
      "Gunakan konversi persen istimewa ke pecahan: 37,5% = 3/8, 66 2/3% = 2/3, dan 12,5% = 1/8. Diperoleh (3/8 × 640) + (2/3 × 270) − (1/8 × 480) = 240 + 180 − 60 = 360."
  },
  {
    id: "TIU-052",
    subtest: "TIU",
    topic: "Berhitung Cepat",
    paket: 2,
    source: "FR SKD CPNS 2024",
    question: "Hasil dari 42 × 87 + 38 × 87 − 42 × 62 − 38 × 62 adalah ...",
    table: null,
    options: ["2.000", "2.150", "2.250", "2.400", "2.500"],
    answer: 0,
    explanation:
      "Gunakan sifat distributif (pemfaktoran): 87(42 + 38) − 62(42 + 38) = (87 − 62)(42 + 38) = 25 × 80 = 2.000."
  },
  {
    id: "TIU-053",
    subtest: "TIU",
    topic: "Berhitung Cepat",
    paket: 2,
    source: "FR SKD CPNS 2024",
    question: "Nilai dari √2.025 + ∛1.728 − √676 + 3³ adalah ...",
    table: null,
    options: ["48", "52", "54", "56", "58"],
    answer: 4,
    explanation:
      "Hitung masing-masing suku: √2.025 = 45 (karena 45² = 2.025), ∛1.728 = 12 (karena 12³ = 1.728), √676 = 26 (karena 26² = 676), dan 3³ = 27. Maka 45 + 12 − 26 + 27 = 58."
  },
  {
    id: "TIU-054",
    subtest: "TIU",
    topic: "Berhitung Cepat",
    paket: 2,
    source: "SKD CPNS 2021",
    question: "Hasil dari (5/6 − 3/8) ÷ (11/12 − 3/4) adalah ...",
    table: null,
    options: ["1,75", "2,25", "2,75", "3,25", "3,75"],
    answer: 2,
    explanation:
      "Samakan penyebut masing-masing tanda kurung: 5/6 − 3/8 = 20/24 − 9/24 = 11/24, dan 11/12 − 3/4 = 11/12 − 9/12 = 2/12 = 1/6. Maka (11/24) ÷ (1/6) = (11/24) × 6 = 11/4 = 2,75."
  },
  {
    id: "TIU-055",
    subtest: "TIU",
    topic: "Berhitung Cepat",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "Nilai dari (138² − 2 × 138 × 48 + 48²) ÷ (68² − 32²) adalah ...",
    table: null,
    options: ["1,75", "2,25", "2,50", "2,75", "3,25"],
    answer: 1,
    explanation:
      "Pembilang berbentuk a² − 2ab + b² = (a − b)² = (138 − 48)² = 90² = 8.100. Penyebut berbentuk selisih dua kuadrat (68 + 32)(68 − 32) = 100 × 36 = 3.600. Sehingga hasilnya 8.100 ÷ 3.600 = 81/36 = 9/4 = 2,25."
  },
  {
    id: "TIU-056",
    subtest: "TIU",
    topic: "Berhitung Cepat",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "Jika 20% dari 15% dari suatu bilangan adalah 27, maka 45% dari bilangan tersebut adalah ...",
    table: null,
    options: ["360", "385", "400", "405", "450"],
    answer: 3,
    explanation:
      "Misalkan bilangan tersebut N. Persamaannya: 20% × 15% × N = 27 → 0,20 × 0,15 × N = 27 → 0,03N = 27 → N = 27 ÷ 0,03 = 900. Maka 45% dari N = 0,45 × 900 = 405."
  },
  {
    id: "TIU-057",
    subtest: "TIU",
    topic: "Berhitung Cepat",
    paket: 3,
    source: "SKD CPNS 2023",
    question: "Hasil dari √2,25 × 40 − √0,0196 × 250 + (2/3)⁻² × 4 adalah ...",
    table: null,
    options: ["34", "36", "38", "42", "44"],
    answer: 0,
    explanation:
      "Hitung tiap bagian: √2,25 = 1,5 sehingga 1,5 × 40 = 60; √0,0196 = 0,14 sehingga 0,14 × 250 = 35; dan (2/3)⁻² × 4 = (3/2)² × 4 = (9/4) × 4 = 9. Hasil akhirnya adalah 60 − 35 + 9 = 34."
  },
  {
    id: "TIU-058",
    subtest: "TIU",
    topic: "Berhitung Cepat",
    paket: 4,
    source: "FR SKD CPNS 2024",
    question: "Nilai dari 2,4 ÷ 16% + 3 1/8 × 2,4 − 1,5² adalah ...",
    table: null,
    options: ["18,25", "19,75", "20,25", "21,25", "22,50"],
    answer: 2,
    explanation:
      "Hitung tiap suku: 2,4 ÷ 0,16 = 240 ÷ 16 = 15; 3 1/8 × 2,4 = (25/8) × (12/5) = 15/2 = 7,5; dan 1,5² = 2,25. Maka 15 + 7,5 − 2,25 = 20,25."
  },
  {
    id: "TIU-059",
    subtest: "TIU",
    topic: "Berhitung Cepat",
    paket: 4,
    source: "SKD CPNS 2023",
    question: "Nilai dari (2⁷ × 3⁴) ÷ (6³ × 4²) + √(169/16) adalah ...",
    table: null,
    options: ["4,75", "5,25", "5,75", "6,00", "6,25"],
    answer: 4,
    explanation:
      "Ubah penyebut ke basis prima: 6³ × 4² = (2 × 3)³ × (2²)² = 2³ × 3³ × 2⁴ = 2⁷ × 3³. Maka (2⁷ × 3⁴) ÷ (2⁷ × 3³) = 3. Selanjutnya √(169/16) = 13/4 = 3,25. Hasil akhirnya 3 + 3,25 = 6,25."
  },
  {
    id: "TIU-060",
    subtest: "TIU",
    topic: "Berhitung Cepat",
    paket: 4,
    source: "FR SKD CPNS 2024",
    question: "Hasil dari (1 − 1/2²) × (1 − 1/3²) × (1 − 1/4²) × (1 − 1/5²) × (1 − 1/6²) adalah ...",
    table: null,
    options: ["5/12", "7/12", "7/15", "9/16", "11/18"],
    answer: 1,
    explanation:
      "Gunakan sifat 1 − 1/n² = (n − 1)(n + 1)/n². Perkaliannya menjadi (1·3/2²) × (2·4/3²) × (3·5/4²) × (4·6/5²) × (5·7/6²). Semua faktor tengah saling mencoret (teleskopik), menyisakan (1/2) × (7/6) = 7/12."
  },

  // =========================================================================
  // TOPIK 2: DERET BILANGAN (16 Soal: TIU-061 .. TIU-076, 4 per paket)
  // =========================================================================
  {
    id: "TIU-061",
    subtest: "TIU",
    topic: "Deret Bilangan",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Perhatikan deret bilangan berikut: 4, 7, 13, 22, 34, 49, ..., ...\nDua bilangan yang tepat untuk melengkapi deret tersebut adalah ...",
    table: null,
    options: ["67 dan 88", "65 dan 84", "67 dan 86", "68 dan 90", "64 dan 82"],
    answer: 0,
    explanation:
      "Pola deret bertingkat dengan selisih tingkat pertama: +3, +6, +9, +12, +15 (bertambah +3 secara konstan pada tingkat kedua). Maka dua selisih berikutnya adalah +18 dan +21: 49 + 18 = 67, dan 67 + 21 = 88."
  },
  {
    id: "TIU-062",
    subtest: "TIU",
    topic: "Deret Bilangan",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Perhatikan deret bilangan berikut: 3, 18, 6, 15, 12, 12, 24, 9, ..., ...\nDua bilangan yang tepat untuk melanjutkan deret tersebut adalah ...",
    table: null,
    options: ["36 dan 6", "48 dan 3", "48 dan 6", "42 dan 6", "48 dan 5"],
    answer: 2,
    explanation:
      "Deret larik (loncat 1) terdiri atas dua sub-deret: suku ganjil 3, 6, 12, 24 (dikali 2) → suku ke-9 = 24 × 2 = 48; dan suku genap 18, 15, 12, 9 (dikurang 3) → suku ke-10 = 9 − 3 = 6. Jadi jawabannya 48 dan 6."
  },
  {
    id: "TIU-063",
    subtest: "TIU",
    topic: "Deret Bilangan",
    paket: 1,
    source: "SKD CPNS 2023",
    question: "Tentukan dua bilangan berikutnya pada deret: 4, 12, 9, 27, 24, 72, 69, ..., ...",
    table: null,
    options: ["198 dan 195", "204 dan 201", "207 dan 201", "207 dan 204", "210 dan 207"],
    answer: 3,
    explanation:
      "Pola operasi bergantian: ×3, −3, ×3, −3, ×3, −3. Cek: 4×3=12, 12−3=9, 9×3=27, 27−3=24, 24×3=72, 72−3=69. Maka dua suku berikutnya adalah 69 × 3 = 207 dan 207 − 3 = 204."
  },
  {
    id: "TIU-064",
    subtest: "TIU",
    topic: "Deret Bilangan",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Tentukan dua huruf yang tepat untuk melengkapi deret berikut: B, Y, E, W, H, U, K, S, ..., ...",
    table: null,
    options: ["M dan Q", "N dan P", "N dan R", "O dan Q", "N dan Q"],
    answer: 4,
    explanation:
      "Deret huruf larik (loncat 1): suku ganjil B(2), E(5), H(8), K(11) bertambah +3 sehingga berikutnya ke-14 yaitu N; suku genap Y(25), W(23), U(21), S(19) berkurang −2 sehingga berikutnya ke-17 yaitu Q. Jawabannya N dan Q."
  },
  {
    id: "TIU-065",
    subtest: "TIU",
    topic: "Deret Bilangan",
    paket: 2,
    source: "FR SKD CPNS 2024",
    question: "Perhatikan deret berikut: 2, 5, 30, 4, 9, 27, 8, 13, 24, 16, ..., ...\nDua bilangan yang tepat untuk melanjutkan deret tersebut adalah ...",
    table: null,
    options: ["17 dan 20", "17 dan 21", "18 dan 21", "17 dan 22", "19 dan 21"],
    answer: 1,
    explanation:
      "Deret larik (loncat 2) memuat tiga sub-deret: (1) posisi 1, 4, 7, 10: 2, 4, 8, 16 (×2); (2) posisi 2, 5, 8, 11: 5, 9, 13 (+4) → 13 + 4 = 17; (3) posisi 3, 6, 9, 12: 30, 27, 24 (−3) → 24 − 3 = 21. Jawabannya 17 dan 21."
  },
  {
    id: "TIU-066",
    subtest: "TIU",
    topic: "Deret Bilangan",
    paket: 2,
    source: "FR SKD CPNS 2024",
    question: "Tentukan dua bilangan selanjutnya pada deret: 3, 4, 7, 11, 18, 29, 47, ..., ...",
    table: null,
    options: ["74 dan 121", "75 dan 122", "76 dan 123", "76 dan 125", "78 dan 125"],
    answer: 2,
    explanation:
      "Deret berpola Fibonacci (setiap suku adalah jumlah dua suku sebelumnya): 3+4=7, 4+7=11, 7+11=18, 11+18=29, 18+29=47. Maka dua suku berikutnya adalah 29 + 47 = 76 dan 47 + 76 = 123."
  },
  {
    id: "TIU-067",
    subtest: "TIU",
    topic: "Deret Bilangan",
    paket: 2,
    source: "SKD CPNS 2023",
    question: "Bilangan yang tepat untuk melanjutkan deret 3, 10, 29, 66, 127, ... adalah ...",
    table: null,
    options: ["198", "214", "216", "218", "224"],
    answer: 3,
    explanation:
      "Pola suku ke-n adalah n³ + 2: 1³+2 = 3, 2³+2 = 10, 3³+2 = 29, 4³+2 = 66, 5³+2 = 127. Maka suku ke-6 adalah 6³ + 2 = 216 + 2 = 218."
  },
  {
    id: "TIU-068",
    subtest: "TIU",
    topic: "Deret Bilangan",
    paket: 2,
    source: "FR SKD CPNS 2024",
    question: "Huruf yang tepat untuk melengkapi deret A, B, D, G, K, P, ... adalah ...",
    table: null,
    options: ["V", "U", "W", "X", "T"],
    answer: 0,
    explanation:
      "Konversi huruf ke urutan alfabet: A(1), B(2), D(4), G(7), K(11), P(16). Selisih antarsuku bertingkat: +1, +2, +3, +4, +5. Maka selisih berikutnya +6: 16 + 6 = 22, yaitu huruf V."
  },
  {
    id: "TIU-069",
    subtest: "TIU",
    topic: "Deret Bilangan",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "Tentukan dua bilangan berikutnya pada deret: 120, 118, 114, 108, 100, 90, ..., ...",
    table: null,
    options: ["76 dan 62", "78 dan 62", "78 dan 64", "80 dan 66", "78 dan 66"],
    answer: 2,
    explanation:
      "Deret bertingkat menurun dengan selisih: −2, −4, −6, −8, −10 (selisih tingkat kedua konstan −2). Maka dua selisih berikutnya adalah −12 dan −14: 90 − 12 = 78 dan 78 − 14 = 64."
  },
  {
    id: "TIU-070",
    subtest: "TIU",
    topic: "Deret Bilangan",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "Perhatikan deret berikut: 64, 32, 40, 20, 28, 14, 22, ..., ...\nDua bilangan yang tepat untuk melengkapi deret tersebut adalah ...",
    table: null,
    options: ["10 dan 18", "11 dan 18", "12 dan 20", "11 dan 17", "11 dan 19"],
    answer: 4,
    explanation:
      "Pola operasi bergantian: ÷2, +8, ÷2, +8, ÷2, +8. Cek: 64÷2=32, 32+8=40, 40÷2=20, 20+8=28, 28÷2=14, 14+8=22. Maka dua bilangan selanjutnya adalah 22 ÷ 2 = 11 dan 11 + 8 = 19."
  },
  {
    id: "TIU-071",
    subtest: "TIU",
    topic: "Deret Bilangan",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "Tentukan dua bilangan berikutnya pada deret: 7, 10, 9, 15, 13, 20, 19, 25, ..., ...",
    table: null,
    options: ["25 dan 30", "27 dan 30", "27 dan 32", "26 dan 30", "29 dan 30"],
    answer: 1,
    explanation:
      "Deret larik (loncat 1): suku ganjil 7, 9, 13, 19 memiliki selisih bertingkat +2, +4, +6 sehingga berikutnya +8 → 19 + 8 = 27; suku genap 10, 15, 20, 25 memiliki selisih konstan +5 sehingga berikutnya 25 + 5 = 30."
  },
  {
    id: "TIU-072",
    subtest: "TIU",
    topic: "Deret Bilangan",
    paket: 3,
    source: "SKD CPNS 2023",
    question: "Pasangan huruf yang tepat untuk melanjutkan deret AB, DE, HI, MN, ... adalah ...",
    table: null,
    options: ["QR", "RS", "RT", "ST", "TU"],
    answer: 3,
    explanation:
      "Setiap suku terdiri atas dua huruf berurutan. Huruf yang dilewati di antara dua suku bertambah satu setiap langkah: lewati 1 huruf (C), lewati 2 huruf (F, G), lewati 3 huruf (J, K, L), maka berikutnya lewati 4 huruf (O, P, Q, R) sehingga suku selanjutnya adalah ST."
  },
  {
    id: "TIU-073",
    subtest: "TIU",
    topic: "Deret Bilangan",
    paket: 4,
    source: "FR SKD CPNS 2024",
    question: "Bilangan yang tepat untuk melanjutkan deret 2, 3, 6, 10, 17, 28, 46, ... adalah ...",
    table: null,
    options: ["75", "74", "73", "76", "78"],
    answer: 0,
    explanation:
      "Pola variasi Fibonacci di mana setiap suku adalah jumlah dua suku sebelumnya ditambah 1: 2+3+1=6, 3+6+1=10, 6+10+1=17, 10+17+1=28, 17+28+1=46. Maka suku berikutnya adalah 28 + 46 + 1 = 75."
  },
  {
    id: "TIU-074",
    subtest: "TIU",
    topic: "Deret Bilangan",
    paket: 4,
    source: "FR SKD CPNS 2024",
    question: "Tentukan dua bilangan selanjutnya pada deret: 100, 3, 5, 95, 6, 10, 85, 12, 15, 70, ..., ...",
    table: null,
    options: ["18 dan 20", "24 dan 20", "24 dan 25", "20 dan 24", "24 dan 30"],
    answer: 1,
    explanation:
      "Deret larik (loncat 2) memuat tiga sub-deret: posisi 1, 4, 7, 10 yaitu 100, 95, 85, 70 (−5, −10, −15); posisi 2, 5, 8, 11 yaitu 3, 6, 12 (×2) → 12 × 2 = 24; dan posisi 3, 6, 9, 12 yaitu 5, 10, 15 (+5) → 15 + 5 = 20. Jawabannya 24 dan 20."
  },
  {
    id: "TIU-075",
    subtest: "TIU",
    topic: "Deret Bilangan",
    paket: 4,
    source: "SKD CPNS 2021",
    question: "Perhatikan deret berikut: 5, 8, 17, 24, 37, 48, ..., ...\nDua bilangan yang tepat untuk melengkapi deret tersebut adalah ...",
    table: null,
    options: ["63 dan 78", "64 dan 81", "65 dan 80", "65 dan 82", "66 dan 80"],
    answer: 2,
    explanation:
      "Pola kuadrat bergantian (+1 dan −1): 2²+1 = 5, 3²−1 = 8, 4²+1 = 17, 5²−1 = 24, 6²+1 = 37, 7²−1 = 48. Maka dua suku berikutnya adalah 8² + 1 = 65 dan 9² − 1 = 80."
  },
  {
    id: "TIU-076",
    subtest: "TIU",
    topic: "Deret Bilangan",
    paket: 4,
    source: "FR SKD CPNS 2024",
    question: "Tentukan dua huruf berikutnya pada deret: C, G, F, J, I, M, L, P, ..., ...",
    table: null,
    options: ["N dan R", "O dan R", "P dan S", "N dan S", "O dan S"],
    answer: 4,
    explanation:
      "Pola larik (loncat 1): suku ganjil C(3), F(6), I(9), L(12) naik +3 → huruf ke-15 yaitu O; suku genap G(7), J(10), M(13), P(16) naik +3 → huruf ke-19 yaitu S. Secara berurutan juga konsisten mengikuti pola +4, −1. Jawabannya O dan S."
  },

  // =========================================================================
  // TOPIK 3: PERBANDINGAN KUANTITATIF (16 Soal: TIU-077 .. TIU-092, 4 per paket)
  // =========================================================================
  {
    id: "TIU-077",
    subtest: "TIU",
    topic: "Perbandingan Kuantitatif",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Diketahui nilai kuantitas P dan Q pada tabel berikut. Manakah hubungan yang benar antara kuantitas P dan Q?",
    table: {
      headers: ["P", "Q"],
      rows: [["45% dari 8/9", "0,35 + 1/15"]]
    },
    options: [
      "P > Q",
      "P < Q",
      "P = Q",
      "2P = Q",
      "Hubungan P dan Q tidak dapat ditentukan"
    ],
    answer: 1,
    explanation:
      "Hitung P = (45/100) × (8/9) = (9/20) × (8/9) = 8/20 = 2/5 = 24/60. Hitung Q = 0,35 + 1/15 = 7/20 + 1/15 = 21/60 + 4/60 = 25/60. Karena 24/60 < 25/60, maka P < Q."
  },
  {
    id: "TIU-078",
    subtest: "TIU",
    topic: "Perbandingan Kuantitatif",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Diketahui X = 2/3 dari 54 dan Y = 60% dari 80. Hubungan yang paling tepat antara X dan Y adalah ...",
    table: null,
    options: ["X > Y", "X = Y", "3X = 2Y", "4X = 3Y", "2X = 3Y"],
    answer: 3,
    explanation:
      "Hitung masing-masing: X = (2/3) × 54 = 36 dan Y = 0,60 × 80 = 48. Perbandingan X : Y = 36 : 48 = 3 : 4, sehingga berlaku perkalian silang 4X = 3Y (cek: 4 × 36 = 144 dan 3 × 48 = 144)."
  },
  {
    id: "TIU-079",
    subtest: "TIU",
    topic: "Perbandingan Kuantitatif",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Tabel berikut menyajikan data jarak tempuh dan waktu tempuh lima peserta seleksi kesamaptaan. Peserta manakah yang memiliki kecepatan rata-rata paling tinggi?",
    table: {
      headers: ["Peserta", "Jarak Tempuh (m)", "Waktu Tempuh (menit)"],
      rows: [
        ["Andi", "2.400", "12"],
        ["Bima", "2.850", "15"],
        ["Candra", "3.150", "15"],
        ["Deni", "3.690", "18"],
        ["Eka", "2.730", "14"]
      ]
    },
    options: ["Andi", "Bima", "Candra", "Deni", "Eka"],
    answer: 2,
    explanation:
      "Hitung kecepatan (jarak ÷ waktu): Andi = 2.400/12 = 200 m/menit; Bima = 2.850/15 = 190 m/menit; Candra = 3.150/15 = 210 m/menit; Deni = 3.690/18 = 205 m/menit; Eka = 2.730/14 = 195 m/menit. Peserta tercepat adalah Candra (210 m/menit)."
  },
  {
    id: "TIU-080",
    subtest: "TIU",
    topic: "Perbandingan Kuantitatif",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Tabel berikut menunjukkan jumlah penjualan produk (dalam unit) di lima cabang toko pada bulan Januari dan Februari. Cabang manakah yang mengalami persentase kenaikan penjualan terbesar?",
    table: {
      headers: ["Cabang", "Januari (unit)", "Februari (unit)"],
      rows: [
        ["Utara", "200", "245"],
        ["Selatan", "250", "305"],
        ["Timur", "300", "360"],
        ["Barat", "400", "472"],
        ["Pusat", "160", "200"]
      ]
    },
    options: ["Utara", "Selatan", "Timur", "Barat", "Pusat"],
    answer: 4,
    explanation:
      "Hitung persentase kenaikan = (Februari − Januari) / Januari × 100%: Utara = 45/200 = 22,5%; Selatan = 55/250 = 22%; Timur = 60/300 = 20%; Barat = 72/400 = 18%; Pusat = 40/160 = 25%. Jadi cabang Pusat mengalami persentase kenaikan terbesar."
  },
  {
    id: "TIU-081",
    subtest: "TIU",
    topic: "Perbandingan Kuantitatif",
    paket: 2,
    source: "FR SKD CPNS 2024",
    question: "Diketahui bilangan real a dan b memenuhi syarat a > b dan b ≠ 0. Berdasarkan tabel berikut, manakah hubungan yang benar antara kuantitas P dan Q?",
    table: {
      headers: ["P", "Q"],
      rows: [["a × b", "b²"]]
    },
    options: [
      "P > Q",
      "P < Q",
      "P = Q",
      "P = 2Q",
      "Hubungan P dan Q tidak dapat ditentukan"
    ],
    answer: 4,
    explanation:
      "Uji selisih P − Q = ab − b² = b(a − b). Karena a > b, maka (a − b) selalu positif, tetapi tanda b belum diketahui. Jika b > 0 (misal a = 3, b = 2), maka P = 6 > Q = 4. Jika b < 0 (misal a = 1, b = −2), maka P = −2 < Q = 4. Jadi hubungan P dan Q tidak dapat ditentukan."
  },
  {
    id: "TIU-082",
    subtest: "TIU",
    topic: "Perbandingan Kuantitatif",
    paket: 2,
    source: "FR SKD CPNS 2024",
    question: "Diketahui 0 < x < 1. Jika P = x² − x³ dan Q = x³ − x⁴, maka hubungan yang benar antara P dan Q adalah ...",
    table: null,
    options: [
      "P > Q",
      "P < Q",
      "P = Q",
      "P = 2Q",
      "Hubungan P dan Q tidak dapat ditentukan"
    ],
    answer: 0,
    explanation:
      "Faktorkan kedua kuantitas: P = x²(1 − x) dan Q = x³(1 − x). Karena 0 < x < 1, maka (1 − x) > 0 dan x² > x³ > 0. Dengan demikian P = x²(1 − x) selalu lebih besar daripada Q = x³(1 − x), sehingga P > Q."
  },
  {
    id: "TIU-083",
    subtest: "TIU",
    topic: "Perbandingan Kuantitatif",
    paket: 2,
    source: "FR SKD CPNS 2024",
    question: "Lima toko menjual satu set alat tulis kantor merek yang sama dengan harga awal dan diskon berbeda sebagaimana tercantum pada tabel berikut. Toko manakah yang menawarkan harga bayar paling murah setelah diskon?",
    table: {
      headers: ["Toko", "Harga Awal (Rp)", "Diskon"],
      rows: [
        ["Toko A", "240.000", "15%"],
        ["Toko B", "250.000", "20%"],
        ["Toko C", "260.000", "25%"],
        ["Toko D", "220.000", "10%"],
        ["Toko E", "280.000", "30%"]
      ]
    },
    options: ["Toko A", "Toko B", "Toko C", "Toko D", "Toko E"],
    answer: 2,
    explanation:
      "Hitung harga bersih setelah diskon: Toko A = 240.000 × 85% = Rp204.000; Toko B = 250.000 × 80% = Rp200.000; Toko C = 260.000 × 75% = Rp195.000; Toko D = 220.000 × 90% = Rp198.000; Toko E = 280.000 × 70% = Rp196.000. Harga paling murah adalah Toko C (Rp195.000)."
  },
  {
    id: "TIU-084",
    subtest: "TIU",
    topic: "Perbandingan Kuantitatif",
    paket: 2,
    source: "SKD CPNS 2023",
    question: "Tabel berikut menyajikan data produksi gabah (dalam ton) di lima desa selama tiga musim panen. Desa manakah yang memiliki rata-rata produksi tertinggi?",
    table: {
      headers: ["Desa", "Panen I (ton)", "Panen II (ton)", "Panen III (ton)"],
      rows: [
        ["Mekar", "48", "54", "51"],
        ["Sejahtera", "52", "49", "58"],
        ["Makmur", "45", "60", "51"],
        ["Harapan", "55", "50", "57"],
        ["Sentosa", "47", "51", "52"]
      ]
    },
    options: ["Mekar", "Sejahtera", "Makmur", "Harapan", "Sentosa"],
    answer: 3,
    explanation:
      "Karena jumlah musim panen sama (3 kali), cukup bandingkan total atau rata-ratanya: Mekar = 153 (rata-rata 51); Sejahtera = 159 (rata-rata 53); Makmur = 156 (rata-rata 52); Harapan = 162 (rata-rata 54); Sentosa = 150 (rata-rata 50). Desa Harapan tertinggi."
  },
  {
    id: "TIU-085",
    subtest: "TIU",
    topic: "Perbandingan Kuantitatif",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "Sebuah konveksi mampu menjahit 120 kemeja dalam 5 hari dengan 6 penjahit. Berdasarkan informasi tersebut, tentukan hubungan yang benar antara kuantitas P dan Q pada tabel berikut.",
    table: {
      headers: ["P", "Q"],
      rows: [["Jumlah kemeja yang dihasilkan 9 penjahit dalam 4 hari", "150 kemeja"]]
    },
    options: [
      "P > Q",
      "P < Q",
      "P = Q",
      "P = Q + 6",
      "Hubungan P dan Q tidak dapat ditentukan"
    ],
    answer: 1,
    explanation:
      "Kapasitas 1 penjahit per hari = 120 ÷ (5 × 6) = 4 kemeja/penjahit/hari. Maka P = 9 penjahit × 4 hari × 4 kemeja = 144 kemeja. Karena Q = 150 kemeja dan 144 < 150, maka P < Q."
  },
  {
    id: "TIU-086",
    subtest: "TIU",
    topic: "Perbandingan Kuantitatif",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "Diketahui x dan y adalah bilangan bulat positif yang memenuhi 3x + 2y = 29 dan x − y = 3. Hubungan yang tepat antara x dan y adalah ...",
    table: null,
    options: ["x < y", "x = y", "4x = 7y", "2x = 3y", "3x = 5y"],
    answer: 2,
    explanation:
      "Dari x − y = 3 diperoleh x = y + 3. Substitusikan ke persamaan pertama: 3(y + 3) + 2y = 29 → 5y + 9 = 29 → 5y = 20 → y = 4, sehingga x = 7. Perbandingan x : y = 7 : 4, maka 4x = 7y (cek: 4 × 7 = 28 = 7 × 4)."
  },
  {
    id: "TIU-087",
    subtest: "TIU",
    topic: "Perbandingan Kuantitatif",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "Tabel berikut menunjukkan jumlah botol yang diproduksi dan lama waktu operasional lima mesin di sebuah pabrik minuman. Mesin manakah yang memiliki tingkat produktivitas (botol per jam) paling tinggi?",
    table: {
      headers: ["Mesin", "Jumlah Produksi (botol)", "Waktu Operasi (jam)"],
      rows: [
        ["Mesin P", "1.440", "6"],
        ["Mesin Q", "1.800", "8"],
        ["Mesin R", "1.175", "5"],
        ["Mesin S", "2.070", "9"],
        ["Mesin T", "1.624", "7"]
      ]
    },
    options: ["Mesin P", "Mesin Q", "Mesin R", "Mesin S", "Mesin T"],
    answer: 0,
    explanation:
      "Hitung produktivitas (produksi ÷ waktu): Mesin P = 1.440/6 = 240 botol/jam; Mesin Q = 1.800/8 = 225 botol/jam; Mesin R = 1.175/5 = 235 botol/jam; Mesin S = 2.070/9 = 230 botol/jam; Mesin T = 1.624/7 = 232 botol/jam. Mesin P memiliki produktivitas tertinggi."
  },
  {
    id: "TIU-088",
    subtest: "TIU",
    topic: "Perbandingan Kuantitatif",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "Tabel berikut memuat skor tes TWK, TIU, dan TKP lima peserta simulasi SKD CPNS. Peserta yang lulus ambang batas (TWK ≥ 65, TIU ≥ 80, TKP ≥ 166) dengan total skor tertinggi adalah ...",
    table: {
      headers: ["Peserta", "TWK", "TIU", "TKP"],
      rows: [
        ["Fajar", "60", "165", "200"],
        ["Gita", "95", "130", "185"],
        ["Hendra", "110", "75", "210"],
        ["Indah", "90", "135", "192"],
        ["Joko", "115", "145", "162"]
      ]
    },
    options: ["Fajar", "Gita", "Hendra", "Indah", "Joko"],
    answer: 3,
    explanation:
      "Periksa kelulusan ambang batas terlebih dahulu: Fajar gagal di TWK (60 < 65), Hendra gagal di TIU (75 < 80), dan Joko gagal di TKP (162 < 166). Peserta yang lulus seluruh ambang batas hanya Gita (95 + 130 + 185 = 410) dan Indah (90 + 135 + 192 = 417). Jadi total skor tertinggi yang lulus adalah Indah."
  },
  {
    id: "TIU-089",
    subtest: "TIU",
    topic: "Perbandingan Kuantitatif",
    paket: 4,
    source: "FR SKD CPNS 2024",
    question: "Diketahui x² = 16 dan y² = 25. Berdasarkan tabel berikut, manakah hubungan yang benar antara kuantitas P dan Q?",
    table: {
      headers: ["P", "Q"],
      rows: [["x + y", "1"]]
    },
    options: [
      "P > Q",
      "P < Q",
      "P = Q",
      "P = 9Q",
      "Hubungan P dan Q tidak dapat ditentukan"
    ],
    answer: 4,
    explanation:
      "Dari x² = 16 diperoleh x = 4 atau x = −4, dan dari y² = 25 diperoleh y = 5 atau y = −5. Nilai P = x + y dapat bernilai 9 (P > Q), 1 (P = Q), −1 (P < Q), atau −9 (P < Q). Karena tidak tunggal, hubungan P dan Q tidak dapat ditentukan."
  },
  {
    id: "TIU-090",
    subtest: "TIU",
    topic: "Perbandingan Kuantitatif",
    paket: 4,
    source: "SKD CPNS 2023",
    question: "Diketahui kuantitas P dan Q sebagaimana tercantum pada tabel berikut. Manakah hubungan yang benar antara P dan Q?",
    table: {
      headers: ["P", "Q"],
      rows: [["(1 − 1/2) × (1 − 1/3) × (1 − 1/4) × (1 − 1/5)", "1/4 − 0,05"]]
    },
    options: [
      "P > Q",
      "P < Q",
      "P = Q",
      "2P = Q",
      "Hubungan P dan Q tidak dapat ditentukan"
    ],
    answer: 2,
    explanation:
      "Sederhanakan P = (1/2) × (2/3) × (3/4) × (4/5) = 1/5 = 0,20. Hitung Q = 1/4 − 0,05 = 0,25 − 0,05 = 0,20. Karena nilai keduanya sama-sama 0,20, maka P = Q."
  },
  {
    id: "TIU-091",
    subtest: "TIU",
    topic: "Perbandingan Kuantitatif",
    paket: 4,
    source: "FR SKD CPNS 2024",
    question: "Tabel berikut menunjukkan pagu anggaran dan realisasi belanja (dalam juta rupiah) lima unit kerja pada triwulan III. Unit kerja manakah yang memiliki persentase serapan anggaran paling tinggi?",
    table: {
      headers: ["Unit Kerja", "Pagu Anggaran (Rp juta)", "Realisasi (Rp juta)"],
      rows: [
        ["Bidang A", "400", "336"],
        ["Bidang B", "500", "430"],
        ["Bidang C", "250", "205"],
        ["Bidang D", "300", "255"],
        ["Bidang E", "600", "498"]
      ]
    },
    options: ["Bidang A", "Bidang B", "Bidang C", "Bidang D", "Bidang E"],
    answer: 1,
    explanation:
      "Hitung persentase serapan (realisasi ÷ pagu × 100%): Bidang A = 336/400 = 84%; Bidang B = 430/500 = 86%; Bidang C = 205/250 = 82%; Bidang D = 255/300 = 85%; Bidang E = 498/600 = 83%. Persentase serapan tertinggi adalah Bidang B (86%)."
  },
  {
    id: "TIU-092",
    subtest: "TIU",
    topic: "Perbandingan Kuantitatif",
    paket: 4,
    source: "SKD CPNS 2023",
    question: "Tabel berikut mencatat jarak tempuh dan pemakaian bahan bakar lima kendaraan operasional dinas. Kendaraan manakah yang paling hemat bahan bakar (jarak tempuh per liter tertinggi)?",
    table: {
      headers: ["Kendaraan", "Jarak Tempuh (km)", "Konsumsi BBM (liter)"],
      rows: [
        ["Mobil K", "336", "24"],
        ["Mobil L", "273", "21"],
        ["Mobil M", "405", "30"],
        ["Mobil N", "352", "22"],
        ["Mobil O", "375", "25"]
      ]
    },
    options: ["Mobil K", "Mobil L", "Mobil M", "Mobil N", "Mobil O"],
    answer: 3,
    explanation:
      "Hitung rasio jarak per liter: Mobil K = 336/24 = 14 km/L; Mobil L = 273/21 = 13 km/L; Mobil M = 405/30 = 13,5 km/L; Mobil N = 352/22 = 16 km/L; Mobil O = 375/25 = 15 km/L. Kendaraan paling hemat adalah Mobil N (16 km/L)."
  },

  // =========================================================================
  // TOPIK 4: SOAL CERITA NUMERIK (16 Soal: TIU-093 .. TIU-108, 4 per paket)
  // =========================================================================
  {
    id: "TIU-093",
    subtest: "TIU",
    topic: "Soal Cerita Numerik",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Suatu proyek perbaikan gedung direncanakan selesai dalam waktu 40 hari oleh 24 pekerja. Setelah proyek berjalan selama 10 hari, pekerjaan terpaksa dihentikan selama 6 hari karena kendala pasokan material. Agar proyek tetap selesai tepat waktu sesuai rencana awal, banyak pekerja tambahan yang diperlukan adalah ...",
    table: null,
    options: ["6 orang", "8 orang", "10 orang", "12 orang", "30 orang"],
    answer: 0,
    explanation:
      "Total beban kerja = 40 × 24 = 960 orang-hari. Setelah 10 hari tersisa beban 30 × 24 = 720 orang-hari. Sisa waktu efektif = 40 − 10 − 6 = 24 hari. Jumlah pekerja yang dibutuhkan = 720 ÷ 24 = 30 orang, sehingga pekerja tambahan yang diperlukan adalah 30 − 24 = 6 orang."
  },
  {
    id: "TIU-094",
    subtest: "TIU",
    topic: "Soal Cerita Numerik",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Jarak antara Kota P dan Kota Q adalah 255 km. Pak Arif berangkat dari Kota P menuju Kota Q pukul 07.00 dengan kecepatan rata-rata 60 km/jam. Pukul 07.30, Pak Budi berangkat dari Kota Q menuju Kota P melalui rute yang sama dengan kecepatan rata-rata 90 km/jam. Pada pukul berapakah keduanya akan berpapasan?",
    table: null,
    options: ["Pukul 08.45", "Pukul 09.00", "Pukul 09.15", "Pukul 09.30", "Pukul 09.45"],
    answer: 1,
    explanation:
      "Selama 30 menit (0,5 jam) sebelum Pak Budi berangkat, Pak Arif telah menempuh 60 × 0,5 = 30 km. Sisa jarak pada pukul 07.30 adalah 255 − 30 = 225 km. Waktu berpapasan dihitung dari pukul 07.30 adalah 225 ÷ (60 + 90) = 225 ÷ 150 = 1,5 jam (1 jam 30 menit). Jadi keduanya berpapasan pada pukul 07.30 + 1 jam 30 menit = pukul 09.00."
  },
  {
    id: "TIU-095",
    subtest: "TIU",
    topic: "Soal Cerita Numerik",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Sebuah toko elektronik memberikan diskon ganda sebesar 20% + 10% untuk sebuah printer. Jika Ibu Rina membayar sebesar Rp1.440.000,00 setelah mendapat diskon ganda tersebut, berapakah harga printer sebelum diskon?",
    table: null,
    options: [
      "Rp1.800.000,00",
      "Rp1.872.000,00",
      "Rp1.920.000,00",
      "Rp1.960.000,00",
      "Rp2.000.000,00"
    ],
    answer: 4,
    explanation:
      "Diskon ganda 20% + 10% bukan berarti 30%, melainkan bertingkat: harga bayar = (1 − 0,20) × (1 − 0,10) × H = 0,80 × 0,90 × H = 0,72H. Karena 0,72H = Rp1.440.000,00, maka harga awal H = 1.440.000 ÷ 0,72 = Rp2.000.000,00."
  },
  {
    id: "TIU-096",
    subtest: "TIU",
    topic: "Soal Cerita Numerik",
    paket: 1,
    source: "FR SKD CPNS 2024",
    question: "Rata-rata nilai ujian matematika di sebuah kelas yang terdiri atas 30 siswa adalah 78. Jika nilai rata-rata siswa laki-laki adalah 75 dan nilai rata-rata siswa perempuan adalah 80, berapakah banyak siswa perempuan di kelas tersebut?",
    table: null,
    options: ["18 siswa", "16 siswa", "15 siswa", "14 siswa", "12 siswa"],
    answer: 0,
    explanation:
      "Misalkan banyak siswa perempuan = P, maka siswa laki-laki = 30 − P. Menggunakan rumus rata-rata gabungan: 75(30 − P) + 80P = 78 × 30 → 2.250 + 5P = 2.340 → 5P = 90 → P = 18 siswa."
  },
  {
    id: "TIU-097",
    subtest: "TIU",
    topic: "Soal Cerita Numerik",
    paket: 2,
    source: "FR SKD CPNS 2024",
    question: "Mesin cetak A mampu menyelesaikan suatu pesanan buku dalam waktu 12 jam, sedangkan mesin cetak B mampu menyelesaikan pesanan yang sama dalam waktu 20 jam. Jika kedua mesin dijalankan bersama-sama sejak awal, berapa lama waktu yang dibutuhkan untuk menyelesaikan pesanan tersebut?",
    table: null,
    options: [
      "6 jam 45 menit",
      "7 jam 15 menit",
      "7 jam 20 menit",
      "7 jam 30 menit",
      "8 jam 00 menit"
    ],
    answer: 3,
    explanation:
      "Gunakan rumus pekerjaan bersama: 1/t = 1/t₁ + 1/t₂ = 1/12 + 1/20 = 5/60 + 3/60 = 8/60 = 2/15. Maka t = 15/2 = 7,5 jam, yaitu 7 jam 30 menit."
  },
  {
    id: "TIU-098",
    subtest: "TIU",
    topic: "Soal Cerita Numerik",
    paket: 2,
    source: "FR SKD CPNS 2024",
    question: "Sebuah truk berangkat dari Gudang X pukul 08.00 dengan kecepatan rata-rata 50 km/jam. Pukul 08.45, sebuah mobil boks menyusul dari tempat yang sama melalui rute yang sama dengan kecepatan rata-rata 75 km/jam. Pada pukul berapakah mobil boks dapat menyusul truk tersebut?",
    table: null,
    options: ["Pukul 10.00", "Pukul 10.15", "Pukul 10.30", "Pukul 10.45", "Pukul 11.00"],
    answer: 1,
    explanation:
      "Selisih waktu berangkat = 45 menit = 0,75 jam. Selama 0,75 jam, truk sudah menempuh jarak 50 × 0,75 = 37,5 km. Waktu menyusul = jarak selisih ÷ selisih kecepatan = 37,5 ÷ (75 − 50) = 37,5 ÷ 25 = 1,5 jam (1 jam 30 menit). Jadi mobil boks menyusul pada pukul 08.45 + 1 jam 30 menit = pukul 10.15."
  },
  {
    id: "TIU-099",
    subtest: "TIU",
    topic: "Soal Cerita Numerik",
    paket: 2,
    source: "SKD CPNS 2023",
    question: "Seorang pedagang buah membeli 40 kg jeruk dengan harga total Rp600.000,00. Sebanyak 30 kg jeruk berkualitas baik dijual dengan harga Rp20.000,00 per kg, 6 kg jeruk berukuran kecil dijual dengan harga Rp15.000,00 per kg, dan sisanya busuk sehingga tidak dapat dijual. Persentase keuntungan yang diperoleh pedagang tersebut adalah ...",
    table: null,
    options: ["10%", "12%", "12,5%", "14%", "15%"],
    answer: 4,
    explanation:
      "Total pendapatan = (30 × Rp20.000) + (6 × Rp15.000) = Rp600.000 + Rp90.000 = Rp690.000. Keuntungan = Rp690.000 − Rp600.000 = Rp90.000. Persentase untung = (90.000 / 600.000) × 100% = 15%."
  },
  {
    id: "TIU-100",
    subtest: "TIU",
    topic: "Soal Cerita Numerik",
    paket: 2,
    source: "FR SKD CPNS 2024",
    question: "Enam tahun yang lalu, perbandingan umur Ayah dan umur Dika adalah 5 : 1. Empat tahun yang akan datang, perbandingan umur Ayah dan umur Dika menjadi 3 : 1. Berapakah jumlah umur Ayah dan Dika saat ini?",
    table: null,
    options: ["68 tahun", "72 tahun", "74 tahun", "76 tahun", "80 tahun"],
    answer: 1,
    explanation:
      "Misalkan umur 6 tahun lalu adalah Ayah = 5k dan Dika = k. Maka umur 4 tahun lagi (selisih 10 tahun dari 6 tahun lalu) adalah Ayah = 5k + 10 dan Dika = k + 10. Diperoleh (5k + 10)/(k + 10) = 3/1 → 5k + 10 = 3k + 30 → 2k = 20 → k = 10. Umur saat ini: Ayah = 5(10) + 6 = 56 tahun dan Dika = 10 + 6 = 16 tahun. Jumlah umur saat ini = 56 + 16 = 72 tahun."
  },
  {
    id: "TIU-101",
    subtest: "TIU",
    topic: "Soal Cerita Numerik",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "Sebuah peta dibuat dengan skala 1 : 500.000. Pada peta tersebut, jarak Kota M ke Kota N adalah 35 cm. Jika sebuah bus berangkat dari Kota M ke Kota N dengan kecepatan rata-rata 70 km/jam dan beristirahat sekali selama 15 menit, berapa lama total waktu perjalanan bus tersebut?",
    table: null,
    options: [
      "2 jam 15 menit",
      "2 jam 30 menit",
      "2 jam 45 menit",
      "3 jam 00 menit",
      "3 jam 15 menit"
    ],
    answer: 2,
    explanation:
      "Dengan perbandingan senilai skala, jarak sebenarnya = 35 cm × 500.000 = 17.500.000 cm = 175 km. Waktu tempuh berkendara = 175 ÷ 70 = 2,5 jam = 2 jam 30 menit. Ditambah istirahat 15 menit, total waktu perjalanan menjadi 2 jam 45 menit."
  },
  {
    id: "TIU-102",
    subtest: "TIU",
    topic: "Soal Cerita Numerik",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "Seseorang mengendarai mobil dari Kota A ke Kota B dengan kecepatan rata-rata 60 km/jam, kemudian pulang kembali dari Kota B ke Kota A melalui rute yang sama dengan kecepatan rata-rata 40 km/jam. Berapakah kecepatan rata-rata mobil untuk seluruh perjalanan pergi dan pulang tersebut?",
    table: null,
    options: ["50 km/jam", "52 km/jam", "46 km/jam", "45 km/jam", "48 km/jam"],
    answer: 4,
    explanation:
      "Untuk jarak pergi dan pulang yang sama, kecepatan rata-rata menggunakan rata-rata harmonik: v = (2 × v₁ × v₂) / (v₁ + v₂) = (2 × 60 × 40) / (60 + 40) = 4.800 / 100 = 48 km/jam."
  },
  {
    id: "TIU-103",
    subtest: "TIU",
    topic: "Soal Cerita Numerik",
    paket: 3,
    source: "SKD CPNS 2023",
    question: "Pak Hendra menabung di sebuah bank sebesar Rp12.000.000,00 dengan suku bunga tunggal 9% per tahun. Setelah beberapa bulan, jumlah tabungan Pak Hendra menjadi Rp12.720.000,00. Berapa bulan lama Pak Hendra menabung?",
    table: null,
    options: ["8 bulan", "9 bulan", "10 bulan", "11 bulan", "12 bulan"],
    answer: 0,
    explanation:
      "Bunga yang diperoleh = Rp12.720.000 − Rp12.000.000 = Rp720.000. Bunga per tahun = 9% × Rp12.000.000 = Rp1.080.000, sehingga bunga per bulan = Rp1.080.000 ÷ 12 = Rp90.000. Lama menabung = Rp720.000 ÷ Rp90.000 = 8 bulan."
  },
  {
    id: "TIU-104",
    subtest: "TIU",
    topic: "Soal Cerita Numerik",
    paket: 3,
    source: "FR SKD CPNS 2024",
    question: "Dari 45 pegawai di suatu instansi yang disurvei mengenai hobi olahraga, tercatat 26 orang gemar bulu tangkis, 22 orang gemar renang, dan 7 orang tidak gemar keduanya. Berapa banyak pegawai yang hanya gemar bulu tangkis?",
    table: null,
    options: ["10 orang", "12 orang", "14 orang", "15 orang", "16 orang"],
    answer: 4,
    explanation:
      "Banyak pegawai yang gemar minimal satu cabang olahraga = 45 − 7 = 38 orang. Yang gemar keduanya = 26 + 22 − 38 = 10 orang. Maka pegawai yang hanya gemar bulu tangkis = 26 − 10 = 16 orang."
  },
  {
    id: "TIU-105",
    subtest: "TIU",
    topic: "Soal Cerita Numerik",
    paket: 4,
    source: "FR SKD CPNS 2024",
    question: "Persediaan pakan ternak di sebuah peternakan cukup untuk memberi makan 48 ekor sapi selama 25 hari. Setelah 5 hari berlalu, peternak membeli lagi 12 ekor sapi baru. Berapa hari lagi sisa pakan tersebut akan habis?",
    table: null,
    options: ["12 hari", "14 hari", "15 hari", "16 hari", "18 hari"],
    answer: 3,
    explanation:
      "Setelah 5 hari berlalu, sisa pakan cukup untuk 48 sapi selama 25 − 5 = 20 hari (total 48 × 20 = 960 sapi-hari). Karena jumlah sapi bertambah menjadi 48 + 12 = 60 ekor, maka berdasarkan perbandingan berbalik nilai, sisa pakan habis dalam 960 ÷ 60 = 16 hari."
  },
  {
    id: "TIU-106",
    subtest: "TIU",
    topic: "Soal Cerita Numerik",
    paket: 4,
    source: "FR SKD CPNS 2024",
    question: "Andi dapat mengecat sebuah rumah dalam 10 hari, sedangkan Budi dapat menyelesaikan pekerjaan yang sama dalam 15 hari. Jika keduanya bekerja bersama selama 4 hari, lalu Andi berhenti dan sisa pekerjaan diselesaikan oleh Budi seorang diri, berapa hari lagi Budi membutuhkan waktu untuk menyelesaikan sisanya?",
    table: null,
    options: ["5 hari", "4 hari", "6 hari", "7 hari", "9 hari"],
    answer: 0,
    explanation:
      "Laju kerja bersama = 1/10 + 1/15 = 3/30 + 2/30 = 5/30 = 1/6 pekerjaan per hari. Dalam 4 hari bersama terselesaikan 4 × 1/6 = 2/3 bagian, sehingga tersisa 1/3 bagian. Waktu yang dibutuhkan Budi seorang diri = (1/3) ÷ (1/15) = 5 hari."
  },
  {
    id: "TIU-107",
    subtest: "TIU",
    topic: "Soal Cerita Numerik",
    paket: 4,
    source: "SKD CPNS 2021",
    question: "Seorang pedagang membeli 5 karung beras dengan berat bruto 50 kg per karung dan tara 2%. Jika harga beli seluruh beras tersebut adalah Rp3.430.000,00, berapakah harga beli bersih per kilogram beras (neto)?",
    table: null,
    options: [
      "Rp13.400,00",
      "Rp13.720,00",
      "Rp13.800,00",
      "Rp14.000,00",
      "Rp14.250,00"
    ],
    answer: 3,
    explanation:
      "Total berat bruto = 5 × 50 kg = 250 kg. Total tara = 2% × 250 kg = 5 kg. Maka total berat neto = 250 − 5 = 245 kg. Harga beli bersih per kg neto = Rp3.430.000 ÷ 245 = Rp14.000,00."
  },
  {
    id: "TIU-108",
    subtest: "TIU",
    topic: "Soal Cerita Numerik",
    paket: 4,
    source: "FR SKD CPNS 2024",
    question: "Dari 8 calon panitia yang terdiri atas 5 pegawai pria dan 3 pegawai wanita, akan dipilih 3 orang secara acak untuk menjadi tim inti. Berapakah peluang terpilihnya tim inti yang terdiri atas 2 pria dan 1 wanita?",
    table: null,
    options: ["15/28", "15/56", "5/14", "9/28", "3/7"],
    answer: 0,
    explanation:
      "Banyak cara memilih 3 orang dari 8 orang adalah C(8,3) = (8×7×6)/(3×2×1) = 56. Banyak cara memilih 2 pria dari 5 pria dan 1 wanita dari 3 wanita adalah C(5,2) × C(3,1) = 10 × 3 = 30. Peluangnya adalah 30/56 = 15/28."
  }
]);
