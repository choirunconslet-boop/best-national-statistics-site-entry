// Perender tampilan: setiap fungsi mengembalikan HTML satu halaman.
// Data berasal dari data.js, grafik dari charts.js. Tidak ada yang diambil
// dari jaringan di sini — semua angka sudah ada di dalam berkas data.

import { HEADLINE, GDP_SERIES, INFLATION_SERIES, UNEMPLOYMENT_SERIES, SECTORS, AGE_GROUPS, ISLANDS, TRADE, PROVINCES, RELEASES, POP_SERIES, META } from './data.js';
import { barChart, hbarChart, lineChart, donutChart } from './charts.js';

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function id(n, d = 2) { return n.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d }); }
function src(text) { return `<p class="source">Sumber: ${esc(text)}</p>`; }
function card(title, inner, sourceText) {
  return `<section class="card"><h2>${esc(title)}</h2>${inner}${sourceText ? src(sourceText) : ''}</section>`;
}
export function density(p) { return (p.pop * 1000) / p.area; } // jiwa per km persegi

function kpiCards(unit) {
  return HEADLINE.map((k) => {
    let shown = id(k.value, k.id === 'gdp' ? 0 : 2);
    let unitText = k.unit;
    if (k.id === 'pop' && unit === 'ribu') { shown = id(k.value * 1000, 0); unitText = 'ribu jiwa'; }
    return `<article class="kpi"><p class="kpi-label">${esc(k.label)}</p>`
      + `<p class="kpi-value">${shown} <span>${esc(unitText)}</span></p>`
      + `<p class="kpi-meta">${esc(k.year)} · ${esc(k.delta)}</p>`
      + `<p class="kpi-source">${esc(k.source)}</p></article>`;
  }).join('');
}

const OVERVIEW_CHARTS = {
  gdp: { title: 'PDB 2019–2024 (Rp triliun)', series: GDP_SERIES, fmt: (v) => id(v, 0), source: 'BPS, PDB harga berlaku' },
  inflation: { title: 'Inflasi tahunan 2019–2024 (%)', series: INFLATION_SERIES, fmt: (v) => id(v, 2), source: 'BPS, Inflasi Desember (y-on-y)' },
  unemp: { title: 'Pengangguran terbuka 2019–2024 (%)', series: UNEMPLOYMENT_SERIES, fmt: (v) => id(v, 2), source: 'BPS, Sakernas Agustus (2025: Februari)' },
};

export function renderOverview(state) {
  const chart = OVERVIEW_CHARTS[state.overviewMetric];
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 6);
  return `
  <section class="hero">
    <h1>Indonesia dalam angka</h1>
    <p class="lede">Portal statistik nasional: penduduk, ekonomi, dan daerah — angka resmi yang
    bisa dijelajahi dan dibandingkan. Terakhir diperbarui ${esc(META.updated)}.</p>
  </section>
  <section class="kpi-grid" aria-label="Indikator utama">${kpiCards(state.unit)}</section>
  <div class="grid-2">
    ${card('Tren indikator', `
      <div class="switcher" role="group" aria-label="Pilih indikator">
        <button data-metric="gdp" class="${state.overviewMetric === 'gdp' ? 'active' : ''}">PDB</button>
        <button data-metric="inflation" class="${state.overviewMetric === 'inflation' ? 'active' : ''}">Inflasi</button>
        <button data-metric="unemp" class="${state.overviewMetric === 'unemp' ? 'active' : ''}">Pengangguran</button>
      </div>
      <div id="overview-chart">${lineChart(chart.series, { valueLabel: chart.fmt })}</div>
      <p class="chart-title">${esc(chart.title)}</p>`, chart.source)}
    ${card('Provinsi terpadat', hbarChart(top.map((p) => ({ label: p.name, value: p.pop })), { valueLabel: (v) => id(v, 1) + ' jt' }), 'BPS, Proyeksi Penduduk 2024')}
  </div>
  <div class="grid-2">
    ${card('Rilis terbaru', `<ul class="releases">${RELEASES.map((r) => `<li><span class="rel-date">${esc(r.date)}</span><span>${esc(r.title)}</span><span class="rel-src">${esc(r.source)}</span></li>`).join('')}</ul>`, 'Badan Pusat Statistik (BPS)')}
    ${card('Sekilas Indonesia', `<dl class="facts">
      <div><dt>Ibu kota</dt><dd>Jakarta (ibu kota negara Nusantara dalam pembangunan)</dd></div>
      <div><dt>Provinsi</dt><dd>38 provinsi</dd></div>
      <div><dt>Kabupaten / kota</dt><dd>514</dd></div>
      <div><dt>Harapan hidup</dt><dd>74,2 tahun (2024, BPS)</dd></div>
      <div><dt>IPM</dt><dd>0,728 — kategori tinggi (2024, BPS)</dd></div>
      <div><dt>Melek huruf</dt><dd>96,0% penduduk usia 15+ (2024, BPS)</dd></div>
      <div><dt>Bahasa resmi</dt><dd>Bahasa Indonesia; 700+ bahasa daerah</dd></div>
    </dl>`, 'BPS dan Kementerian Dalam Negeri')}
  </div>`;
}

