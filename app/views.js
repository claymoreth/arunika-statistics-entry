// Render tiap halaman dari data.js. Tidak ada angka di sini selain yang dari DATA.
import { DATA, valueForYear, fmtId, fmt1 } from "./data.js";
import { barChart, lineChart, donutChart } from "./charts.js";

function sourceLine(source, year) {
  return `Source: ${source}, ${year}`;
}

function statCard(h) {
  return `<article class="stat-card">
    <p class="label">${h.label}</p>
    <p class="value">${h.display}${h.suffix ? ` <span class="unit">${h.suffix}</span>` : ""}</p>
    ${h.note ? `<p class="note">${h.note}</p>` : ""}
    <p class="source">${sourceLine(h.source, h.year)}</p>
  </article>`;
}

function yearSelect(currentYear) {
  const opts = DATA.years.map((y) =>
    `<option value="${y}"${y === currentYear ? " selected" : ""}>${y}</option>`).join("");
  return `<div class="controls">
    <div>
      <label for="year-select">Tahun</label>
      <select id="year-select">${opts}</select>
    </div>
    <p class="hint">Memilih tahun menggambar ulang semua chart di halaman ini.</p>
  </div>`;
}

export function renderHome(state) {
  const cards = DATA.headlines.map(statCard).join("");
  return `<section>
    <h2>Indonesia dalam angka</h2>
    <p class="lede">Delapan angka utama Indonesia tahun 2025 — dari populasi sampai pengangguran — dikumpulkan dari sumber publik dan ditampilkan apa adanya.</p>
    <div class="stat-grid">${cards}</div>
    <div class="chart-card">
      <h3>Pertumbuhan PDB, 2020–2025</h3>
      <p class="subtitle">${sourceLine(DATA.series.gdpGrowth.source, "2020–2025")}</p>
      ${barChart(DATA.series.gdpGrowth)}
    </div>
    <div class="chart-card">
      <h3>Populasi, 2020–2025</h3>
      <p class="subtitle">${sourceLine(DATA.series.population.source, "2020–2025")}</p>
      ${lineChart(DATA.series.population)}
    </div>
  </section>`;
}

export function renderEconomy(state) {
  const year = state.year;
  const growth = valueForYear("gdpGrowth", year);
  const infl = valueForYear("inflation", year);
  const cards = DATA.headlines
    .filter((h) => ["gdp-nominal", "gdp-ppp", "gdp-pc-nominal", "gdp-pc-ppp", "gdp-growth", "inflation"].includes(h.id))
    .map((h) => {
      // Kartu pertumbuhan & inflasi mengikuti tahun terpilih, bukan statis 2025.
      if (h.id === "gdp-growth" && growth !== null) {
        return statCard({ ...h, display: fmt1(growth), note: `Tahun ${year} (yoy)`, year });
      }
      if (h.id === "inflation" && infl !== null) {
        return statCard({ ...h, display: fmt1(infl), note: `Tahun ${year}, rata-rata tahunan`, year });
      }
      return statCard(h);
    }).join("");
  return `<section>
    <h2>Ekonomi</h2>
    <p class="lede">PDB, pertumbuhan, dan inflasi Indonesia. Tahun terpilih: <strong>${year}</strong> — pertumbuhan PDB ${growth === null ? "—" : fmtId(growth) + "%"}, inflasi ${infl === null ? "—" : fmtId(infl) + "%"}.</p>
    ${yearSelect(year)}
    <div class="stat-grid">${cards}</div>
    <div class="chart-card">
      <h3>Pertumbuhan PDB (% yoy)</h3>
      <p class="subtitle">${sourceLine(DATA.series.gdpGrowth.source, "2020–2025")}</p>
      ${barChart(DATA.series.gdpGrowth)}
    </div>
    <div class="chart-card">
      <h3>Inflasi CPI (% rata-rata tahunan)</h3>
      <p class="subtitle">${sourceLine(DATA.series.inflation.source, "2020–2025")}</p>
      ${lineChart(DATA.series.inflation)}
    </div>
  </section>`;
}

