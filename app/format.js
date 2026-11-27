// format.js — turning raw numbers into the words a reader expects:
// thousands separators, compact millions, percents and rupiah.

// 48274162 -> "48,274,162"
export function fmtInt(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// 48274162 -> "48.3 million"; 701814 -> "701,814"
export function fmtPeople(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + ' million';
  return fmtInt(n);
}

// 22139 -> "22,139"
export function fmtTrillion(n) {
  return fmtInt(n);
}

// A value with a fixed number of decimals: 2.86 -> "2.86", -0.09 -> "−0.09"
export function fmtFixed(n, decimals) {
  const s = Math.abs(n).toFixed(decimals);
  return (n < 0 ? '−' : '') + s;
}

// 5.03 -> "5.03%"
export function fmtPct(n, decimals = 2) {
  return fmtFixed(n, decimals) + '%';
}

// People per km², rounded to a whole number with separators.
export function fmtDensity(population, areaKm2) {
  return fmtInt(population / areaKm2);
}

// A province's share of the 2020 census total, one decimal: "17.9%"
export function fmtShare(part, whole) {
  return (100 * part / whole).toFixed(1) + '%';
}