export function renderPopulation(state) {
  const unitBtn = state.unit === 'juta'
    ? `<button id="unit-toggle" data-unit="ribu">Tampilkan dalam ribuan jiwa</button>`
    : `<button id="unit-toggle" data-unit="juta">Tampilkan dalam jutaan jiwa</button>`;
  return `
  <h1>Penduduk &amp; demografi</h1>
  <p class="lede">281,6 juta jiwa pada 2024 — negara berpenduduk terbesar keempat di dunia.
  Pertumbuhan melambat dari 1,3% per tahun (2010-an) menjadi sekitar 1,1%.</p>
  <p class="toolbar">${unitBtn}</p>
  <section class="kpi-grid" aria-label="Indikator penduduk">
    <article class="kpi"><p class="kpi-label">Penduduk 2024</p><p class="kpi-value">${state.unit === 'juta' ? '281,6 <span>juta jiwa</span>' : '281.600 <span>ribu jiwa</span>'}</p><p class="kpi-meta">BPS, Proyeksi Penduduk 2024</p></article>
    <article class="kpi"><p class="kpi-label">Kepadatan</p><p class="kpi-value">147 <span>jiwa/km²</span></p><p class="kpi-meta">Luas daratan ±1,92 juta km²</p></article>
    <article class="kpi"><p class="kpi-label">Penduduk perkotaan</p><p class="kpi-value">58,6 <span>%</span></p><p class="kpi-meta">2024, BPS</p></article>
    <article class="kpi"><p class="kpi-label">Rasio ketergantungan</p><p class="kpi-value">44,3 <span>%</span></p><p class="kpi-meta">44 jiwa nonproduktif per 100 usia kerja</p></article>
  </section>
  <div class="grid-2">
    ${card('Pertumbuhan penduduk', lineChart(POP_SERIES, { valueLabel: (v) => id(v, 1) + ' jt' }), 'BPS, Sensus 2020 dan proyeksi')}
    ${card('Struktur umur', donutChart(AGE_GROUPS.map((a) => ({ name: a.name, value: a.share }))), 'BPS, Proyeksi Penduduk 2024')}
  </div>
  ${card('Penduduk menurut pulau', hbarChart(ISLANDS.map((i) => ({ label: i.name, value: i.pop })), { valueLabel: (v) => id(v, 1) + ' jt' }), 'BPS, Proyeksi Penduduk 2024 — pangsa: Jawa 54,1%, Sumatera 21,4%, Sulawesi 7,1%, Kalimantan 6,2%, Bali &amp; Nusa Tenggara 5,5%, Maluku &amp; Papua 4,0%')}
  <p class="note">Lebih dari separuh penduduk tinggal di Jawa, yang luasnya hanya sekitar 7% daratan
  Indonesia — alasan kepadatan Jakarta (16.182 jiwa/km²) jauh di atas Papua (14 jiwa/km²).
  Tabel lengkap 38 provinsi ada di <a href="#/penjelajah">Penjelajah Data</a>.</p>`;
}

