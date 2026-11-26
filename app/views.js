// views.js — renders each Statlas page as HTML: the country index, one page
// per country, the comparison studio, the full data table and the sources &
// method page. Views are pure functions of the dataset (plus the compare and
// table state handed in by main.js), so every control simply re-renders.

import {
  COUNTRIES, INDICATORS, SNAPSHOT_FIELDS,
  countryByCode, colorOf, snapshotValue,
} from './countries.js';
import { formatValue, formatChange } from './format.js';
import { lineChart, barChart, sparkline } from './charts.js';

function latest(country, indicatorKey) {
  const values = country.series[indicatorKey];
  return values[values.length - 1];
}

function seriesPoints(country, indicatorKey, fromYear = 0) {
  const ind = INDICATORS[indicatorKey];
  return ind.years
    .map((year, i) => [year, country.series[indicatorKey][i]])
    .filter(([year]) => year >= fromYear);
}

function legend(seriesList) {
  const items = seriesList
    .map((s) => `<span><i class="swatch" style="background:${s.color}"></i>${s.name}</span>`)
    .join('');
  return `<div class="legend">${items}</div>`;
}

function chartCard(title, sub, chartSvg, sourceText, legendHtml = '') {
  return `<section class="chart-card"><h3>${title}</h3><p class="chart-sub">${sub}</p>${legendHtml}${chartSvg}<p class="source-line">Source: ${sourceText}. Values rounded — see Sources &amp; method.</p></section>`;
}

/* ---------------- home ---------------- */

export function homeView() {
  const totalPop = COUNTRIES.reduce((sum, c) => sum + latest(c, 'population'), 0);
  const totalGdp = COUNTRIES.reduce((sum, c) => sum + latest(c, 'gdp'), 0);

  const cards = COUNTRIES.map((c) => {
    const color = colorOf(c.code);
    return `<a class="country-card" href="#/country/${c.code}" style="--card-color:${color}">
      <div class="card-head"><span class="monogram" style="background:${color}">${c.code}</span><h3>${c.name}</h3></div>
      <p class="card-region">${c.region} · capital ${c.capital}</p>
      <p class="card-headline">${c.headline}</p>
      <div class="card-stats">
        <span><span class="stat-value num">${formatValue('millions', latest(c, 'population'))}M</span><span class="stat-label">People, 2023</span></span>
        <span><span class="stat-value num">${formatValue('usd', latest(c, 'gdpPerCapita'))}</span><span class="stat-label">GDP per person</span></span>
        <span><span class="stat-value num">${formatValue('years1', latest(c, 'lifeExpectancy'))} yrs</span><span class="stat-label">Life expectancy</span></span>
        <span>${sparkline(seriesPoints(c, 'gdpPerCapita'), color)}<span class="stat-label">GDP per person since 2000</span></span>
      </div>
    </a>`;
  }).join('');

  const featured = ['SGP', 'USA', 'IDN', 'IND'].map((code) => {
    const c = countryByCode(code);
    return { code, name: c.name, color: colorOf(code), points: seriesPoints(c, 'gdpPerCapita') };
  });
  const featuredChart = chartCard(
    'The wealth gap, 2000–2023',
    'GDP per person in four of the twelve countries — Singapore passed the United States; Indonesia and India multiplied theirs sixfold.',
    lineChart(featured, 'usd'),
    INDICATORS.gdpPerCapita.source,
    legend(featured),
  );

  const popBars = [...COUNTRIES]
    .sort((a, b) => latest(b, 'population') - latest(a, 'population'))
    .map((c) => ({ name: c.name, value: latest(c, 'population'), color: colorOf(c.code) }));
  const popChart = chartCard(
    'Population ranking, 2023',
    'India alone holds nearly half the people in this atlas. Nigeria, seventh today, is projected to pass the United States within a generation.',
    barChart(popBars, 'millions'),
    INDICATORS.population.source,
  );

  return `
  <section class="hero">
    <p class="kicker">Twelve countries · five indicators · 2000–2023</p>
    <h1>Countries, measured <em>the same way</em> — so the differences mean something.</h1>
    <p>Statlas lines up a dozen nations on identical yardsticks: how many people, how much they produce, how long they live and how connected they are. Every figure carries its source and year. Pick a country, or open the comparison studio and put any four side by side.</p>
    <div class="hero-stats">
      <div class="hero-stat"><span class="stat-value num">${(totalPop / 1000).toFixed(2)} billion</span><span class="stat-label">People covered, 2023</span><span class="stat-note">37% of everyone on Earth</span></div>
      <div class="hero-stat"><span class="stat-value num">$${(totalGdp / 1000).toFixed(1)} trillion</span><span class="stat-label">Combined GDP, 2023</span><span class="stat-note">About half of world output</span></div>
      <div class="hero-stat"><span class="stat-value num">12</span><span class="stat-label">Countries profiled</span><span class="stat-note">Six regions, five continents</span></div>
      <div class="hero-stat"><span class="stat-value num">2000–2023</span><span class="stat-label">Years on every chart</span><span class="stat-note">Five indicators with history</span></div>
    </div>
  </section>

  <h2 class="section-title">The twelve countries</h2>
  <p class="section-lede">Each card opens a full profile: an at-a-glance panel of twelve more figures, two trend charts, and how the country ranks against the other eleven.</p>
  <div class="card-grid">${cards}</div>

  <h2 class="section-title">Two stories the numbers tell</h2>
  <p class="section-lede">Charts drawn from the same dataset as the profiles — open <a href="#/compare">Compare</a> to draw your own.</p>
  ${featuredChart}
  ${popChart}`;
}

