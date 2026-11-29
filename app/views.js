// views.js — one renderer per page. Each takes the <main> element and fills
// it from data.js; charts come from charts.js, numbers are formatted by
// format.js. The provinces page keeps its own small state (search, sort,
// the two provinces being compared) so its controls can re-render the table
// without a page load.

import {
  META, HEADLINES, POPULATION_SERIES, GDP_SERIES, GROWTH_SERIES,
  INFLATION_2025, INFLATION_ANNUAL, POVERTY_LINE_MONTHLY, AVG_WAGE_MONTHLY,
  UMP_2025, UMP_AVG_2025, ASEAN_GDP_PC_2024, DECADE,
  POVERTY_SERIES, UNEMPLOYMENT_SERIES, HDI_SERIES,
  HDI_PARTS_2025, SECTOR_SHARES, TRADE_2024, LABOUR_2025, DEMOGRAPHY_2025,
  PROVINCES, CENSUS_TOTAL_2020, SOURCES,
} from './data.js';
import { columnChart, lineChart, rankBars } from './charts.js';
import { fmtInt, fmtPeople, fmtPct, fmtFixed, fmtDensity, fmtShare } from './format.js';

function headlineCards() {
  return `<div class="cards">${HEADLINES.map((h, i) => `
    <article class="card${i % 3 === 1 ? ' hot' : ''}">
      <div class="card-label">${h.label}</div>
      <div class="card-value">${h.decimals === 0 ? fmtInt(h.value) : fmtFixed(h.value, h.decimals)} <small>${h.unit}</small></div>
      <div class="card-period">${h.period}</div>
      <p class="card-delta">${h.delta}</p>
      <div class="card-source">Source: ${h.source}</div>
    </article>`).join('')}</div>`;
}

function chartBox(title, sub, chart, source) {
  return `<section class="chart-box"><h3>${title}</h3><p class="chart-sub">${sub}</p>${chart}<p class="src">${source}</p></section>`;
}

export function viewOverview(app) {
  const popChart = columnChart(
    POPULATION_SERIES.map((p) => ({ label: String(p.year), value: p.value })),
    { format: (v) => v.toFixed(0) + 'M', color: '#14707e', height: 208 });
  const growthChart = columnChart(
    GROWTH_SERIES.map((p) => ({ label: String(p.year), value: p.value })),
    { format: (v) => fmtPct(v, 1), color: '#14707e' });
  const inflationChart = lineChart(
    INFLATION_2025.map((p) => ({ label: p.month, value: p.value })),
    { format: (v) => fmtPct(v, 1) });
  app.innerHTML = `
    <p class="eyebrow">National statistics · Republic of Indonesia</p>
    <h1>Indonesia, measured.</h1>
    <p class="lede">One country of 17,000 islands and 284 million people, told in its official numbers —
    population, prices, jobs, poverty and output, each figure with the source and year it came from.</p>
    ${headlineCards()}
    ${chartBox('A nation still growing', 'Population at each census and the latest mid-year estimate, millions of people',
      popChart, 'Source: BPS Population Censuses 1971–2020; mid-year estimate 2025 (284.44 million).')}
    <div class="two-col">
      ${chartBox('Growth holds near 5%', 'Real GDP growth, % year on year', growthChart, 'Source: BPS national accounts. The 2020 bar is the pandemic contraction.')}
      ${chartBox('Inflation through 2025', 'Consumer prices, % year on year, by month', inflationChart, 'Source: BPS CPI release, October 2025. February 2025 saw slight deflation (−0.09%).')}
    </div>
    <h2>The country at a glance</h2>
    <div class="fact-grid">
      <div class="fact"><div class="fact-k">Capital</div><div class="fact-v">${META.capital}</div></div>
      <div class="fact"><div class="fact-k">Provinces</div><div class="fact-v">${META.provinceCount}</div></div>
      <div class="fact"><div class="fact-k">Land area</div><div class="fact-v">${fmtInt(META.landAreaKm2)} km²</div></div>
      <div class="fact"><div class="fact-k">Islands</div><div class="fact-v">17,000+</div></div>
      <div class="fact"><div class="fact-k">Ethnic groups</div><div class="fact-v">1,300+</div></div>
      <div class="fact"><div class="fact-k">Living languages</div><div class="fact-v">700+</div></div>
      <div class="fact"><div class="fact-k">Time zones</div><div class="fact-v">3</div></div>
      <div class="fact"><div class="fact-k">Currency</div><div class="fact-v">Rupiah (Rp)</div></div>
    </div>
    <h2>Explore the numbers</h2>
    <p class="note"><a class="row-link" href="#/people">People →</a> how many Indonesians there are, where they live, how long they live and how they are doing.<br>
    <a class="row-link" href="#/economy">Economy →</a> what the country produces, what things cost, and who has work.<br>
    <a class="row-link" href="#/provinces">Provinces →</a> every province of the 2020 census, searchable and sortable, with a two-province comparison.<br>
    <a class="row-link" href="#/prices">Prices →</a> what things cost, what a month's pay is worth, and the minimum wage in every province.<br>
    <a class="row-link" href="#/world">Indonesia in the world →</a> the country against its neighbours, and ten years of change in one table.<br>
    <a class="row-link" href="#/sources">Sources →</a> the publisher and release behind every figure on this site.</p>`;
}