export function renderEconomy() {
  const tradeRows = TRADE.map((t) => `<tr><td>${t.year}</td><td>${id(t.exports, 1)}</td><td>${id(t.imports, 1)}</td><td>${id(t.exports - t.imports, 1)}</td></tr>`).join('');
  return `
  <h1>Ekonomi</h1>
  <p class="lede">PDB Rp22.139 triliun pada 2024 (US$ 1,40 triliun) — ekonomi terbesar di Asia Tenggara
  dan ke-16 di dunia. Pertumbuhan 5,03%, inflasi terkendali 1,57%.</p>
  <section class="kpi-grid" aria-label="Indikator ekonomi">
    <article class="kpi"><p class="kpi-label">PDB per kapita</p><p class="kpi-value">Rp78,6 <span>juta</span></p><p class="kpi-meta">≈ US$ 4.960 (2024, BPS)</p></article>
    <article class="kpi"><p class="kpi-label">Ekspor 2024</p><p class="kpi-value">US$ 264,7 <span>miliar</span></p><p class="kpi-meta">Surplus dagang US$ 31,0 miliar</p></article>
    <article class="kpi"><p class="kpi-label">Investasi (PMTB)</p><p class="kpi-value">30,1 <span>% PDB</span></p><p class="kpi-meta">2024, BPS</p></article>
    <article class="kpi"><p class="kpi-label">Nilai tukar rata-rata</p><p class="kpi-value">Rp15.848 <span>/ US$</span></p><p class="kpi-meta">2024, Bank Indonesia</p></article>
  </section>
  <div class="grid-2">
    ${card('PDB menurut lapangan usaha', donutChart(SECTORS.map((s) => ({ name: s.name, value: s.share }))), 'BPS, PDB 2024 — industri pengolahan tetap penyumbang terbesar (18,98%)')}
    ${card('PDB 2019–2024', lineChart(GDP_SERIES, { valueLabel: (v) => 'Rp' + id(v, 0) + ' T' }), 'BPS, PDB harga berlaku')}
  </div>
  <div class="grid-2">
    ${card('Inflasi tahunan', lineChart(INFLATION_SERIES, { valueLabel: (v) => id(v, 2) + '%' }), 'BPS, Inflasi Desember (y-on-y)')}
    ${card('Pengangguran terbuka', lineChart(UNEMPLOYMENT_SERIES, { valueLabel: (v) => id(v, 2) + '%' }), 'BPS, Sakernas Agustus (2025: Februari, 4,76%)')}
  </div>
  ${card('Perdagangan luar negeri (miliar US$)', `<table class="data-table"><thead><tr><th>Tahun</th><th>Ekspor</th><th>Impor</th><th>Neraca</th></tr></thead><tbody>${tradeRows}</tbody></table>`, 'BPS, Statistik Perdagangan Luar Negeri 2024')}`;
}

export function renderRegions(state) {
  const islands = ['Semua', ...new Set(PROVINCES.map((p) => p.island))];
  const list = state.regionIsland === 'Semua' ? PROVINCES : PROVINCES.filter((p) => p.island === state.regionIsland);
  const top = [...list].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const rows = [...list].sort((a, b) => b.pop - a.pop).map((p) =>
    `<tr><td>${esc(p.name)}</td><td>${esc(p.island)}</td><td>${id(p.pop, 2)}</td><td>${Math.round(density(p)).toLocaleString('id-ID')}</td></tr>`).join('');
  return `
  <h1>Provinsi &amp; daerah</h1>
  <p class="lede">38 provinsi di 6 gugus pulau. Jawa Barat adalah provinsi terpadat penduduknya
  (49,94 juta jiwa); DKI Jakarta yang terkecil luasnya adalah yang terpadat (16.182 jiwa/km²).</p>
  <p class="toolbar" role="group" aria-label="Saring menurut pulau">
    ${islands.map((name) => `<button data-island="${esc(name)}" class="${state.regionIsland === name ? 'active' : ''}">${esc(name)}</button>`).join('')}
  </p>
  <div class="grid-2">
    ${card(`10 provinsi terpadat${state.regionIsland === 'Semua' ? '' : ' — ' + state.regionIsland}`, hbarChart(top.map((p) => ({ label: p.name, value: p.pop })), { valueLabel: (v) => id(v, 1) + ' jt' }), 'BPS, Proyeksi Penduduk 2024')}
    ${card('Kepadatan ekstrem', `<dl class="facts">
      <div><dt>Terpadat</dt><dd>DKI Jakarta — 16.182 jiwa/km²</dd></div>
      <div><dt>Terjarang</dt><dd>Papua Selatan — 4 jiwa/km²</dd></div>
      <div><dt>Rata-rata nasional</dt><dd>147 jiwa/km²</dd></div>
      <div><dt>Provinsi termuda</dt><dd>Papua Barat Daya (2022)</dd></div>
      <div><dt>Provinsi terbanyak</dt><dd>Jawa Barat — 49,94 juta jiwa</dd></div>
      <div><dt>Provinsi tersedikit</dt><dd>Papua Selatan — 0,54 juta jiwa</dd></div>
    </dl>`, 'Dihitung dari penduduk dan luas daratan per provinsi')}
  </div>
  ${card(`Semua provinsi${state.regionIsland === 'Semua' ? '' : ' — ' + state.regionIsland} (${list.length})`, `<table class="data-table"><thead><tr><th>Provinsi</th><th>Pulau</th><th>Penduduk (juta)</th><th>Kepadatan (jiwa/km²)</th></tr></thead><tbody>${rows}</tbody></table>`, 'BPS, Proyeksi Penduduk 2024; luas daratan perkiraan')}`;
}