/* ---------------- country page ---------------- */

function rankBars(country, indicatorKey, title, note) {
  const ind = INDICATORS[indicatorKey];
  const rows = [...COUNTRIES]
    .sort((a, b) => latest(b, indicatorKey) - latest(a, indicatorKey))
    .map((c) => {
      const value = latest(c, indicatorKey);
      const max = latest(COUNTRIES.reduce((a, b) => (latest(a, indicatorKey) > latest(b, indicatorKey) ? a : b)), indicatorKey);
      const pct = Math.max(2, (value / max) * 100);
      const me = c.code === country.code ? ' me' : '';
      return `<div class="rankbar${me}"><span class="rb-name">${c.name}</span><span class="rb-track"><span class="rb-fill" style="display:block;width:${pct}%;background:${colorOf(c.code)}"></span></span><span class="rb-val num">${formatValue(ind.kind, value)}</span></div>`;
    })
    .join('');
  return `<section class="chart-card"><h3>${title}</h3><p class="chart-sub">${note}</p>${rows}<p class="source-line">Source: ${ind.source}, latest year ${ind.years[ind.years.length - 1]}.</p></section>`;
}

export function countryView(code) {
  const country = countryByCode(code);
  if (!country) {
    return `<h2 class="section-title">Country not found</h2><p class="section-lede">No country in the atlas has the code “${code}”. <a href="#/">Back to the twelve countries</a>.</p>`;
  }
  const color = colorOf(country.code);

  const glance = SNAPSHOT_FIELDS.map((field) => {
    const value = snapshotValue(country, field.key);
    const shown = field.kind === 'text' ? value : formatValue(field.kind, value);
    const unit = field.unit ? ` ${field.unit}` : '';
    const year = field.key === 'literacyPct'
      ? `, ${country.snapshot.literacyYear}`
      : field.year && field.year !== 'latest' ? `, ${field.year}` : '';
    return `<div class="glance"><span class="stat-value num">${shown}${unit && field.kind !== 'text' ? '' : ''}</span><span class="stat-label">${field.label}${year}</span></div>`;
  }).join('');

  const popSeries = [{ code: country.code, name: country.name, color, points: seriesPoints(country, 'population') }];
  const wealthSeries = [{ code: country.code, name: country.name, color, points: seriesPoints(country, 'gdpPerCapita') }];
  const popChange = formatChange(country.series.population[0], latest(country, 'population'));
  const wealthChange = formatChange(country.series.gdpPerCapita[0], latest(country, 'gdpPerCapita'));

  const idx = COUNTRIES.findIndex((c) => c.code === country.code);
  const prev = COUNTRIES[(idx + COUNTRIES.length - 1) % COUNTRIES.length];
  const next = COUNTRIES[(idx + 1) % COUNTRIES.length];

  return `
  <div class="country-hero"><h1>${country.name}</h1><span class="region">${country.region}</span></div>
  <p class="country-blurb">${country.blurb}</p>

  <div class="glance-grid">${glance}</div>
  <p class="source-line">Snapshot sources: World Bank WDI and UN estimates for the years shown; people per km² is the 2023 population divided by land area. Literacy is the latest published figure per country.</p>

  <div class="two-col">
    ${chartCard(
      `Population: ${formatValue('millions', country.series.population[0])}M → ${formatValue('millions', latest(country, 'population'))}M`,
      `Total population, 2000–2023 (${popChange} since 2000).`,
      lineChart(popSeries, 'millions'),
      INDICATORS.population.source,
    )}
    ${chartCard(
      `GDP per person: ${formatValue('usd', country.series.gdpPerCapita[0])} → ${formatValue('usd', latest(country, 'gdpPerCapita'))}`,
      `Output per resident at current prices, 2000–2023 (${wealthChange} since 2000).`,
      lineChart(wealthSeries, 'usd'),
      INDICATORS.gdpPerCapita.source,
    )}
  </div>

  ${rankBars(country, 'gdpPerCapita', `Where ${country.name} ranks: GDP per person`, 'All twelve countries, latest year (2023). The highlighted row is this country.')}
  ${rankBars(country, 'lifeExpectancy', `Where ${country.name} ranks: life expectancy`, 'Years of life expected at birth, 2023.')}
  ${rankBars(country, 'internet', `Where ${country.name} ranks: internet users`, 'Share of the population online, 2023.')}

  <p>Compare ${country.name} against any three others in the <a href="#/compare">comparison studio</a>, or see every figure in the <a href="#/data">data table</a>.</p>
  <div class="prevnext"><a href="#/country/${prev.code}">← ${prev.name}</a><a href="#/country/${next.code}">${next.name} →</a></div>`;
}

