// Pembuat grafik SVG — kode sendiri, tanpa pustaka luar. Setiap fungsi menerima
// data dan mengembalikan string SVG yang siap disisipkan ke halaman.

const PALETTE = ['#0f766e', '#d97706', '#2563eb', '#059669', '#7c3aed', '#dc2626', '#0891b2', '#65a30d'];

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function fmtNum(n, digits = 1) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

// Grafik batang vertikal. items: [{label, value}], valueLabel: fungsi format angka.
export function barChart(items, { width = 640, height = 300, valueLabel = (v) => fmtNum(v, 0), color = 0 } = {}) {
  const padL = 8, padB = 46, padT = 18, padR = 8;
  const max = Math.max(...items.map((d) => d.value), 1);
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const slot = plotW / items.length;
  const bw = Math.min(46, slot * 0.62);
  let bars = '';
  items.forEach((d, i) => {
    const h = Math.max(2, (d.value / max) * plotH);
    const x = padL + i * slot + (slot - bw) / 2;
    const y = padT + plotH - h;
    const fill = PALETTE[(color + i) % PALETTE.length];
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="${fill}"><title>${esc(d.label)}: ${esc(valueLabel(d.value))}</title></rect>`;
    bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" class="chart-value">${esc(valueLabel(d.value))}</text>`;
    bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${(padT + plotH + 18).toFixed(1)}" text-anchor="middle" class="chart-label">${esc(d.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang" class="chart">${bars}</svg>`;
}

// Grafik batang horizontal, cocok untuk daftar panjang (mis. provinsi).
export function hbarChart(items, { width = 640, rowH = 30, valueLabel = (v) => fmtNum(v, 0) } = {}) {
  const padL = 190, padR = 70, padT = 8;
  const height = padT + items.length * rowH + 8;
  const max = Math.max(...items.map((d) => d.value), 1);
  const plotW = width - padL - padR;
  let rows = '';
  items.forEach((d, i) => {
    const y = padT + i * rowH;
    const w = Math.max(2, (d.value / max) * plotW);
    const fill = PALETTE[i % PALETTE.length];
    rows += `<text x="${padL - 8}" y="${y + rowH / 2 + 4}" text-anchor="end" class="chart-label">${esc(d.label)}</text>`;
    rows += `<rect x="${padL}" y="${y + 5}" width="${w.toFixed(1)}" height="${(rowH - 10).toFixed(1)}" rx="4" fill="${fill}"><title>${esc(d.label)}: ${esc(valueLabel(d.value))}</title></rect>`;
    rows += `<text x="${(padL + w + 8).toFixed(1)}" y="${y + rowH / 2 + 4}" class="chart-value">${esc(valueLabel(d.value))}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang horizontal" class="chart">${rows}</svg>`;
}

// Grafik garis dengan titik dan label nilai.
export function lineChart(series, { width = 640, height = 280, valueLabel = (v) => fmtNum(v, 2), color = '#0f766e' } = {}) {
  const padL = 52, padB = 34, padT = 22, padR = 16;
  const values = series.map((d) => d.value);
  const min = Math.min(...values), max = Math.max(...values);
  const span = max - min || 1;
  const lo = min - span * 0.15, hi = max + span * 0.15;
  const plotW = width - padL - padR, plotH = height - padT - padB;
  const x = (i) => padL + (i / (series.length - 1)) * plotW;
  const y = (v) => padT + ((hi - v) / (hi - lo)) * plotH;
  const points = series.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ');
  let dots = '';
  series.forEach((d, i) => {
    dots += `<circle cx="${x(i).toFixed(1)}" cy="${y(d.value).toFixed(1)}" r="4.5" fill="${color}" stroke="#fff" stroke-width="1.5"><title>${d.year}: ${esc(valueLabel(d.value))}</title></circle>`;
    dots += `<text x="${x(i).toFixed(1)}" y="${(y(d.value) - 10).toFixed(1)}" text-anchor="middle" class="chart-value">${esc(valueLabel(d.value))}</text>`;
    dots += `<text x="${x(i).toFixed(1)}" y="${(padT + plotH + 20).toFixed(1)}" text-anchor="middle" class="chart-label">${d.year}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik garis" class="chart">`
    + `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />${dots}</svg>`;
}

// Diagram donat dengan legenda.
export function donutChart(items, { size = 260, valueLabel = (v) => fmtNum(v, 1) + '%' } = {}) {
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r * 0.62;
  const total = items.reduce((s, d) => s + d.value, 0);
  let a0 = -Math.PI / 2, paths = '';
  items.forEach((d, i) => {
    const a1 = a0 + (d.value / total) * Math.PI * 2;
    const large = (a1 - a0) > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    paths += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${PALETTE[i % PALETTE.length]}"><title>${esc(d.name)}: ${esc(valueLabel(d.value))}</title></path>`;
    a0 = a1;
  });
  const legend = items.map((d, i) =>
    `<li><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span>${esc(d.name)} <strong>${esc(valueLabel(d.value))}</strong></li>`).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Diagram donat" class="chart donut">${paths}`
    + `<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total">${esc(valueLabel(total))}</text>`
    + `<text x="${cx}" y="${cy + 16}" text-anchor="middle" class="chart-label">total</text></svg>`
    + `<ul class="legend">${legend}</ul></div>`;
}
