// charts.js — dependency-free SVG charts drawn from the dataset: multi-line
// trend charts with labelled ends, and ranked horizontal bar charts. Every
// chart is inline SVG, so it prints crisply at desktop and phone widths and
// needs no canvas, library or network.

import { formatTick, formatValue } from './format.js';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

// A "nice" axis ceiling: rounds max up to 1 / 1.25 / 1.5 / 2 / 2.5 / 3 / 4 / 5
// / 6 / 8 / 10 times a power of ten, so gridlines land on readable numbers.
function niceCeil(max) {
  if (max <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const steps = [1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
  for (const s of steps) {
    if (max <= s * pow) return s * pow;
  }
  return 10 * pow;
}

// seriesList: [{ code, name, color, points: [[year, value], ...] }]
// Returns an SVG string with gridlines, year ticks and end labels showing
// each series' code and latest value.
export function lineChart(seriesList, kind, opts = {}) {
  const width = 720;
  const height = opts.height || 300;
  const padL = 52;
  const padR = 86;
  const padT = 14;
  const padB = 28;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  let minYear = Infinity;
  let maxYear = -Infinity;
  let maxVal = 0;
  for (const s of seriesList) {
    for (const [year, value] of s.points) {
      if (year < minYear) minYear = year;
      if (year > maxYear) maxYear = year;
      if (value > maxVal) maxVal = value;
    }
  }
  const top = niceCeil(maxVal * 1.05);
  const x = (year) => padL + ((year - minYear) / (maxYear - minYear)) * plotW;
  const y = (value) => padT + plotH - (value / top) * plotH;

  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart">`;

  const gridSteps = 4;
  for (let i = 0; i <= gridSteps; i++) {
    const value = (top / gridSteps) * i;
    const gy = y(value);
    svg += `<line class="grid-line" x1="${padL}" y1="${gy}" x2="${padL + plotW}" y2="${gy}"/>`;
    svg += `<text class="axis-label" x="${padL - 7}" y="${gy + 4}" text-anchor="end">${esc(formatTick(kind, value))}</text>`;
  }
  svg += `<line class="axis-line" x1="${padL}" y1="${padT + plotH}" x2="${padL + plotW}" y2="${padT + plotH}"/>`;

  const years = [...new Set(seriesList.flatMap((s) => s.points.map((p) => p[0])))].sort((a, b) => a - b);
  for (const year of years) {
    svg += `<text class="axis-label" x="${x(year)}" y="${padT + plotH + 19}" text-anchor="middle">${year}</text>`;
  }

  // End labels can collide when two series finish close together; walk them
  // top to bottom and push each at least 15px below the previous one.
  const ends = seriesList
    .map((s) => {
      const last = s.points[s.points.length - 1];
      return { s, year: last[0], value: last[1], ly: y(last[1]) };
    })
    .sort((a, b) => a.ly - b.ly);
  for (let i = 1; i < ends.length; i++) {
    if (ends[i].ly < ends[i - 1].ly + 15) ends[i].ly = ends[i - 1].ly + 15;
  }

  for (const s of seriesList) {
    const d = s.points.map(([year, value], i) => `${i === 0 ? 'M' : 'L'}${x(year).toFixed(1)},${y(value).toFixed(1)}`).join(' ');
    svg += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`;
    for (const [year, value] of s.points) {
      svg += `<circle cx="${x(year)}" cy="${y(value)}" r="3" fill="${s.color}"/>`;
    }
  }
  for (const e of ends) {
    svg += `<text class="series-end" x="${padL + plotW + 8}" y="${e.ly + 4}" fill="${e.s.color}">${esc(e.s.code)} ${esc(formatValue(kind, e.value))}</text>`;
  }

  svg += '</svg>';
  return svg;
}

// items: [{ name, value, color, highlight }] — drawn sorted, largest first.
export function barChart(items, kind) {
  const rowH = 27;
  const width = 720;
  const padL = 128;
  const padR = 96;
  const height = items.length * rowH + 8;
  const maxVal = Math.max(...items.map((i) => i.value), 0);
  const top = niceCeil(maxVal);
  const plotW = width - padL - padR;

  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart">`;
  items.forEach((item, i) => {
    const ry = i * rowH + 4;
    const w = Math.max(2, (item.value / top) * plotW);
    const weight = item.highlight ? ' font-weight="700"' : '';
    svg += `<text class="bar-name" x="${padL - 8}" y="${ry + 14}" text-anchor="end"${weight}>${esc(item.name)}</text>`;
    svg += `<rect x="${padL}" y="${ry + 3}" width="${w.toFixed(1)}" height="13" rx="3" fill="${item.color}"/>`;
    svg += `<text class="bar-value" x="${padL + w + 7}" y="${ry + 14}">${esc(formatValue(kind, item.value))}</text>`;
  });
  svg += '</svg>';
  return svg;
}

// Tiny inline trend for country cards: just the polyline, no axes.
export function sparkline(points, color) {
  const width = 120;
  const height = 30;
  const values = points.map((p) => p[1]);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const stepX = width / (points.length - 1);
  const d = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${(i * stepX).toFixed(1)},${(height - 3 - ((p[1] - min) / span) * (height - 6)).toFixed(1)}`)
    .join(' ');
  return `<svg viewBox="0 0 ${width} ${height}" width="120" height="30" aria-hidden="true"><path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"/></svg>`;
}
