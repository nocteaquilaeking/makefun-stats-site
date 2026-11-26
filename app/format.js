// format.js — one place that turns raw dataset values into the strings the
// site prints, so a figure is formatted identically on cards, charts, tables
// and country pages.

const THOUSANDS = new Intl.NumberFormat('en-US');

export function formatValue(kind, value) {
  if (value === null || value === undefined) return '—';
  switch (kind) {
    case 'text':
      return String(value);
    case 'millions':
      return value >= 100 ? THOUSANDS.format(Math.round(value)) : value.toFixed(1);
    case 'usdBn':
      return value >= 1000 ? '$' + (value / 1000).toFixed(2) + 'T' : '$' + THOUSANDS.format(Math.round(value)) + 'B';
    case 'usd':
      return '$' + THOUSANDS.format(Math.round(value));
    case 'years1':
      return value.toFixed(1);
    case 'pct1':
      return value.toFixed(1) + '%';
    case 'rate2':
      return value.toFixed(2);
    case 'rate1':
      return value.toFixed(1);
    case 'km2':
      return THOUSANDS.format(Math.round(value));
    case 'density':
      return value >= 100 ? THOUSANDS.format(Math.round(value)) : value.toFixed(1);
    default:
      return String(value);
  }
}

// Short axis tick for charts: keeps the same units as formatValue but drops
// symbols that crowd an axis.
export function formatTick(kind, value) {
  switch (kind) {
    case 'millions':
      return value >= 1000 ? (value / 1000).toFixed(1) + 'B' : formatValue(kind, value) + 'M';
    case 'usdBn':
      return value >= 1000 ? (value / 1000).toFixed(1) + 'T' : Math.round(value) + 'B';
    case 'usd':
      return value >= 1000 ? Math.round(value / 1000) + 'k' : String(Math.round(value));
    case 'pct1':
      return Math.round(value) + '%';
    default:
      return formatValue(kind, value);
  }
}

export function formatChange(first, last) {
  if (!first) return '—';
  const pct = ((last - first) / first) * 100;
  const sign = pct > 0 ? '+' : '';
  return sign + pct.toFixed(Math.abs(pct) >= 100 ? 0 : 1) + '%';
}
