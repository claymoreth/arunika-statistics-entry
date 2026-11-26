// Pembuat chart SVG tangan — tanpa library, tanpa network.
// Semua chart memakai viewBox sehingga responsif, dengan label sumbu + nilai.

const FOREST = "#0B3D2E";
const FOREST_LIGHT = "#14604A";
const GOLD = "#C9A227";
const MUTED = "#6B7A72";
const LINE = "#DCE3DC";

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmt(n) {
  return String(n).replace(".", ",");
}

export function barChart(series, opts = {}) {
  const width = opts.width || 720;
  const height = opts.height || 320;
  const padL = 52, padR = 16, padT = 28, padB = 38;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const years = series.years;
  const values = series.values;
  const min = Math.min(0, ...values);
  const max = Math.max(0, ...values);
  const span = max - min || 1;
  const y = (v) => padT + plotH - ((v - min) / span) * plotH;
  const slot = plotW / values.length;
  const barW = Math.min(44, slot * 0.6);
  const zeroY = y(0);
  let bars = "";
  values.forEach((v, i) => {
    const cx = padL + slot * i + slot / 2;
    const top = v >= 0 ? y(v) : zeroY;
    const h = Math.abs(y(v) - zeroY);
    const fill = v < 0 ? "#8C2F2F" : (i === values.length - 1 ? GOLD : FOREST);
    bars += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${barW}" height="${Math.max(h, 1.5).toFixed(1)}" rx="3" fill="${fill}"><title>${years[i]}: ${fmt(v)}${series.unit ? " " + esc(series.unit) : ""}</title></rect>`;
    bars += `<text x="${cx.toFixed(1)}" y="${(top - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700">${fmt(v)}</text>`;
    bars += `<text x="${cx.toFixed(1)}" y="${(height - 14).toFixed(1)}" text-anchor="middle" font-size="12" fill="${MUTED}">${years[i]}</text>`;
  });
  const ticks = [min, (min + max) / 2, max];
  let grid = "";
  ticks.forEach((t) => {
    grid += `<line x1="${padL}" y1="${y(t).toFixed(1)}" x2="${width - padR}" y2="${y(t).toFixed(1)}" stroke="${LINE}" stroke-width="1" />`;
    grid += `<text x="${padL - 8}" y="${(y(t) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(Math.round(t * 100) / 100)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Diagram batang ${esc(series.label)}">${grid}<line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${width - padR}" y2="${zeroY.toFixed(1)}" stroke="${FOREST}" stroke-width="1.5" />${bars}</svg>`;
}

export function lineChart(series, opts = {}) {
  const width = opts.width || 720;
  const height = opts.height || 320;
  const padL = 52, padR = 24, padT = 28, padB = 38;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const years = series.years;
  const values = series.values;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const pad = (max - min) * 0.15 || 1;
  const lo = min - pad, hi = max + pad;
  const x = (i) => padL + (plotW * i) / Math.max(values.length - 1, 1);
  const y = (v) => padT + plotH - ((v - lo) / (hi - lo)) * plotH;
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  let dots = "";
  values.forEach((v, i) => {
    dots += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="5" fill="${GOLD}" stroke="${FOREST}" stroke-width="2"><title>${years[i]}: ${fmt(v)}${series.unit ? " " + esc(series.unit) : ""}</title></circle>`;
    dots += `<text x="${x(i).toFixed(1)}" y="${(y(v) - 11).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700">${fmt(v)}</text>`;
    dots += `<text x="${x(i).toFixed(1)}" y="${(height - 14).toFixed(1)}" text-anchor="middle" font-size="12" fill="${MUTED}">${years[i]}</text>`;
  });
  const ticks = [lo, (lo + hi) / 2, hi];
  let grid = "";
  ticks.forEach((t) => {
    grid += `<line x1="${padL}" y1="${y(t).toFixed(1)}" x2="${width - padR}" y2="${y(t).toFixed(1)}" stroke="${LINE}" stroke-width="1" />`;
    grid += `<text x="${padL - 8}" y="${(y(t) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(Math.round(t * 10) / 10)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Diagram garis ${esc(series.label)}">${grid}<polyline points="${points}" fill="none" stroke="${FOREST}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" />${dots}</svg>`;
}

export function donutChart(parts, opts = {}) {
  const size = opts.size || 320;
  const cx = size / 2, cy = size / 2;
  const r = size / 2 - 34;
  const inner = r * 0.62;
  const total = parts.reduce((a, p) => a + p.value, 0) || 1;
  const colors = [FOREST, GOLD, FOREST_LIGHT, "#7A9B8A"];
  let start = -Math.PI / 2;
  let slices = "";
  parts.forEach((p, i) => {
    const frac = p.value / total;
    const end = start + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(start), y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end), y2 = cy + r * Math.sin(end);
    const ix2 = cx + inner * Math.cos(end), iy2 = cy + inner * Math.sin(end);
    const ix1 = cx + inner * Math.cos(start), iy1 = cy + inner * Math.sin(start);
    slices += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${ix2.toFixed(1)} ${iy2.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${ix1.toFixed(1)} ${iy1.toFixed(1)} Z" fill="${colors[i % colors.length]}"><title>${esc(p.label)}: ${fmt(p.value)} ${esc(p.unit || "")}</title></path>`;
    const mid = (start + end) / 2;
    const lx = Math.min(Math.max(cx + (r + 18) * Math.cos(mid), 52), size - 52);
    const ly = cy + (r + 18) * Math.sin(mid);
    slices += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700">${esc(p.label)} ${fmt(p.value)}</text>`;
    start = end;
  });
  const legend = parts.map((p, i) =>
    `<div style="display:flex;gap:8px;align-items:center;margin:4px 0;"><span style="width:14px;height:14px;border-radius:3px;background:${colors[i % colors.length]};display:inline-block;"></span><span>${esc(p.label)} — <strong>${fmt(p.value)} ${esc(p.unit || "")}</strong> (${fmt(Math.round((p.value / total) * 1000) / 10)}%)</span></div>`
  ).join("");
  const center = `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="22" font-weight="700" fill="${FOREST}">${fmt(Math.round(total * 100) / 100)}</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(parts[0]?.unit || "juta jiwa")} total</text>`;
  return `<div class="donut-wrap" style="display:flex;gap:24px;align-items:center;flex-wrap:wrap;"><svg viewBox="0 0 ${size} ${size}" style="max-width:320px;" role="img" aria-label="Diagram donat">${slices}${center}</svg><div>${legend}</div></div>`;
}
