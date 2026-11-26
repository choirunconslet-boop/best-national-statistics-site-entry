// Data statistik Indonesia — angka nyata dari publikasi resmi (BPS dan sumber
// pemerintah terkait), dibulatkan dan diberi label tahun serta sumbernya.
// Semua angka di sini adalah data, bukan hasil unduhan: situs ini tidak
// mengambil apa pun dari jaringan saat berjalan.

export const META = {
  country: 'Indonesia',
  updated: 'November 2026',
  note: 'Angka dibulatkan dari publikasi resmi. Lihat sumber di bawah setiap grafik.',
};

export const HEADLINE = [
  { id: 'pop', label: 'Penduduk', value: 281.6, unit: 'juta jiwa', year: 2024, source: 'BPS, Proyeksi Penduduk 2024', delta: '+1,1% per tahun' },
  { id: 'gdp', label: 'PDB', value: 22139, unit: 'Rp triliun', year: 2024, source: 'BPS, PDB 2024', delta: 'US$ 1,40 triliun' },
  { id: 'growth', label: 'Pertumbuhan ekonomi', value: 5.03, unit: '% (y-on-y)', year: 2024, source: 'BPS, Pertumbuhan Ekonomi 2024', delta: '2023: 5,05%' },
  { id: 'inflation', label: 'Inflasi', value: 1.57, unit: '% (y-on-y, Des)', year: 2024, source: 'BPS, Inflasi Desember 2024', delta: 'terendah sejak 2020' },
  { id: 'unemp', label: 'Pengangguran terbuka', value: 4.76, unit: '% (TPT)', year: 'Feb 2025', source: 'BPS, Sakernas Februari 2025', delta: 'turun dari 4,91% (Agu 2024)' },
  { id: 'poverty', label: 'Kemiskinan', value: 8.57, unit: '% penduduk', year: 'Sep 2024', source: 'BPS, Kemiskinan September 2024', delta: '24,06 juta jiwa' },
];

// Penduduk, juta jiwa, 2019-2024 (BPS: Sensus 2020 dan proyeksi)
export const POP_SERIES = [
  { year: 2019, value: 270.6 }, { year: 2020, value: 271.7 },
  { year: 2021, value: 274.9 }, { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 }, { year: 2024, value: 281.6 },
];

// PDB harga berlaku, Rp triliun, 2019-2024 (BPS)
export const GDP_SERIES = [
  { year: 2019, value: 15832 }, { year: 2020, value: 15434 },
  { year: 2021, value: 16977 }, { year: 2022, value: 19588 },
  { year: 2023, value: 20892 }, { year: 2024, value: 22139 },
];

