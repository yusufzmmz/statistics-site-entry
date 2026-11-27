// charts.js — the site's charts, drawn as inline SVG from the data in
// data.js. No library: three small builders (columns, line, horizontal bars)
// cover every chart on the site, each returning an SVG string the views drop
// into the page. Every chart carries its values as text, so a screenshot of
// it still reads on its own.

const INK = '#17324a';
const ACCENT = '#c8402a';
const TEAL = '#14707e';
const GRID = '#ddd5c6';

// Escape a label for safe use inside SVG text.
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

// Vertical columns with value labels and a baseline. `format` turns a raw
// value into its label; negative values hang below the baseline.
export function columnChart(points, { width = 640, height = 260, color = TEAL, format = (v) => v } = {}) {
  const padL = 8, padR = 8, padT = 22, padB = 26;
  const plotW = width - padL - padR, plotH = height - padT - padB;
  const max = Math.max(...points.map((p) => p.value), 0);
  const min = Math.min(...points.map((p) => p.value), 0);
  const span = (max - min) || 1;
  const zeroY = padT + (max / span) * plotH;
  const step = plotW / points.length;
  const barW = Math.min(54, step * 0.62);
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">`;
  out += `<line x1="${padL}" y1="${zeroY}" x2="${width - padR}" y2="${zeroY}" stroke="${INK}" stroke-width="1.4"/>`;
  points.forEach((p, i) => {
    const cx = padL + step * i + step / 2;
    const h = Math.abs(p.value / span) * plotH;
    const y = p.value >= 0 ? zeroY - h : zeroY;
    const fill = p.value < 0 ? ACCENT : color;
    out += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${Math.max(h, 1).toFixed(1)}" rx="3" fill="${fill}"/>`;
    const labelY = p.value >= 0 ? y - 6 : y + h + 14;
    out += `<text x="${cx}" y="${labelY}" text-anchor="middle" class="chart-value">${esc(format(p.value))}</text>`;
    out += `<text x="${cx}" y="${height - 8}" text-anchor="middle" class="chart-label">${esc(p.label)}</text>`;
  });
  return out + '</svg>';
}

// A line with dots and value labels, for rates that move a little each year.
export function lineChart(points, { width = 640, height = 260, color = ACCENT, format = (v) => v } = {}) {
  const padL = 30, padR = 16, padT = 24, padB = 26;
  const plotW = width - padL - padR, plotH = height - padT - padB;
  const values = points.map((p) => p.value);
  let lo = Math.min(...values), hi = Math.max(...values);
  const pad = (hi - lo) * 0.25 || 1;
  lo -= pad; hi += pad;
  const x = (i) => padL + (points.length === 1 ? plotW / 2 : (i / (points.length - 1)) * plotW);
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * plotH;
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">`;
  for (let g = 0; g <= 2; g++) {
    const gy = padT + (g / 2) * plotH;
    out += `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" stroke="${GRID}" stroke-width="1"/>`;
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  out += `<path d="${path}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linejoin="round"/>`;
  points.forEach((p, i) => {
    out += `<circle cx="${x(i)}" cy="${y(p.value)}" r="3.6" fill="${color}"/>`;
    out += `<text x="${x(i)}" y="${y(p.value) - 10}" text-anchor="middle" class="chart-value">${esc(format(p.value))}</text>`;
    out += `<text x="${x(i)}" y="${height - 8}" text-anchor="middle" class="chart-label">${esc(p.label)}</text>`;
  });
  return out + '</svg>';
}

// Horizontal bars for rankings (provinces, industries): label on the left,
// bar in the middle, value at the end of the bar.
export function rankBars(rows, { width = 640, color = TEAL, format = (v) => v } = {}) {
  const rowH = 30, labelW = 168, valueW = 86;
  const height = rows.length * rowH + 6;
  const plotW = width - labelW - valueW;
  const max = Math.max(...rows.map((r) => r.value), 1);
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">`;
  rows.forEach((r, i) => {
    const y = i * rowH + 5;
    const w = Math.max((r.value / max) * plotW, 2);
    out += `<text x="${labelW - 10}" y="${y + 15}" text-anchor="end" class="chart-label chart-label-left">${esc(r.label)}</text>`;
    out += `<rect x="${labelW}" y="${y}" width="${w.toFixed(1)}" height="19" rx="3" fill="${r.color || color}"/>`;
    out += `<text x="${labelW + w + 8}" y="${y + 15}" class="chart-value">${esc(format(r.value))}</text>`;
  });
  return out + '</svg>';
}