export function viewPeople(app) {
  const top = [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, 10);
  const provBars = rankBars(
    top.map((p) => ({ label: p.name, value: p.population })),
    { format: (v) => (v / 1e6).toFixed(1) + 'M' });
  const ageingChart = columnChart(
    [{ label: '2010', value: 7.59 }, { label: '2025', value: 11.97 }],
    { format: (v) => fmtPct(v, 1), color: '#c8402a' });
  const hdiChart = lineChart(
    HDI_SERIES.map((p) => ({ label: String(p.year), value: p.value })),
    { format: (v) => v.toFixed(1), color: '#14707e' });
  const povertyChart = lineChart(
    POVERTY_SERIES.map((p) => ({ label: String(p.year), value: p.value })),
    { format: (v) => fmtPct(v, 1) });
  app.innerHTML = `
    <p class="eyebrow">People</p>
    <h1>284 million people, and who they are</h1>
    <p class="lede">Indonesia is the world's fourth most populous country. Its people are young enough
    that two in three are of working age — and old enough, now, that ageing has begun.</p>
    <div class="big-stats">${DEMOGRAPHY_2025.map((d) => `
      <div class="big-stat"><div class="k">${d.label}</div><div class="v">${d.value}</div><p class="note">${d.note}</p></div>`).join('')}
    </div>
    <p class="src">Source: BPS 2025 Intercensal Survey (SUPAS).</p>
    ${chartBox('Where Indonesians live', 'The ten largest provinces, 2020 Population Census, millions of people',
      provBars, 'Source: BPS, 2020 Population Census. West Java alone holds 48.3 million people — more than Spain. All 34 census provinces are on the Provinces page.')}
    <div class="two-col">
      ${chartBox('An ageing nation', 'Share of the population aged 60 and over, %', ageingChart, 'Source: BPS — 2010 Census and SUPAS 2025.')}
      <section class="chart-box"><h3>One island, half the nation</h3>
      <p class="chart-sub">Java's share of the population, 2025</p>
      <p style="font:700 44px Georgia,serif;margin:10px 0 2px">55.65%</p>
      <p class="note">Six of the 38 provinces sit on Java, an island smaller than Great Britain, and hold over
      158 million people. Jakarta, the capital, counted 10.56 million in the 2020 census — and more
      commute in every working day.</p>
      <p class="src">Source: BPS SUPAS 2025; 2020 Population Census.</p></section>
    </div>
    <h2>How people are doing</h2>
    <p class="lede">Human development has risen every year of this decade, through the pandemic and out of it.</p>
    ${chartBox('Human Development Index', 'BPS Indeks Pembangunan Manusia, 0–100 scale (“high” begins at 70)',
      hdiChart, 'Source: BPS, Indeks Pembangunan Manusia 2025. Jakarta province scores highest, 85.05 in 2025.')}
    <table class="data"><thead><tr><th>What goes into the 2025 index</th><th class="num">Value</th></tr></thead>
    <tbody>${HDI_PARTS_2025.map((r) => `<tr><td>${r.label}</td><td class="num">${r.value}</td></tr>`).join('')}</tbody></table>
    ${chartBox('Poverty is falling', 'Share of the population below the national poverty line, March of each year, %',
      povertyChart, 'Source: BPS Susenas. The line was Rp609,160 per person per month in March 2025; by September 2025 the rate had fallen further, to 8.25% (23.36 million people) — the lowest in decades.')}
    <p class="note">Read poverty with its definition: the BPS line buys a basic food and non-food basket.
    Measured against the World Bank's US$8.30-a-day line for upper-middle-income countries, far more
    Indonesians count as poor — the Sources page explains the difference.</p>`;
}