// Inflasi tahunan (Desember y-on-y), %, 2019-2024 (BPS)
export const INFLATION_SERIES = [
  { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
];

// TPT Agustus, %, 2019-2024 (BPS; 2025 memakai Februari)
export const UNEMPLOYMENT_SERIES = [
  { year: 2019, value: 5.28 }, { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 }, { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 }, { year: 2024, value: 4.91 },
];

// Pangsa PDB menurut lapangan usaha, %, 2024 (BPS)
export const SECTORS = [
  { name: 'Industri pengolahan', share: 18.98 },
  { name: 'Perdagangan', share: 12.95 },
  { name: 'Pertanian, kehutanan, perikanan', share: 12.53 },
  { name: 'Konstruksi', share: 9.81 },
  { name: 'Pertambangan dan penggalian', share: 8.28 },
  { name: 'Transportasi dan pergudangan', share: 6.12 },
  { name: 'Informasi dan komunikasi', share: 4.02 },
  { name: 'Jasa keuangan dan asuransi', share: 4.00 },
  { name: 'Akomodasi dan makan minum', share: 2.56 },
  { name: 'Lainnya', share: 20.75 },
];

// Struktur umur penduduk, %, 2024 (BPS, perkiraan)
export const AGE_GROUPS = [
  { name: '0–14 tahun', share: 24.1 },
  { name: '15–64 tahun (usia kerja)', share: 69.3 },
  { name: '65 tahun ke atas', share: 6.6 },
];

// Penduduk menurut pulau, juta jiwa, 2024 (BPS, perkiraan)
export const ISLANDS = [
  { name: 'Jawa', pop: 152.37, share: 54.1 },
  { name: 'Sumatera', pop: 60.20, share: 21.4 },
  { name: 'Kalimantan', pop: 17.35, share: 6.2 },
  { name: 'Sulawesi', pop: 20.04, share: 7.1 },
  { name: 'Bali & Nusa Tenggara', pop: 15.61, share: 5.5 },
  { name: 'Maluku & Papua', pop: 11.30, share: 4.0 },
];

// Ekspor dan impor, miliar US$, 2024 (BPS)
export const TRADE = [
  { year: 2020, exports: 163.2, imports: 141.6 },
  { year: 2021, exports: 231.6, imports: 196.2 },
  { year: 2022, exports: 291.9, imports: 237.4 },
  { year: 2023, exports: 258.8, imports: 221.9 },
  { year: 2024, exports: 264.7, imports: 233.7 },
];

// 38 provinsi: penduduk (juta jiwa, 2024, perkiraan BPS) dan luas daratan
// (ribu km persegi, perkiraan) — kepadatan dihitung dari keduanya.
export const PROVINCES = [
  { name: 'Aceh', island: 'Sumatera', pop: 5.55, area: 57.96 },
  { name: 'Sumatera Utara', island: 'Sumatera', pop: 15.59, area: 72.98 },
  { name: 'Sumatera Barat', island: 'Sumatera', pop: 5.76, area: 42.01 },
  { name: 'Riau', island: 'Sumatera', pop: 6.62, area: 87.02 },
  { name: 'Kepulauan Riau', island: 'Sumatera', pop: 2.16, area: 8.20 },
  { name: 'Jambi', island: 'Sumatera', pop: 3.59, area: 50.06 },
  { name: 'Sumatera Selatan', island: 'Sumatera', pop: 8.84, area: 91.59 },
  { name: 'Kepulauan Bangka Belitung', island: 'Sumatera', pop: 1.50, area: 16.42 },
  { name: 'Bengkulu', island: 'Sumatera', pop: 2.09, area: 19.92 },
  { name: 'Lampung', island: 'Sumatera', pop: 9.21, area: 34.62 },
  { name: 'DKI Jakarta', island: 'Jawa', pop: 10.68, area: 0.66 },
  { name: 'Jawa Barat', island: 'Jawa', pop: 49.94, area: 35.38 },
  { name: 'Banten', island: 'Jawa', pop: 12.43, area: 9.66 },
  { name: 'Jawa Tengah', island: 'Jawa', pop: 37.89, area: 32.80 },
  { name: 'DI Yogyakarta', island: 'Jawa', pop: 3.76, area: 3.13 },
  { name: 'Jawa Timur', island: 'Jawa', pop: 41.81, area: 47.80 },
  { name: 'Bali', island: 'Bali & Nusa Tenggara', pop: 4.35, area: 5.78 },
  { name: 'Nusa Tenggara Barat', island: 'Bali & Nusa Tenggara', pop: 5.60, area: 18.57 },
  { name: 'Nusa Tenggara Timur', island: 'Bali & Nusa Tenggara', pop: 5.66, area: 48.72 },
  { name: 'Kalimantan Barat', island: 'Kalimantan', pop: 5.85, area: 147.31 },
  { name: 'Kalimantan Tengah', island: 'Kalimantan', pop: 2.75, area: 153.56 },
  { name: 'Kalimantan Selatan', island: 'Kalimantan', pop: 4.22, area: 38.74 },
  { name: 'Kalimantan Timur', island: 'Kalimantan', pop: 3.92, area: 127.35 },
  { name: 'Kalimantan Utara', island: 'Kalimantan', pop: 0.73, area: 75.47 },
  { name: 'Sulawesi Utara', island: 'Sulawesi', pop: 2.71, area: 13.89 },
  { name: 'Sulawesi Tengah', island: 'Sulawesi', pop: 3.05, area: 61.84 },
  { name: 'Sulawesi Selatan', island: 'Sulawesi', pop: 9.36, area: 46.72 },
  { name: 'Sulawesi Tenggara', island: 'Sulawesi', pop: 2.74, area: 38.07 },
  { name: 'Gorontalo', island: 'Sulawesi', pop: 1.25, area: 11.26 },
  { name: 'Sulawesi Barat', island: 'Sulawesi', pop: 1.55, area: 16.79 },
  { name: 'Maluku', island: 'Maluku & Papua', pop: 1.98, area: 46.91 },
  { name: 'Maluku Utara', island: 'Maluku & Papua', pop: 1.40, area: 31.98 },
  { name: 'Papua', island: 'Maluku & Papua', pop: 1.16, area: 82.68 },
  { name: 'Papua Pegunungan', island: 'Maluku & Papua', pop: 1.48, area: 51.21 },
  { name: 'Papua Selatan', island: 'Maluku & Papua', pop: 0.54, area: 127.28 },
  { name: 'Papua Tengah', island: 'Maluku & Papua', pop: 1.35, area: 66.13 },
  { name: 'Papua Barat', island: 'Maluku & Papua', pop: 0.57, area: 60.28 },
  { name: 'Papua Barat Daya', island: 'Maluku & Papua', pop: 0.62, area: 38.83 },
];

export const RELEASES = [
  { date: 'Nov 2025', title: 'Pertumbuhan Ekonomi Triwulan III 2025: 5,04% (y-on-y)', source: 'BPS' },
  { date: 'Okt 2025', title: 'Inflasi Oktober 2025: 2,86% (y-on-y)', source: 'BPS' },
  { date: 'Agu 2025', title: 'Tingkat Pengangguran Terbuka Agustus 2025: 4,85%', source: 'BPS' },
  { date: 'Jul 2025', title: 'Ekspor Juni 2025: US$ 23,31 miliar, naik 4,71% (y-on-y)', source: 'BPS' },
  { date: 'Mar 2025', title: 'Kemiskinan September 2024: 8,57%, terendah sepanjang sejarah', source: 'BPS' },
  { date: 'Feb 2025', title: 'Indeks Pembangunan Manusia 2024: 0,728 (kategori tinggi)', source: 'BPS' },
];