export function explorerRows(state) {
  const q = state.query.trim().toLowerCase();
  let list = PROVINCES.filter((p) => {
    const okQ = !q || p.name.toLowerCase().includes(q) || p.island.toLowerCase().includes(q);
    const okI = state.explorerIsland === 'Semua' || p.island === state.explorerIsland;
    return okQ && okI;
  });
  const key = state.sortKey, dir = state.sortDir;
  list.sort((a, b) => {
    const av = key === 'density' ? density(a) : a[key];
    const bv = key === 'density' ? density(b) : b[key];
    const cmp = typeof av === 'string' ? av.localeCompare(bv, 'id') : av - bv;
    return dir === 'asc' ? cmp : -cmp;
  });
  return { list, html: list.map((p) => `<tr data-province="${esc(p.name)}"><td>${esc(p.name)}</td><td>${esc(p.island)}</td><td>${id(p.pop, 2)}</td><td>${id(p.area, 2)}</td><td>${Math.round(density(p)).toLocaleString('id-ID')}</td></tr>`).join('') };
}

export function renderExplorer(state) {
  const islands = ['Semua', ...new Set(PROVINCES.map((p) => p.island))];
  const { list, html } = explorerRows(state);
  const arrow = (key) => state.sortKey === key ? (state.sortDir === 'asc' ? ' ▲' : ' ▼') : '';
  const detail = state.selected ? (() => {
    const p = PROVINCES.find((x) => x.name === state.selected);
    if (!p) return '';
    const share = (p.pop / 281.6 * 100);
    return `<aside class="detail" id="province-detail"><h2>${esc(p.name)}</h2>
      <dl class="facts">
        <div><dt>Pulau</dt><dd>${esc(p.island)}</dd></div>
        <div><dt>Penduduk 2024</dt><dd>${id(p.pop, 2)} juta jiwa (${id(share, 1)}% penduduk Indonesia)</dd></div>
        <div><dt>Luas daratan</dt><dd>${id(p.area, 2)} ribu km² (perkiraan)</dd></div>
        <div><dt>Kepadatan</dt><dd>${Math.round(density(p)).toLocaleString('id-ID')} jiwa/km²</dd></div>
        <div><dt>Peringkat penduduk</dt><dd>#${PROVINCES.filter((x) => x.pop > p.pop).length + 1} dari 38 provinsi</dd></div>
      </dl>
      <p class="source">Sumber: BPS, Proyeksi Penduduk 2024.</p>
      <button id="detail-close">Tutup detail</button></aside>`;
  })() : '';
  return `
  <h1>Penjelajah Data</h1>
  <p class="lede">Semua 38 provinsi dalam satu tabel. Cari berdasarkan nama, saring menurut pulau,
  urutkan dengan mengklik judul kolom, dan klik satu baris untuk melihat rinciannya.</p>
  <div class="explorer-bar">
    <label> Cari <input id="explorer-search" type="search" placeholder="Nama provinsi atau pulau…" value="${esc(state.query)}" aria-label="Cari provinsi"></label>
    <label> Pulau
      <select id="explorer-island" aria-label="Saring menurut pulau">
        ${islands.map((name) => `<option value="${esc(name)}" ${state.explorerIsland === name ? 'selected' : ''}>${esc(name)}</option>`).join('')}
      </select>
    </label>
    <span class="count" id="explorer-count">${list.length} dari 38 provinsi</span>
    <button id="explorer-reset">Atur ulang</button>
  </div>
  ${detail}
  <table class="data-table sortable">
    <thead><tr>
      <th><button data-sort="name">Provinsi${arrow('name')}</button></th>
      <th><button data-sort="island">Pulau${arrow('island')}</button></th>
      <th><button data-sort="pop">Penduduk (juta)${arrow('pop')}</button></th>
      <th><button data-sort="area">Luas (ribu km²)${arrow('area')}</button></th>
      <th><button data-sort="density">Kepadatan (jiwa/km²)${arrow('density')}</button></th>
    </tr></thead>
    <tbody id="explorer-body">${html || '<tr><td colspan="5">Tidak ada provinsi yang cocok — ubah kata kunci atau saringan.</td></tr>'}</tbody>
  </table>
  <p class="source">Sumber: BPS, Proyeksi Penduduk 2024; luas daratan perkiraan. Kepadatan = penduduk ÷ luas daratan.</p>`;
}
