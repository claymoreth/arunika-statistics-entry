# ARUNIKA — Statistik Indonesia

Angka Indonesia, terbuka untuk semua. Situs statistik nasional independen yang menampilkan populasi, PDB, inflasi, kemiskinan, dan ketenagakerjaan Indonesia dari sumber publik — tanpa jaringan eksternal, tanpa pelacak, semua visual digambar sendiri dengan CSS dan SVG.

[![Bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/claymoreth/arunika-statistics-entry/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/claymoreth/arunika-statistics-entry/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

## Cara jalan

```sh
node serve.ts
```

Buka http://localhost:8080 — lima halaman lewat hash router: Beranda (`#/`), Ekonomi (`#/economy`), Penduduk (`#/people`), Ketenagakerjaan (`#/labour`), Arsip (`#/archive`).

Build dossier:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Sumber data

- BPS — Badan Pusat Statistik: pengangguran, angkatan kerja, kemiskinan, pertumbuhan PDB.
- IMF — World Economic Outlook: PDB nominal, PDB PPP, PDB per kapita nominal, pertumbuhan PDB.
- World Bank — World Development Indicators: populasi, inflasi CPI, PDB per kapita PPP, harapan hidup.
- UNDP — Human Development Report: Indeks Pembangunan Manusia.

Situs independen — bukan situs resmi BPS; angka dari sumber publik.