export function viewEconomy(app) {
  const gdpChart = columnChart(
    GDP_SERIES.map((p) => ({ label: String(p.year), value: p.value })),
    { format: (v) => fmtInt(v), color: '#14707e' });
  const sectorBars = rankBars(
    SECTOR_SHARES.map((s) => ({ label: s.label, value: s.value })),
    { format: (v) => fmtPct(v, 1) });
  const jobsChart = lineChart(
    UNEMPLOYMENT_SERIES.map((p) => ({ label: String(p.year), value: p.value })),
    { format: (v) => fmtPct(v, 1), color: '#14707e' });
  const inflationChart = lineChart(
    INFLATION_2025.map((p) => ({ label: p.month, value: p.value })),
    { format: (v) => fmtPct(v, 1) });
  app.innerHTML = `
    <p class="eyebrow">Economy</p>
    <h1>Southeast Asia's largest economy</h1>
    <p class="lede">Indonesia produces about US$1.4 trillion of goods and services a year. Growth has
    settled near 5%, inflation sits inside the central bank's target band, and open unemployment
    is the lowest in decades — though most work is still informal.</p>
    ${chartBox('Output, in rupiah', 'GDP at current prices, Rp trillion', gdpChart,
      'Source: BPS national accounts. In US dollars the World Bank values 2024 GDP at $1.396 trillion; GDP per person was Rp78.6 million (about $4,960) in 2024.')}
    ${chartBox('What the economy is made of', 'Largest industries by share of GDP, 2024, %', sectorBars,
      'Source: BPS national accounts, 2024. Manufacturing — much of it processing Indonesia’s nickel, palm oil and timber — is the largest single industry at 18.98%.')}
    <div class="two-col">
      ${chartBox('Prices in 2025', 'Inflation, % year on year, by month', inflationChart,
        'Source: BPS CPI. Bank Indonesia targets 2.5% ± 1%; October’s 2.86% was driven by gold jewellery and red chillies.')}
      ${chartBox('Finding work', 'Open unemployment rate, August of each year, %', jobsChart,
        'Source: BPS Sakernas labour force survey. The 2020 reading is the pandemic August.')}
    </div>
    <h2>Trade with the world</h2>
    <div class="big-stats">
      <div class="big-stat"><div class="k">Exports, 2024</div><div class="v">US$${TRADE_2024.exports}B</div><p class="note">Coal, palm oil, iron and steel, and nickel products lead.</p></div>
      <div class="big-stat"><div class="k">Imports, 2024</div><div class="v">US$${TRADE_2024.imports}B</div><p class="note">Machinery, fuel and raw materials for industry.</p></div>
      <div class="big-stat"><div class="k">Trade surplus, 2024</div><div class="v">US$${TRADE_2024.balance}B</div><p class="note">A surplus every year since 2020.</p></div>
      <div class="big-stat"><div class="k">Average exchange rate, 2024</div><div class="v">Rp15,855</div><p class="note">Per US dollar, annual average.</p></div>
    </div>
    <p class="src">Source: BPS foreign trade statistics, 2024; exchange rate, World Bank / Bank Indonesia.</p>
    <h2>Work, honestly counted</h2>
    <div class="table-scroll"><table class="data"><thead><tr><th>August 2025</th><th class="num">Figure</th><th>What it means</th></tr></thead>
    <tbody>${LABOUR_2025.map((r) => `<tr><td>${r.label}</td><td class="num">${r.value}</td><td>${r.note}</td></tr>`).join('')}</tbody></table></div>
    <p class="note">The headline unemployment rate counts anyone who worked at least one hour in the
    survey week as employed. The fuller picture is in the table: most Indonesian workers are informal —
    no contract, no social security — and one in thirteen is underemployed.</p>`;
}

