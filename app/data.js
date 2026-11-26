// ARUNIKA — satu-satunya sumber angka situs ini.
// Setiap angka wajib punya source + year. Jangan tambah angka tanpa sumber.
export const DATA = {
  meta: {
    site: "ARUNIKA — Statistik Indonesia",
    updated: "26 November 2026",
    note: "Situs independen — bukan situs resmi BPS; angka dari sumber publik."
  },
  years: [2020, 2021, 2022, 2023, 2024, 2025],

  headlines: [
    { id: "population", label: "Populasi", value: 285.7, unit: "juta jiwa", display: "285,7", suffix: "juta", note: "Peringkat #4 dunia", source: "World Bank WDI", year: 2025 },
    { id: "gdp-nominal", label: "PDB nominal", value: 1.45, unit: "triliun US$", display: "US$1,45", suffix: "triliun", note: "Peringkat #17 dunia", source: "IMF WEO", year: 2025 },
    { id: "gdp-ppp", label: "PDB PPP", value: 5.05, unit: "triliun US$", display: "US$5,05", suffix: "triliun", note: "Peringkat #7 dunia", source: "IMF WEO", year: 2025 },
    { id: "gdp-pc-nominal", label: "PDB per kapita nominal", value: 5060, unit: "US$", display: "US$5.060", suffix: "", note: "Per orang, per tahun", source: "IMF WEO", year: 2025 },
    { id: "gdp-pc-ppp", label: "PDB per kapita PPP", value: 17660, unit: "US$", display: "US$17.660", suffix: "", note: "Per orang, per tahun", source: "World Bank", year: 2025 },
    { id: "gdp-growth", label: "Pertumbuhan PDB", value: 5.1, unit: "%", display: "5,1", suffix: "%", note: "Tahun ke tahun (yoy)", source: "BPS / IMF", year: 2025 },
    { id: "inflation", label: "Inflasi CPI", value: 1.9, unit: "%", display: "1,9", suffix: "%", note: "Rata-rata tahunan", source: "World Bank WDI", year: 2025 },
    { id: "unemployment", label: "Pengangguran terbuka", value: 4.85, unit: "%", display: "4,85", suffix: "%", note: "Agustus 2025", source: "BPS", year: 2025 }
  ],

  series: {
    gdpGrowth: {
      label: "Pertumbuhan PDB",
      unit: "% yoy",
      source: "BPS / IMF",
      years: [2020, 2021, 2022, 2023, 2024, 2025],
      values: [-2.1, 3.7, 5.3, 5.0, 5.0, 5.1]
    },
    inflation: {
      label: "Inflasi CPI",
      unit: "% rata-rata tahunan",
      source: "World Bank WDI",
      years: [2020, 2021, 2022, 2023, 2024, 2025],
      values: [1.9, 1.6, 4.2, 3.7, 2.2, 1.9]
    },
    population: {
      label: "Populasi",
      unit: "juta jiwa",
      source: "World Bank WDI",
      years: [2020, 2021, 2022, 2023, 2024, 2025],
      values: [274.8, 276.8, 278.8, 281.2, 283.5, 285.7]
    },
    poverty: {
      label: "Tingkat kemiskinan",
      unit: "% (September)",
      source: "BPS",
      years: [2020, 2021, 2022, 2023, 2024, 2025],
      values: [10.19, 9.71, 9.57, 9.36, 8.57, 8.25]
    },
    unemployment: {
      label: "Tingkat pengangguran terbuka",
      unit: "% (Agustus)",
      source: "BPS",
      years: [2020, 2021, 2022, 2023, 2024, 2025],
      values: [7.07, 6.49, 5.86, 5.32, 4.91, 4.85]
    }
  },

  people: {
    lifeExpectancy: { value: 71.3, unit: "tahun", display: "71,3", source: "World Bank", year: 2024 },
    lifeExpectancyFemale: { value: 73.4, unit: "tahun", display: "73,4", source: "World Bank WDI", year: 2024 },
    lifeExpectancyMale: { value: 69.2, unit: "tahun", display: "69,2", source: "World Bank WDI", year: 2024 },
    hdi: { value: 0.728, unit: "", display: "0,728", source: "UNDP", year: 2023 },
    povertySep2025: {
      rate: 8.25, unit: "%",
      poorPeople: 23.36, poorUnit: "juta jiwa",
      povertyLine: 641443, povertyLineDisplay: "Rp641.443",
      urbanRate: 6.60, urbanPeople: 11.18,
      ruralRate: 10.72, ruralPeople: 12.18,
      source: "BPS", year: 2025
    }
  },

  labour: {
    labourForce: { value: 154.0, unit: "juta jiwa", display: "154,0", source: "BPS", year: 2025, period: "Agustus 2025" },
    employed: { value: 146.54, unit: "juta jiwa", display: "146,54", source: "BPS", year: 2025, period: "Agustus 2025" },
    unemployed: { value: 7.46, unit: "juta jiwa", display: "7,46", source: "BPS", year: 2025, period: "Agustus 2025" },
    youthUnemployment: { value: 16.89, unit: "%", display: "16,89", source: "BPS", year: 2025, period: "Agustus 2025", age: "15–24 tahun" }
  },

  povertySplit: {
    label: "Penduduk miskin, September 2025",
    source: "BPS",
    year: 2025,
    parts: [
      { label: "Kota", value: 11.18, unit: "juta jiwa" },
      { label: "Desa", value: 12.18, unit: "juta jiwa" }
    ]
  },

  sources: [
    { name: "BPS — Badan Pusat Statistik", note: "Pengangguran, angkatan kerja, kemiskinan, pertumbuhan PDB" },
    { name: "IMF — World Economic Outlook", note: "PDB nominal, PDB PPP, PDB per kapita nominal, pertumbuhan PDB" },
    { name: "World Bank — World Development Indicators", note: "Populasi, inflasi CPI, PDB per kapita PPP, harapan hidup" },
    { name: "UNDP — Human Development Report", note: "Indeks Pembangunan Manusia" }
  ]
};

export function valueForYear(seriesKey, year) {
  const s = DATA.series[seriesKey];
  if (!s) return null;
  const i = s.years.indexOf(year);
  return i === -1 ? null : s.values[i];
}

export function fmtId(n) {
  return String(n).replace(".", ",");
}

// Satu desimal, koma Indonesia — untuk nilai seri (5.0 tampil "5,0", bukan "5").
export function fmt1(n) {
  return Number(n).toFixed(1).replace(".", ",");
}