/* ---------------- compare ---------------- */

export const RANGE_OPTIONS = [
  { from: 2000, label: '2000–2023' },
  { from: 2010, label: '2010–2023' },
  { from: 2015, label: '2015–2023' },
];

export function compareView(state) {
  const ind = INDICATORS[state.indicator];
  const selected = COUNTRIES.filter((c) => state.codes.includes(c.code));

  const indicatorOptions = Object.entries(INDICATORS)
    .map(([key, meta]) => `<option value="${key}"${key === state.indicator ? ' selected' : ''}>${meta.label} (${meta.unit})</option>`)
    .join('');

  const chips = COUNTRIES.map((c) => {
    const on = state.codes.includes(c.code) ? ' on' : '';
    return `<button type="button" class="chip${on}" data-chip="${c.code}" style="--chip-color:${colorOf(c.code)}" aria-pressed="${on ? 'true' : 'false'}"><span class="dot"></span>${c.name}</button>`;
  }).join('');

  const rangeButtons = RANGE_OPTIONS
    .map((r) => `<button type="button" data-range="${r.from}" class="${state.fromYear === r.from ? 'on' : ''}">${r.label}</button>`)
    .join('');

  let body;
  if (selected.length === 0) {
    body = `<section class="chart-card"><h3>Nothing selected</h3><p class="chart-sub">Choose at least one country above to draw the chart and table.</p></section>`;
  } else {
    const seriesList = selected.map((c) => ({
      code: c.code, name: c.name, color: colorOf(c.code),
      points: seriesPoints(c, state.indicator, state.fromYear),
    }));
    const years = ind.years.filter((y) => y >= state.fromYear);
    const head = years.map((y) => `<th>${y}</th>`).join('');
    const rows = [...selected]
      .sort((a, b) => latest(b, state.indicator) - latest(a, state.indicator))
      .map((c, i) => {
        const cells = years.map((y) => {
          const yi = ind.years.indexOf(y);
          return `<td class="num">${formatValue(ind.kind, c.series[state.indicator][yi])}</td>`;
        }).join('');
        const firstInRange = c.series[state.indicator][ind.years.indexOf(years[0])];
        return `<tr><td><span class="rank">${i + 1}.</span> ${c.name}</td>${cells}<td class="num">${formatChange(firstInRange, latest(c, state.indicator))}</td></tr>`;
      })
      .join('');
    body = `
    ${chartCard(
      ind.label + ' compared',
      `${selected.length} ${selected.length === 1 ? 'country' : 'countries'}, ${state.fromYear}–2023. End labels show the latest value.`,
      lineChart(seriesList, ind.kind),
      ind.source,
      legend(seriesList),
    )}
    <div class="table-wrap"><table class="data">
      <caption>${ind.label} — the numbers behind the chart</caption>
      <thead><tr><th>Country</th>${head}<th>Change</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <p class="source-line">Ranked by the latest year. Change is measured across the selected range. Source: ${ind.source}.</p>`;
  }

  return `
  <p class="kicker">Comparison studio</p>
  <h2 class="section-title" style="margin-top:0">Put countries side by side</h2>
  <p class="section-lede">Choose an indicator, tap up to four countries, and pick a time range. The chart and the table below it update together — every control does what it says.</p>
  <div class="controls">
    <div class="control-group">
      <label for="indicator-select">Indicator</label>
      <select id="indicator-select">${indicatorOptions}</select>
    </div>
    <div class="control-group">
      <span class="group-label">Time range</span>
      <div class="seg" role="group" aria-label="Time range">${rangeButtons}</div>
    </div>
    <div class="control-group" style="flex:1 1 320px">
      <span class="group-label">Countries (up to 4)</span>
      <div class="chips">${chips}</div>
    </div>
  </div>
  <div id="compare-body">${body}</div>`;
}

