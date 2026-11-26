// Pengatur situs: perute berbasis hash, sakelar tema, dan semua kendali halaman.
// Semua keadaan disimpan di memori halaman ini; tidak ada yang dikirim ke jaringan.

import { renderOverview, renderPopulation, renderEconomy, renderRegions, renderExplorer, explorerRows } from './views.js';

const view = document.getElementById('view');
const navLinks = [...document.querySelectorAll('.site-nav a')];
const themeButton = document.getElementById('theme-toggle');

const state = {
  route: 'beranda',
  unit: 'juta',            // satuan penduduk: 'juta' | 'ribu'
  overviewMetric: 'gdp',  // 'gdp' | 'inflation' | 'unemp'
  regionIsland: 'Semua',
  query: '',
  explorerIsland: 'Semua',
  sortKey: 'pop',
  sortDir: 'desc',
  selected: null,          // provinsi terpilih di Penjelajah Data
};

const ROUTES = {
  beranda: () => renderOverview(state),
  penduduk: () => renderPopulation(state),
  ekonomi: () => renderEconomy(state),
  provinsi: () => renderRegions(state),
  penjelajah: () => renderExplorer(state),
};

function routeFromHash() {
  const name = (location.hash || '#/beranda').replace(/^#\//, '').split('?')[0];
  return ROUTES[name] ? name : 'beranda';
}

function render() {
  state.route = routeFromHash();
  view.innerHTML = ROUTES[state.route]();
  navLinks.forEach((a) => a.classList.toggle('active', a.dataset.route === state.route));
  window.scrollTo(0, 0);
  bindView();
}

function bindView() {
  // Sakelar metrik di Beranda: ganti grafik tren tanpa memuat ulang.
  view.querySelectorAll('[data-metric]').forEach((btn) => {
    btn.addEventListener('click', () => { state.overviewMetric = btn.dataset.metric; render(); });
  });
  // Sakelar satuan di halaman Penduduk.
  const unitBtn = view.querySelector('#unit-toggle');
  if (unitBtn) unitBtn.addEventListener('click', () => { state.unit = unitBtn.dataset.unit; render(); });
  // Saringan pulau di halaman Provinsi.
  view.querySelectorAll('[data-island]').forEach((btn) => {
    btn.addEventListener('click', () => { state.regionIsland = btn.dataset.island; render(); });
  });
  // Penjelajah Data: pencarian, saringan pulau, pengurutan, baris terpilih.
  const search = view.querySelector('#explorer-search');
  if (search) {
    search.addEventListener('input', () => { state.query = search.value; refreshExplorerTable(); });
    search.addEventListener('keydown', (e) => { if (e.key === 'Enter') e.preventDefault(); });
  }
  const islandSel = view.querySelector('#explorer-island');
  if (islandSel) islandSel.addEventListener('change', () => { state.explorerIsland = islandSel.value; refreshExplorerTable(); });
  const resetBtn = view.querySelector('#explorer-reset');
  if (resetBtn) resetBtn.addEventListener('click', () => {
    state.query = ''; state.explorerIsland = 'Semua'; state.sortKey = 'pop'; state.sortDir = 'desc'; state.selected = null; render();
  });
  view.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      if (state.sortKey === key) state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
      else { state.sortKey = key; state.sortDir = key === 'name' || key === 'island' ? 'asc' : 'desc'; }
      render();
    });
  });
  view.querySelectorAll('#explorer-body tr[data-province]').forEach((row) => {
    row.addEventListener('click', () => { state.selected = row.dataset.province; render(); });
  });
  const closeBtn = view.querySelector('#detail-close');
  if (closeBtn) closeBtn.addEventListener('click', () => { state.selected = null; render(); });
}

function refreshExplorerTable() {
  const { list, html } = explorerRows(state);
  const body = view.querySelector('#explorer-body');
  const count = view.querySelector('#explorer-count');
  if (body) {
    body.innerHTML = html || '<tr><td colspan="5">Tidak ada provinsi yang cocok — ubah kata kunci atau saringan.</td></tr>';
    body.querySelectorAll('tr[data-province]').forEach((row) => {
      row.addEventListener('click', () => { state.selected = row.dataset.province; render(); });
    });
  }
  if (count) count.textContent = `${list.length} dari 38 provinsi`;
}

// Sakelar tema terang/gelap — bekerja penuh, tanpa menyimpan apa pun.
themeButton.addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeButton.textContent = dark ? 'Mode terang' : 'Mode gelap';
  themeButton.setAttribute('aria-pressed', String(dark));
});

window.addEventListener('hashchange', render);
render();