export function renderPeople(state) {
  const year = state.year;
  const pop = valueForYear("population", year);
  const pov = valueForYear("poverty", year);
  const p = DATA.people;
  return `<section>
    <h2>Penduduk</h2>
    <p class="lede">Jumlah penduduk, harapan hidup, pembangunan manusia, dan kemiskinan. Tahun terpilih: <strong>${year}</strong> — populasi ${pop === null ? "—" : fmtId(pop) + " juta jiwa"}, kemiskinan ${pov === null ? "—" : fmtId(pov) + "%"} (September).</p>
    ${yearSelect(year)}
    <div class="chart-card">
      <h3>Populasi (juta jiwa)</h3>
      <p class="subtitle">${sourceLine(DATA.series.population.source, "2020–2025")}</p>
      ${lineChart(DATA.series.population)}
    </div>
    <div class="chart-card">
      <h3>Tingkat kemiskinan (% September)</h3>
      <p class="subtitle">${sourceLine(DATA.series.poverty.source, "2020–2025")}</p>
      ${barChart(DATA.series.poverty)}
    </div>
    <ul class="fact-list">
      <li>Harapan hidup <span class="mono">${p.lifeExpectancy.display} tahun</span> (${p.lifeExpectancy.year}) — perempuan ${p.lifeExpectancyFemale.display} tahun, laki-laki ${p.lifeExpectancyMale.display} tahun. <span class="src">${sourceLine(p.lifeExpectancy.source, p.lifeExpectancy.year)}</span></li>
      <li>Indeks Pembangunan Manusia (HDI) <span class="mono">${p.hdi.display}</span> (${p.hdi.year}). <span class="src">${sourceLine(p.hdi.source, p.hdi.year)}</span></li>
      <li>September 2025: <span class="mono">${fmtId(p.povertySep2025.rate)}%</span> penduduk miskin — ${fmtId(p.povertySep2025.poorPeople)} juta jiwa. Garis kemiskinan ${p.povertySep2025.povertyLineDisplay}/kapita/bulan. Miskin kota ${fmtId(p.povertySep2025.urbanRate)}% (${fmtId(p.povertySep2025.urbanPeople)} jt jiwa), desa ${fmtId(p.povertySep2025.ruralRate)}% (${fmtId(p.povertySep2025.ruralPeople)} jt jiwa). <span class="src">${sourceLine(p.povertySep2025.source, p.povertySep2025.year)}</span></li>
    </ul>
  </section>`;
}

export function renderLabour(state) {
  const year = state.year;
  const un = valueForYear("unemployment", year);
  const l = DATA.labour;
  return `<section>
    <h2>Ketenagakerjaan</h2>
    <p class="lede">Angkatan kerja, yang bekerja, pengangguran, dan pengangguran muda. Tahun terpilih: <strong>${year}</strong> — pengangguran terbuka ${un === null ? "—" : fmtId(un) + "%"} (Agustus).</p>
    ${yearSelect(year)}
    <div class="chart-card">
      <h3>Tingkat pengangguran terbuka (% Agustus)</h3>
      <p class="subtitle">${sourceLine(DATA.series.unemployment.source, "2020–2025")}</p>
      ${barChart(DATA.series.unemployment)}
    </div>
    <ul class="fact-list">
      <li>Angkatan kerja <span class="mono">${l.labourForce.display} juta jiwa</span> (${l.labourForce.period}). <span class="src">${sourceLine(l.labourForce.source, l.labourForce.year)}</span></li>
      <li>Bekerja <span class="mono">${l.employed.display} juta jiwa</span> (${l.employed.period}). <span class="src">${sourceLine(l.employed.source, l.employed.year)}</span></li>
      <li>Menganggur <span class="mono">${l.unemployed.display} juta jiwa</span> (${l.unemployed.period}). <span class="src">${sourceLine(l.unemployed.source, l.unemployed.year)}</span></li>
      <li>Pengangguran muda usia ${l.youthUnemployment.age}: <span class="mono">${l.youthUnemployment.display}%</span> (${l.youthUnemployment.period}). <span class="src">${sourceLine(l.youthUnemployment.source, l.youthUnemployment.year)}</span></li>
    </ul>
    <div class="chart-card">
      <h3>${DATA.povertySplit.label}</h3>
      <p class="subtitle">${sourceLine(DATA.povertySplit.source, DATA.povertySplit.year)}</p>
      ${donutChart(DATA.povertySplit.parts)}
    </div>
  </section>`;
}

