// main.js — Statlas's router and interaction state. Hash routes keep every
// page linkable and back-button friendly with no server: #/ is the country
// index, #/country/CODE a profile, #/compare the comparison studio, #/data
// the sortable table and #/method the sources page. The compare and table
// views keep their state here and re-render on every control change.

import { homeView, countryView, compareView, dataView, methodView } from './views.js';

const app = document.getElementById('app');

const compareState = {
  indicator: 'gdpPerCapita',
  codes: ['IDN', 'VNM', 'IND', 'SGP'],
  fromYear: 2000,
};

const tableState = { sortKey: 'population', dir: 'desc' };

const TITLES = {
  home: 'Statlas — National Statistics, Compared',
  compare: 'Compare countries — Statlas',
  data: 'Data table — Statlas',
  method: 'Sources & method — Statlas',
};

function parseRoute() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const parts = hash.split('/').filter(Boolean);
  if (parts.length === 0) return { page: 'home' };
  if (parts[0] === 'country' && parts[1]) return { page: 'country', code: parts[1].toUpperCase() };
  if (parts[0] === 'compare') return { page: 'compare' };
  if (parts[0] === 'data') return { page: 'data' };
  if (parts[0] === 'method') return { page: 'method' };
  return { page: 'home' };
}

function markNav(page) {
  const key = page === 'country' ? 'home' : page;
  document.querySelectorAll('.mainnav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === key);
  });
}

function render() {
  const route = parseRoute();
  let html;
  if (route.page === 'country') {
    html = countryView(route.code);
    document.title = `${route.code} — Statlas`;
  } else if (route.page === 'compare') {
    html = compareView(compareState);
    document.title = TITLES.compare;
  } else if (route.page === 'data') {
    html = dataView(tableState);
    document.title = TITLES.data;
  } else if (route.page === 'method') {
    html = methodView();
    document.title = TITLES.method;
  } else {
    html = homeView();
    document.title = TITLES.home;
  }
  app.innerHTML = html;
  markNav(route.page);
  window.scrollTo(0, 0);
}

// One delegated listener for every control the views render: compare chips,
// range buttons, the indicator select and the table's sort headers.
document.addEventListener('click', (event) => {
  const chip = event.target.closest('[data-chip]');
  if (chip) {
    const code = chip.dataset.chip;
    const at = compareState.codes.indexOf(code);
    if (at >= 0) {
      compareState.codes.splice(at, 1);
    } else if (compareState.codes.length < 4) {
      compareState.codes.push(code);
    }
    render();
    return;
  }
  const range = event.target.closest('[data-range]');
  if (range) {
    compareState.fromYear = Number(range.dataset.range);
    render();
    return;
  }
  const sort = event.target.closest('[data-sort]');
  if (sort) {
    const key = sort.dataset.sort;
    if (tableState.sortKey === key) {
      tableState.dir = tableState.dir === 'asc' ? 'desc' : 'asc';
    } else {
      tableState.sortKey = key;
      tableState.dir = key === 'name' ? 'asc' : 'desc';
    }
    render();
  }
});

document.addEventListener('change', (event) => {
  if (event.target.id === 'indicator-select') {
    compareState.indicator = event.target.value;
    render();
  }
});

window.addEventListener('hashchange', render);
render();