/* ---------------- data table ---------------- */

export const DATA_COLUMNS = [
  { key: 'name', label: 'Country', kind: 'text', get: (c) => c.name },
  { key: 'population', label: 'People 2023 (M)', kind: 'millions', get: (c) => latest(c, 'population') },
  { key: 'gdp', label: 'GDP 2023', kind: 'usdBn', get: (c) => latest(c, 'gdp') },
  { key: 'gdpPerCapita', label: 'GDP per person', kind: 'usd', get: (c) => latest(c, 'gdpPerCapita') },
  { key: 'lifeExpectancy', label: 'Life exp. (yrs)', kind: 'years1', get: (c) => latest(c, 'lifeExpectancy') },
  { key: 'internet', label: 'Online %', kind: 'pct1', get: (c) => latest(c, 'internet') },
  { key: 'medianAge', label: 'Median age', kind: 'years1', get: (c) => c.snapshot.medianAge },
  { key: 'urbanPct', label: 'Urban %', kind: 'pct1', get: (c) => c.snapshot.urbanPct },
  { key: 'density', label: 'Per km²', kind: 'density', get: (c) => snapshotValue(c, 'density') },
  { key: 'co2PerCapita', label: 'CO₂ / person (t)', kind: 'rate1', get: (c) => c.snapshot.co2PerCapita },
  { key: 'unemploymentPct', label: 'Unemployed %', kind: 'pct1', get: (c) => c.snapshot.unemploymentPct },
];