function archiveRows() {
  const rows = [];
  DATA.headlines.forEach((h) => rows.push({ name: h.label, value: `${h.display}${h.suffix ? " " + h.suffix : ""}`, year: h.year, source: h.source }));
  Object.values(DATA.series).forEach((s) => {
    s.years.forEach((y, i) => rows.push({ name: s.label, value: `${fmt1(s.values[i])} ${s.unit}`, year: y, source: s.source }));
  });
  const p = DATA.people;
  rows.push({ name: "Harapan hidup", value: `${p.lifeExpectancy.display} tahun`, year: p.lifeExpectancy.year, source: p.lifeExpectancy.source });
  rows.push({ name: "Harapan hidup perempuan", value: `${p.lifeExpectancyFemale.display} tahun`, year: p.lifeExpectancyFemale.year, source: p.lifeExpectancyFemale.source });
  rows.push({ name: "Harapan hidup laki-laki", value: `${p.lifeExpectancyMale.display} tahun`, year: p.lifeExpectancyMale.year, source: p.lifeExpectancyMale.source });
  rows.push({ name: "Indeks Pembangunan Manusia (HDI)", value: p.hdi.display, year: p.hdi.year, source: p.hdi.source });
  rows.push({ name: "Penduduk miskin (September)", value: `${fmtId(p.povertySep2025.poorPeople)} juta jiwa`, year: 2025, source: p.povertySep2025.source });
  rows.push({ name: "Garis kemiskinan", value: `${p.povertySep2025.povertyLineDisplay}/kapita/bulan`, year: 2025, source: p.povertySep2025.source });
  rows.push({ name: "Penduduk miskin kota (September)", value: `${fmtId(p.povertySep2025.urbanPeople)} juta jiwa (${fmtId(p.povertySep2025.urbanRate)}%)`, year: 2025, source: p.povertySep2025.source });
  rows.push({ name: "Penduduk miskin desa (September)", value: `${fmtId(p.povertySep2025.ruralPeople)} juta jiwa (${fmtId(p.povertySep2025.ruralRate)}%)`, year: 2025, source: p.povertySep2025.source });
  const l = DATA.labour;
  rows.push({ name: "Angkatan kerja (Agustus)", value: `${l.labourForce.display} juta jiwa`, year: 2025, source: l.labourForce.source });
  rows.push({ name: "Bekerja (Agustus)", value: `${l.employed.display} juta jiwa`, year: 2025, source: l.employed.source });
  rows.push({ name: "Menganggur (Agustus)", value: `${l.unemployed.display} juta jiwa`, year: 2025, source: l.unemployed.source });
  rows.push({ name: "Pengangguran muda 15–24 tahun (Agustus)", value: `${l.youthUnemployment.display}%`, year: 2025, source: l.youthUnemployment.source });
  return rows;
}

export function renderArchive(state) {
  const rows = archiveRows();
  const body = rows.map((r) =>
    `<tr><td>${r.name}</td><td class="num">${r.value}</td><td>${r.year}</td><td>${r.source}</td></tr>`).join("");
  return `<section>
    <h2>Arsip</h2>
    <p class="lede">Semua indikator di situs ini dalam satu tabel — ${rows.length} baris. Ketik di kolom pencarian untuk memfilter baris.</p>
    <div class="controls">
      <div>
        <label for="archive-search">Cari indikator</label>
        <input type="search" id="archive-search" placeholder="misal: kemiskinan, PDB, 2023…" autocomplete="off">
      </div>
      <p class="hint"><span id="archive-count">${rows.length}</span> baris ditampilkan.</p>
    </div>
    <div class="table-scroll">
      <table class="archive">
        <thead><tr><th>Indikator</th><th>Nilai</th><th>Tahun</th><th>Sumber</th></tr></thead>
        <tbody id="archive-body">${body}</tbody>
      </table>
    </div>
    <p id="archive-empty" class="empty-note" hidden>Tidak ada baris yang cocok dengan pencarian.</p>
  </section>`;
}