// --- Provinces page state -------------------------------------------------
const provState = { query: '', group: 'All', sortKey: 'population', sortDir: -1, cmpA: 'west-java', cmpB: 'jakarta' };

function provinceRows() {
  const q = provState.query.trim().toLowerCase();
  let rows = PROVINCES.filter((p) =>
    (provState.group === 'All' || p.group === provState.group) &&
    (q === '' || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)));
  const key = provState.sortKey;
  const val = (p) => key === 'density' ? p.population / p.areaKm2 : key === 'name' ? p.name : p[key];
  rows.sort((a, b) => {
    const va = val(a), vb = val(b);
    return (typeof va === 'string' ? va.localeCompare(vb) : va - vb) * provState.sortDir;
  });
  return rows;
}

function comparePanel() {
  const a = PROVINCES.find((p) => p.slug === provState.cmpA);
  const b = PROVINCES.find((p) => p.slug === provState.cmpB);
  const side = (p) => p ? `
    <div class="side"><h3><a class="row-link" href="#/province/${p.slug}">${p.name}</a></h3>
    <dl>
      <dt>Capital</dt><dd>${p.capital}</dd>
      <dt>Population (2020)</dt><dd>${fmtInt(p.population)}</dd>
      <dt>Share of Indonesia</dt><dd>${fmtShare(p.population, CENSUS_TOTAL_2020)}</dd>
      <dt>Land area</dt><dd>${fmtInt(p.areaKm2)} km²</dd>
      <dt>Density</dt><dd>${fmtDensity(p.population, p.areaKm2)} people/km²</dd>
    </dl></div>` : '<div class="side"><p class="empty">Pick a province to compare.</p></div>';
  return `<div class="compare">${side(a)}<div class="vs">against</div>${side(b)}</div>`;
}