export function dataView(state) {
  const col = DATA_COLUMNS.find((c) => c.key === state.sortKey) || DATA_COLUMNS[0];
  const sorted = [...COUNTRIES].sort((a, b) => {
    const va = col.get(a);
    const vb = col.get(b);
    const cmp = typeof va === 'string' ? va.localeCompare(vb) : va - vb;
    return state.dir === 'asc' ? cmp : -cmp;
  });
  const head = DATA_COLUMNS.map((c) => {
    const arrow = c.key === state.sortKey ? (state.dir === 'asc' ? ' ↑' : ' ↓') : '';
    return `<th><button type="button" data-sort="${c.key}">${c.label}${arrow}</button></th>`;
  }).join('');
  const rows = sorted.map((c) => {
    const cells = DATA_COLUMNS.map((colDef, i) => {
      const v = colDef.get(c);
      const shown = colDef.kind === 'text' ? v : formatValue(colDef.kind, v);
      return i === 0
        ? `<td><a href="#/country/${c.code}">${shown}</a></td>`
        : `<td class="num">${shown}</td>`;
    }).join('');
    return `<tr>${cells}</tr>`;
  }).join('');

  return `
  <p class="kicker">The full dataset</p>
  <h2 class="section-title" style="margin-top:0">Every headline figure, one table</h2>
  <p class="section-lede">Click any column heading to sort by it; click again to reverse. Country names open the full profile, with twelve more figures and each country's own charts.</p>
  <div class="table-wrap"><table class="data">
    <thead><tr>${head}</tr></thead>
    <tbody>${rows}</tbody>
  </table></div>
  <p class="source-line">Latest published year per column: population, GDP, GDP per person, life expectancy and internet users 2023 (World Bank WDI / UN); median age and urban share 2023; CO₂ per person 2022. Full definitions on the Sources &amp; method page.</p>`;
}

/* ---------------- method ---------------- */

export function methodView() {
  const defs = Object.values(INDICATORS)
    .map((ind) => `<div><dt>${ind.label} <span style="color:var(--ink-faint);font-weight:400">(${ind.unit})</span></dt><dd>${ind.definition}<br>Source: ${ind.source}.</dd></div>`)
    .join('');
  const snapDefs = SNAPSHOT_FIELDS.filter((f) => f.key !== 'capital' && f.key !== 'landAreaKm2')
    .map((f) => `<div><dt>${f.label}</dt><dd>Latest figure used: ${f.year === 'latest' ? 'the most recent year published for each country (printed on its profile)' : f.year}. Source: World Bank WDI / UN estimates.</dd></div>`)
    .join('');

  return `
  <div class="method">
  <p class="kicker">Sources &amp; method</p>
  <h2 class="section-title" style="margin-top:0">Where every number comes from</h2>
  <p>Statlas republishes official statistics; it does not invent, estimate or adjust them. The series are the World Bank's <strong>World Development Indicators</strong> (which themselves compile UN population estimates, IMF and national accounts, and ITU connectivity surveys), read for the twelve countries in November 2026. Where a topic's latest published year is older than 2023 — emissions, fertility, infant mortality — the year is printed next to the figure, here and on every profile.</p>

  <h2>How to read the site</h2>
  <p><strong>Compare like with like.</strong> Every chart uses one indicator, one unit and one set of years for all countries, so a gap between two lines is a real difference, not a change of ruler. <strong>Mind the units:</strong> GDP is at current prices and market exchange rates, which flatters countries in years when their currency is strong — Japan's dip after 2012 is mostly the yen. <strong>Rounded, not exact:</strong> values are rounded to the precision shown (populations to a tenth of a million, money to the nearest dollar or billion) so tables stay readable; rankings never hinge on the rounding.</p>

  <h2>The five indicators, defined</h2>
  <dl class="indicator-defs">${defs}</dl>

  <h2>The profile snapshots, defined</h2>
  <dl class="indicator-defs">${snapDefs}</dl>

  <h2>What Statlas leaves out — honestly</h2>
  <p>Twelve countries are a lens, not the world: China and Russia are absent because this edition favours depth per country over coverage. Purchasing-power (PPP) figures, which narrow the wealth gaps shown here, are a planned second edition. Figures for 2024 were still provisional for several countries at reading time, so the atlas closes at 2023, the last year complete for all twelve.</p>
  </div>`;
}