export function viewProvinces(app) {
  const groups = ['All', ...new Set(PROVINCES.map((p) => p.group))];
  const options = (sel) => PROVINCES.map((p) =>
    `<option value="${p.slug}"${p.slug === sel ? ' selected' : ''}>${p.name}</option>`).join('');
  const rows = provinceRows();
  app.innerHTML = `
    <p class="eyebrow">Provinces</p>
    <h1>Every province, one census</h1>
    <p class="lede">The 2020 Population Census counted 270,203,917 people across the 34 provinces of the
    day. Papua has since been divided into six provinces, taking Indonesia to 38 — the table keeps the
    census boundaries so every figure is part of one consistent count.</p>
    <div class="controls">
      <input type="search" id="prov-search" placeholder="Search a province or capital…" value="${provState.query}" aria-label="Search provinces">
      <select id="prov-group" aria-label="Island group">${groups.map((g) =>
        `<option${g === provState.group ? ' selected' : ''}>${g}</option>`).join('')}</select>
      <span class="note">${rows.length} of ${PROVINCES.length} provinces</span>
    </div>
    <div class="controls">
      <label>Compare <select id="cmp-a">${options(provState.cmpA)}</select></label>
      <label>with <select id="cmp-b">${options(provState.cmpB)}</select></label>
    </div>
    <div id="compare-slot">${comparePanel()}</div>
    <div class="table-scroll"><table class="data"><thead><tr>
      <th><button class="sort" data-sort="name">Province</button></th>
      <th>Capital</th><th>Island group</th>
      <th class="num"><button class="sort" data-sort="population">Population, 2020</button></th>
      <th class="num">Share</th>
      <th class="num"><button class="sort" data-sort="areaKm2">Area, km²</button></th>
      <th class="num"><button class="sort" data-sort="density">People per km²</button></th>
    </tr></thead>
    <tbody>${rows.map((p) => `<tr>
      <td><a class="row-link" href="#/province/${p.slug}">${p.name}</a></td>
      <td>${p.capital}</td><td>${p.group}</td>
      <td class="num">${fmtInt(p.population)}</td>
      <td class="num">${fmtShare(p.population, CENSUS_TOTAL_2020)}</td>
      <td class="num">${fmtInt(p.areaKm2)}</td>
      <td class="num">${fmtDensity(p.population, p.areaKm2)}</td>
    </tr>`).join('')}</tbody></table></div>
    <p class="src">Source: BPS, 2020 Population Census and BPS land areas. Densities are the census count divided by land area.
    West Java is still the largest province in the mid-2025 estimate, at 50.76 million people.</p>`;

  const rerender = () => viewProvinces(app);
  app.querySelector('#prov-search').addEventListener('input', (e) => {
    provState.query = e.target.value; rerender();
    const el = app.querySelector('#prov-search');
    el.focus(); el.setSelectionRange(el.value.length, el.value.length);
  });
  app.querySelector('#prov-group').addEventListener('change', (e) => { provState.group = e.target.value; rerender(); });
  app.querySelector('#cmp-a').addEventListener('change', (e) => { provState.cmpA = e.target.value; rerender(); });
  app.querySelector('#cmp-b').addEventListener('change', (e) => { provState.cmpB = e.target.value; rerender(); });
  app.querySelectorAll('button.sort').forEach((btn) => btn.addEventListener('click', () => {
    const k = btn.dataset.sort;
    if (provState.sortKey === k) provState.sortDir *= -1;
    else { provState.sortKey = k; provState.sortDir = k === 'name' ? 1 : -1; }
    rerender();
  }));
}

export function viewProvince(app, slug) {
  const p = PROVINCES.find((x) => x.slug === slug);
  if (!p) { app.innerHTML = '<h1>Province not found</h1><p class="note"><a href="#/provinces">Back to all provinces</a></p>'; return; }
  const byPop = [...PROVINCES].sort((a, b) => b.population - a.population);
  const popRank = byPop.indexOf(p) + 1;
  const byDensity = [...PROVINCES].sort((a, b) => b.population / b.areaKm2 - a.population / a.areaKm2);
  const densityRank = byDensity.indexOf(p) + 1;
  const groupRows = PROVINCES.filter((x) => x.group === p.group)
    .sort((a, b) => b.population - a.population)
    .map((x) => ({ label: x.name, value: x.population, color: x.slug === p.slug ? '#c8402a' : '#14707e' }));
  const groupChart = rankBars(groupRows, { format: (v) => fmtPeople(v) });
  app.innerHTML = `
    <p class="crumb"><a href="#/provinces">← All provinces</a></p>
    <p class="eyebrow">${p.group}</p>
    <h1>${p.name}</h1>
    <p class="lede">Capital: ${p.capital}. In the 2020 census ${p.name} was the ${popRank}${ordinalSuffix(popRank)}
    most populous of the 34 provinces, and the ${densityRank}${ordinalSuffix(densityRank)} most densely settled.</p>
    <div class="big-stats">
      <div class="big-stat"><div class="k">Population, 2020</div><div class="v">${fmtInt(p.population)}</div></div>
      <div class="big-stat"><div class="k">Share of Indonesia</div><div class="v">${fmtShare(p.population, CENSUS_TOTAL_2020)}</div></div>
      <div class="big-stat"><div class="k">Land area</div><div class="v">${fmtInt(p.areaKm2)} km²</div></div>
      <div class="big-stat"><div class="k">Density</div><div class="v">${fmtDensity(p.population, p.areaKm2)}/km²</div></div>
    </div>
    ${chartBox(`${p.name} among the ${p.group} provinces`, 'Population, 2020 Population Census', groupChart,
      'Source: BPS, 2020 Population Census. The red bar is ' + p.name + '.')}
    <p class="note"><a class="row-link" href="#/provinces">Compare ${p.name} with another province →</a></p>`;
}

function ordinalSuffix(n) {
  if (n % 100 >= 11 && n % 100 <= 13) return 'th';
  return { 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th';
}

// --- Prices page state ---------------------------------------------------
// The pay calculator keeps its own small state so typing a pay never
// loses the province the reader picked.
const payState = { pay: '', province: 'Jakarta' };

function payResult() {
  const pay = Number(payState.pay);
  if (!pay || pay <= 0) return '<p class="note">Type a monthly pay above to see where it stands.</p>';
  const ump = UMP_2025.find((u) => u.province === payState.province) || UMP_2025[0];
  const times = (base) => (pay / base).toFixed(1) + '×';
  const verdict = pay < POVERTY_LINE_MONTHLY
    ? 'Below the national poverty line — a pay this size does not reach the cost of the basic basket BPS prices each March.'
    : pay < ump.value
      ? `Below the 2025 minimum wage in ${ump.province} (Rp${fmtInt(ump.value)}). An employer there must legally pay at least that much for full-time work.`
      : pay < AVG_WAGE_MONTHLY
        ? `Above the ${ump.province} minimum wage, below the national average wage — the middle of the Indonesian pay ladder.`
        : pay < UMP_2025[0].value
          ? 'Above the national average wage, and above every provincial minimum wage except Jakarta’s.'
          : 'Above even Jakarta’s minimum wage — the highest in the country.';
  return `<div class="big-stats">
      <div class="big-stat"><div class="k">Against the poverty line</div><div class="v">${times(POVERTY_LINE_MONTHLY)}</div><p class="note">The line is Rp${fmtInt(POVERTY_LINE_MONTHLY)} a month (March 2025).</p></div>
      <div class="big-stat"><div class="k">Against the average wage</div><div class="v">${times(AVG_WAGE_MONTHLY)}</div><p class="note">Average employee wage, Rp${fmtInt(AVG_WAGE_MONTHLY)} (August 2025).</p></div>
      <div class="big-stat"><div class="k">Against the ${ump.province} minimum</div><div class="v">${times(ump.value)}</div><p class="note">UMP 2025 in ${ump.province}: Rp${fmtInt(ump.value)} a month.</p></div>
      <div class="big-stat"><div class="k">Against Jakarta’s minimum</div><div class="v">${times(UMP_2025[0].value)}</div><p class="note">Rp${fmtInt(UMP_2025[0].value)} — the highest minimum wage in Indonesia.</p></div>
    </div>
    <p class="note"><strong>What it means:</strong> ${verdict}</p>`;
}

export function viewPrices(app) {
  const annualChart = columnChart(
    INFLATION_ANNUAL.map((p) => ({ label: String(p.year), value: p.value })),
    { format: (v) => fmtPct(v, 2), color: '#14707e' });
  const monthlyChart = lineChart(
    INFLATION_2025.map((p) => ({ label: p.month, value: p.value })),
    { format: (v) => fmtPct(v, 2) });
  const umpRows = [...UMP_2025].sort((a, b) => b.value - a.value);
  app.innerHTML = `
    <p class="eyebrow">Prices</p>
    <h1>What things cost, and what pay is worth</h1>
    <p class="lede">Inflation is the number that decides whether a pay rise is a rise at all.
    Prices rose 2.86% in the year to October 2025 — inside the central bank's target band,
    and a long way from the 5.51% spike of 2022.</p>
    ${chartBox('Seven years of inflation', 'Consumer prices, % year on year, calendar year', annualChart,
      'Source: BPS Consumer Price Index. 2022 is the year fuel subsidies were cut.')}
    <div class="two-col">
      ${chartBox('Prices through 2025', 'Consumer prices, % year on year, by month', monthlyChart,
        'Source: BPS CPI release, October 2025. February 2025 saw slight deflation (−0.09%).')}
      <section class="chart-box"><h3>Why October rose</h3>
      <p class="chart-sub">The two items that pushed the index up most</p>
      <p style="font:700 20px Georgia,serif;margin:10px 0 2px">Gold jewellery, red chillies</p>
      <p class="note">Gold follows the world price; chillies follow the harvest and the rain.
      Food prices move the index more than anything else, because food is the largest
      single thing the average household buys.</p>
      <p class="src">Source: BPS, Berita Resmi Statistik No. 93/11/Th. XXVIII.</p></section>
    </div>
    <h2>Where does your pay stand?</h2>
    <p class="lede">Type a monthly pay and pick a province. The calculator measures it against the
    four numbers that decide what it buys: the poverty line, the average wage, that
    province's minimum wage, and Jakarta's — the highest in the country.</p>
    <div class="controls">
      <label>Monthly pay (Rp) <input type="number" id="pay-amount" min="0" step="1000" placeholder="e.g. 4500000" value="${payState.pay}" aria-label="Monthly pay in rupiah"></label>
      <label>in <select id="pay-province" aria-label="Province">${UMP_2025.map((u) =>
        `<option${u.province === payState.province ? ' selected' : ''}>${u.province}</option>`).join('')}</select></label>
    </div>
    <div id="pay-slot">${payResult()}</div>
    <h2>Minimum wages, province by province</h2>
    <p class="lede">Every province sets its own floor, and the floors are far apart: Jakarta's is
    two and a half times Central Java's. The table shows the provinces this site's
    readers look up most; the average across all 38 provinces is Rp${fmtInt(UMP_AVG_2025)}.</p>
    <table class="data"><thead><tr><th>Province</th><th class="num">Minimum wage, 2025</th><th class="num">Against Jakarta</th></tr></thead>
    <tbody>${umpRows.map((u) => `<tr><td>${u.province}</td><td class="num">Rp${fmtInt(u.value)}</td><td class="num">${(100 * u.value / UMP_2025[0].value).toFixed(0)}%</td></tr>`).join('')}</tbody></table>
    <p class="src">Source: Ministry of Manpower, Permenaker No. 16 of 2024 — every province up 6.5% on 2024.
    These are provincial floors; cities and regencies may set higher ones.</p>`;

  const refresh = () => { app.querySelector('#pay-slot').innerHTML = payResult(); };
  app.querySelector('#pay-amount').addEventListener('input', (e) => { payState.pay = e.target.value; refresh(); });
  app.querySelector('#pay-province').addEventListener('change', (e) => { payState.province = e.target.value; refresh(); });
}

export function viewWorld(app) {
  const aseanChart = rankBars(
    ASEAN_GDP_PC_2024.map((c) => ({ label: c.label, value: c.value, color: c.color })),
    { format: (v) => '$' + fmtInt(v) });
  app.innerHTML = `
    <p class="eyebrow">Indonesia in the world</p>
    <h1>Big country, middling pay packet</h1>
    <p class="lede">Indonesia is the world's 16th largest economy and its 4th most populous country —
    but per person it earns far less than its neighbours. The gap is the story of the
    next decade: the same 284 million people, with far more to earn.</p>
    ${chartBox('What one person produces, a year', 'GDP per person, 2024, current US$', aseanChart,
      'Source: World Bank, World Development Indicators (July 2026 update). Indonesia is the red bar.')}
    <p class="note">Read the dollars twice. At market exchange rates an Indonesian produces about $4,958
    a year — a sixth of a Malaysian, a nineteenth of a Singaporean. At purchasing-power parity,
    which asks what the money buys at home, Indonesia stands at about $16,450 a person, nearly
    level with Vietnam ($16,386) and ahead of the Philippines ($11,794). Both are true; they
    answer different questions, and this site shows both.</p>
    <h2>Ten years of change, in one table</h2>
    <p class="lede">The same eight numbers, 2015 against 2025. Every one of them moved the right way —
    the question is whether it moved fast enough.</p>
    <div class="table-scroll"><table class="data"><thead><tr><th>Measure</th><th class="num">2015</th><th class="num">2025</th><th>Change</th></tr></thead>
    <tbody>${DECADE.map((d) => `<tr><td>${d.label}</td><td class="num">${d.then}</td><td class="num">${d.now}</td><td>${d.change}</td></tr>`).join('')}</tbody></table></div>
    <p class="src">Sources: BPS — GDP release No. 16/02/Th. XIX (2015), Sakernas August 2015 and 2025,
    Susenas September 2015 and 2025, IPM 2015 and 2025; World Bank WDI for GDP per person
    (2024 is the latest published year). Full citations are on the Sources page.</p>
    <h2>The neighbours, at a glance</h2>
    <p class="note">Indonesia's economy is the largest in Southeast Asia — $1.40 trillion in 2024, ahead of
    Thailand ($529 billion) and Singapore ($573 billion) — and its population is more than double
    Vietnam's. But its $4,958 per person is the second-lowest of the six big ASEAN economies,
    above only Vietnam and the Philippines. That is why the decade table matters more than the
    ranking: the country to watch is the one whose per-person figure is climbing fastest.</p>`;
}

export function viewSources(app) {
  app.innerHTML = `
    <p class="eyebrow">Sources</p>
    <h1>Where every figure comes from</h1>
    <p class="lede">NusaData republishes official statistics; it makes none of its own. Each series below
    names its publisher and the release it was read from, so any number on this site can be checked
    against the original.</p>
    ${SOURCES.map((s) => `<div class="source-item"><span class="pub">${s.publisher}</span><h3>${s.topic}</h3><p>${s.detail}</p></div>`).join('')}
    <h2>How to read the numbers</h2>
    <p class="note"><strong>Census, survey, estimate.</strong> A census counts everyone (the last was in 2020).
    Between censuses BPS projects the count forward — the mid-2025 figure of 284.44 million is a projection,
    and the 2025 Intercensal Survey's own count, 284.67 million, differs slightly because it measures
    differently. Both are official; this site labels which is which.</p>
    <p class="note"><strong>Two poverty lines.</strong> The BPS line (Rp609,160 per person per month in March 2025)
    prices a basic Indonesian basket, and 8.47% of people fell below it in March 2025. The World Bank's
    US$8.30-a-day line for upper-middle-income countries is far higher, and about 64% of Indonesians fall
    below it. Neither is wrong; they answer different questions, and this site headlines the national one.</p>
    <p class="note"><strong>Two development indices.</strong> The BPS IPM (75.90 in 2025) and the UNDP's HDI
    (0.750 for 2024) use similar ingredients on different scales and price levels. This site uses the BPS
    series, the one Indonesian policy is set against.</p>
    <p class="note">BPS publishes at bps.go.id; the World Bank's indicators at data.worldbank.org.
    Figures were checked in November 2026 and are revised by their publishers from time to time —
    the release named above is the one each figure here matches.</p>`;
}
