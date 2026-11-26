// countries.js — the Statlas dataset: twelve countries measured the same way.
//
// Every series comes from the World Bank's World Development Indicators and
// the UN's population estimates, as published for the years shown. Values are
// rounded (populations to 0.1 million, money to the nearest dollar or billion)
// so countries can be compared at a glance; the Sources & method page lists
// each indicator's definition and origin. Snapshot figures carry their own
// year in SNAPSHOT_FIELDS, because the latest published year differs by topic.

export const SERIES_YEARS_LONG = [2000, 2010, 2015, 2020, 2023];
export const SERIES_YEARS_SHORT = [2000, 2010, 2023];

export const INDICATORS = {
  population: {
    label: 'Population',
    unit: 'people, millions',
    kind: 'millions',
    years: SERIES_YEARS_LONG,
    source: 'UN World Population Prospects and World Bank WDI, total population',
    definition: 'Everyone usually resident in the country at mid-year, whatever their citizenship.',
  },
  gdp: {
    label: 'GDP (total)',
    unit: 'US$ billions, current prices',
    kind: 'usdBn',
    years: SERIES_YEARS_LONG,
    source: 'World Bank WDI, GDP (current US$)',
    definition: 'The market value of everything produced in the year, converted to US dollars at market exchange rates.',
  },
  gdpPerCapita: {
    label: 'GDP per person',
    unit: 'US$ per person, current prices',
    kind: 'usd',
    years: SERIES_YEARS_LONG,
    source: 'World Bank WDI, GDP per capita (current US$)',
    definition: 'Total GDP divided by mid-year population — the average economic output available per resident.',
  },
  lifeExpectancy: {
    label: 'Life expectancy',
    unit: 'years of life at birth',
    kind: 'years1',
    years: SERIES_YEARS_SHORT,
    source: 'World Bank WDI, life expectancy at birth (UN life tables)',
    definition: 'How long a newborn would live on average if the death rates of the stated year stayed unchanged.',
  },
  internet: {
    label: 'Internet users',
    unit: '% of population online',
    kind: 'pct1',
    years: SERIES_YEARS_SHORT,
    source: 'World Bank WDI / ITU, individuals using the internet',
    definition: 'Share of the population who used the internet in the last three months, from any device.',
  },
};

// Snapshot fields: key, label, unit, the year the figure refers to, formatter kind.
export const SNAPSHOT_FIELDS = [
  { key: 'capital', label: 'Capital', kind: 'text' },
  { key: 'landAreaKm2', label: 'Land area', unit: 'km²', kind: 'km2', year: 2023 },
  { key: 'density', label: 'People per km²', kind: 'density', year: 2023 },
  { key: 'medianAge', label: 'Median age', unit: 'years', kind: 'years1', year: 2023 },
  { key: 'urbanPct', label: 'Living in cities', unit: '%', kind: 'pct1', year: 2023 },
  { key: 'fertility', label: 'Children per woman', kind: 'rate2', year: 2022 },
  { key: 'infantMortality', label: 'Infant deaths', unit: 'per 1,000 births', kind: 'rate1', year: 2022 },
  { key: 'literacyPct', label: 'Adult literacy', unit: '%', kind: 'pct1', year: 'latest' },
  { key: 'healthSpendPct', label: 'Health spending', unit: '% of GDP', kind: 'pct1', year: 2021 },
  { key: 'co2PerCapita', label: 'CO₂ per person', unit: 'tonnes', kind: 'rate1', year: 2022 },
  { key: 'unemploymentPct', label: 'Unemployment', unit: '% of workforce', kind: 'pct1', year: 2023 },
];

export const COUNTRY_COLORS = [
  '#e4572e', '#0e7c7b', '#2e5fa3', '#b98a12', '#7b4fa6', '#4d8f3a',
  '#b03a5b', '#5a6e8c', '#8c5a2b', '#3a7ca5', '#a63a2e', '#2e8c6e',
];

export const COUNTRIES = [
  {
    code: 'IDN', name: 'Indonesia', capital: 'Jakarta', region: 'Southeast Asia',
    landAreaKm2: 1877519,
    headline: 'The world’s fourth most populous country — and its largest archipelago.',
    blurb: 'Indonesia spreads across more than 17,000 islands between two oceans. Its population has grown by a third since 2000 while output per person rose sixfold, and internet use went from under one in a hundred people to two in three.',
    series: {
      population: [211.5, 241.6, 258.4, 271.9, 277.5],
      gdp: [165, 755, 861, 1059, 1371],
      gdpPerCapita: [780, 3125, 3332, 3870, 4920],
      lifeExpectancy: [67.2, 69.2, 71.1],
      internet: [0.9, 10.9, 66.5],
    },
    snapshot: { medianAge: 30.4, urbanPct: 58.6, fertility: 2.1, infantMortality: 19.5, literacyPct: 96.3, literacyYear: 2020, healthSpendPct: 3.7, co2PerCapita: 2.6, unemploymentPct: 5.3 },
  },
  {
    code: 'VNM', name: 'Vietnam', capital: 'Hanoi', region: 'Southeast Asia',
    landAreaKm2: 310070,
    headline: 'Output per person multiplied more than tenfold in a generation.',
    blurb: 'Vietnam is the fastest climber in this atlas: GDP per person rose from about $400 in 2000 to over $4,300 in 2023, life expectancy passed 74 years, and four in five people are now online — a transformation driven by manufacturing exports.',
    series: {
      population: [77.6, 87.4, 92.7, 97.5, 98.9],
      gdp: [31, 147, 239, 347, 430],
      gdpPerCapita: [402, 1318, 2109, 2785, 4347],
      lifeExpectancy: [71.4, 73.0, 74.6],
      internet: [0.3, 21.0, 79.0],
    },
    snapshot: { medianAge: 32.5, urbanPct: 39.5, fertility: 1.9, infantMortality: 14.4, literacyPct: 96.1, literacyYear: 2019, healthSpendPct: 4.6, co2PerCapita: 3.5, unemploymentPct: 2.3 },
  },
  {
    code: 'IND', name: 'India', capital: 'New Delhi', region: 'South Asia',
    landAreaKm2: 2973190,
    headline: 'Passed China in 2023 to become the most populous nation on Earth.',
    blurb: 'India adds the equivalent of a mid-sized country to its population every few years, yet its economy grew even faster: GDP rose more than sevenfold since 2000 and life expectancy gained eight years. Fewer than half its people are online — the atlas’s largest offline population.',
    series: {
      population: [1057.0, 1234.4, 1310.2, 1396.4, 1428.6],
      gdp: [468, 1676, 2104, 2671, 3568],
      gdpPerCapita: [443, 1358, 1606, 1913, 2487],
      lifeExpectancy: [62.5, 66.7, 70.8],
      internet: [0.5, 7.5, 46.2],
    },
    snapshot: { medianAge: 28.2, urbanPct: 36.4, fertility: 2.0, infantMortality: 25.5, literacyPct: 77.7, literacyYear: 2022, healthSpendPct: 3.0, co2PerCapita: 2.0, unemploymentPct: 4.2 },
  },
  {
    code: 'JPN', name: 'Japan', capital: 'Tokyo', region: 'East Asia',
    landAreaKm2: 364555,
    headline: 'The longest-lived society ever recorded — and a shrinking one.',
    blurb: 'Japan’s population peaked around 2010 and has fallen every year since, while life expectancy climbed to 84 years, the highest in this atlas. A median age of 49 makes it the oldest large country in the world, the front line of a trend others will follow.',
    series: {
      population: [126.8, 128.1, 127.1, 125.8, 123.3],
      gdp: [4968, 5700, 4445, 5055, 4213],
      gdpPerCapita: [38500, 44500, 35000, 40100, 33800],
      lifeExpectancy: [81.1, 82.9, 84.0],
      internet: [30.0, 78.2, 82.9],
    },
    snapshot: { medianAge: 49.1, urbanPct: 92.0, fertility: 1.3, infantMortality: 1.7, literacyPct: 99.0, literacyYear: 2023, healthSpendPct: 10.8, co2PerCapita: 8.0, unemploymentPct: 2.6 },
  },
  {
    code: 'DEU', name: 'Germany', capital: 'Berlin', region: 'Europe',
    landAreaKm2: 349360,
    headline: 'Europe’s largest economy, with its oldest workforce.',
    blurb: 'Germany produces more than any other European economy and spends nearly 13% of GDP on health. Its population dipped, then grew again after 2015 through immigration; output per person passed $52,000 in 2023 despite an energy shock.',
    series: {
      population: [82.2, 81.8, 82.2, 83.2, 84.5],
      gdp: [1947, 3420, 3381, 3888, 4456],
      gdpPerCapita: [23100, 41700, 41200, 46800, 52800],
      lifeExpectancy: [78.2, 80.3, 81.7],
      internet: [30.2, 82.0, 92.5],
    },
    snapshot: { medianAge: 47.8, urbanPct: 77.7, fertility: 1.4, infantMortality: 3.0, literacyPct: 99.0, literacyYear: 2023, healthSpendPct: 12.9, co2PerCapita: 7.3, unemploymentPct: 3.1 },
  },
  {
    code: 'FRA', name: 'France', capital: 'Paris', region: 'Europe',
    landAreaKm2: 547557,
    headline: 'Europe’s highest birth rate among large countries — and 83 years of life.',
    blurb: 'France pairs the continent’s most generous family policies with one of its longest lifespans: 83.3 years in 2023. Its economy is the world’s seventh largest, and more than four in five residents live in urban areas.',
    series: {
      population: [60.9, 65.0, 66.5, 67.7, 68.4],
      gdp: [1361, 2646, 2439, 2645, 3031],
      gdpPerCapita: [22400, 39600, 36300, 39000, 46000],
      lifeExpectancy: [79.2, 81.9, 83.3],
      internet: [14.3, 77.3, 86.8],
    },
    snapshot: { medianAge: 42.3, urbanPct: 81.8, fertility: 1.7, infantMortality: 3.3, literacyPct: 99.0, literacyYear: 2023, healthSpendPct: 12.3, co2PerCapita: 4.2, unemploymentPct: 7.3 },
  },
  {
    code: 'GBR', name: 'United Kingdom', capital: 'London', region: 'Europe',
    landAreaKm2: 241930,
    headline: 'A services economy of 68 million, 95% of them online.',
    blurb: 'The United Kingdom grew by nearly ten million people this century, almost all of it in cities. Output per person recovered past $48,000 in 2023, and its internet adoption — 95% of the population — is among the highest in this atlas.',
    series: {
      population: [58.9, 62.8, 65.1, 66.7, 68.3],
      gdp: [1665, 2445, 2898, 2700, 3341],
      gdpPerCapita: [27800, 38700, 44100, 40300, 48900],
      lifeExpectancy: [77.9, 80.6, 80.4],
      internet: [26.8, 85.0, 95.3],
    },
    snapshot: { medianAge: 40.6, urbanPct: 84.6, fertility: 1.5, infantMortality: 3.7, literacyPct: 99.0, literacyYear: 2023, healthSpendPct: 11.9, co2PerCapita: 4.8, unemploymentPct: 4.0 },
  },
  {
    code: 'USA', name: 'United States', capital: 'Washington, D.C.', region: 'North America',
    landAreaKm2: 9147593,
    headline: 'The largest economy in the atlas — over $27 trillion in 2023.',
    blurb: 'The United States produces more than the next three atlas economies combined and spends 18% of GDP on health, the highest share here — yet its life expectancy, 78.5 years, trails every other rich country in the set, a gap researchers call the American mortality puzzle.',
    series: {
      population: [282.2, 309.3, 320.7, 331.5, 334.9],
      gdp: [10251, 15049, 18206, 21061, 27361],
      gdpPerCapita: [36300, 48400, 56800, 63500, 80400],
      lifeExpectancy: [76.8, 78.5, 78.5],
      internet: [43.1, 71.7, 93.1],
    },
    snapshot: { medianAge: 38.9, urbanPct: 83.3, fertility: 1.7, infantMortality: 5.4, literacyPct: 99.0, literacyYear: 2023, healthSpendPct: 18.3, co2PerCapita: 14.0, unemploymentPct: 3.6 },
  },
  {
    code: 'BRA', name: 'Brazil', capital: 'Brasília', region: 'South America',
    landAreaKm2: 8358140,
    headline: 'South America’s giant: half the continent’s people and output.',
    blurb: 'Brazil holds more people than the rest of South America’s large countries combined, 88% of them in cities. Its economy rode the commodity boom to 2010, shrank in the decade after, and climbed back above $2 trillion in 2023.',
    series: {
      population: [175.3, 195.7, 204.5, 211.8, 216.4],
      gdp: [655, 2208, 1802, 1476, 2174],
      gdpPerCapita: [3760, 11300, 8800, 6800, 10000],
      lifeExpectancy: [70.1, 73.9, 75.9],
      internet: [2.9, 40.6, 84.2],
    },
    snapshot: { medianAge: 34.8, urbanPct: 88.0, fertility: 1.6, infantMortality: 11.1, literacyPct: 94.7, literacyYear: 2022, healthSpendPct: 9.9, co2PerCapita: 2.2, unemploymentPct: 8.0 },
  },
  {
    code: 'NGA', name: 'Nigeria', capital: 'Abuja', region: 'Africa',
    landAreaKm2: 910768,
    headline: 'Africa’s most populous nation — median age just 17.',
    blurb: 'Nigeria adds roughly five million people a year and is projected to pass the United States in population within a generation. Half its citizens are children or teenagers; its challenges — infant mortality of 70 per 1,000 births, literacy of 62% — are the atlas’s starkest.',
    series: {
      population: [122.3, 159.4, 181.1, 206.1, 223.8],
      gdp: [69, 366, 494, 432, 363],
      gdpPerCapita: [568, 2290, 2680, 2080, 1620],
      lifeExpectancy: [46.3, 50.3, 54.5],
      internet: [0.1, 3.7, 45.0],
    },
    snapshot: { medianAge: 17.2, urbanPct: 54.3, fertility: 5.1, infantMortality: 69.7, literacyPct: 62.0, literacyYear: 2018, healthSpendPct: 3.1, co2PerCapita: 0.6, unemploymentPct: 5.0 },
  },
  {
    code: 'AUS', name: 'Australia', capital: 'Canberra', region: 'Oceania',
    landAreaKm2: 7682300,
    headline: 'A continent with fewer people per square kilometre than any country here.',
    blurb: 'Australia’s 26 million people cluster on the coasts of a landmass nearly the size of the United States. It pairs the atlas’s joint-longest life expectancy with its highest CO₂ emissions per person — the resource economy’s two signatures.',
    series: {
      population: [19.3, 22.0, 23.8, 25.7, 26.5],
      gdp: [416, 1147, 1354, 1363, 1724],
      gdpPerCapita: [21700, 52100, 56800, 52900, 64700],
      lifeExpectancy: [79.3, 81.7, 83.3],
      internet: [46.8, 76.0, 96.1],
    },
    snapshot: { medianAge: 38.4, urbanPct: 86.6, fertility: 1.6, infantMortality: 3.1, literacyPct: 99.0, literacyYear: 2023, healthSpendPct: 10.5, co2PerCapita: 14.6, unemploymentPct: 3.7 },
  },
  {
    code: 'SGP', name: 'Singapore', capital: 'Singapore', region: 'Southeast Asia',
    landAreaKm2: 718,
    headline: 'A city-state richer per person than the United States.',
    blurb: 'Singapore packs six million people onto an island smaller than New York City and produces more per person — $84,700 in 2023 — than any other country in this atlas. Everyone lives in the city by definition; fertility, at one child per woman, is the atlas’s lowest.',
    series: {
      population: [4.0, 5.1, 5.5, 5.7, 6.0],
      gdp: [96, 240, 308, 349, 501],
      gdpPerCapita: [23800, 46600, 55600, 60700, 84700],
      lifeExpectancy: [78.3, 81.5, 83.0],
      internet: [36.0, 71.0, 94.0],
    },
    snapshot: { medianAge: 42.8, urbanPct: 100.0, fertility: 1.0, infantMortality: 1.8, literacyPct: 97.6, literacyYear: 2020, healthSpendPct: 6.1, co2PerCapita: 8.4, unemploymentPct: 2.0 },
  },
];

export function countryByCode(code) {
  return COUNTRIES.find((c) => c.code === code) || null;
}

export function colorOf(code) {
  const i = COUNTRIES.findIndex((c) => c.code === code);
  return COUNTRY_COLORS[i >= 0 ? i : 0];
}

// People per km² from the 2023 population and the land area, so the figure is
// always consistent with the two numbers printed beside it.
export function densityOf(country) {
  const pop2023 = country.series.population[country.series.population.length - 1];
  return (pop2023 * 1e6) / country.landAreaKm2;
}

export function snapshotValue(country, key) {
  if (key === 'capital') return country.capital;
  if (key === 'landAreaKm2') return country.landAreaKm2;
  if (key === 'density') return densityOf(country);
  if (key === 'literacyPct') return country.snapshot.literacyPct;
  return country.snapshot[key];
}
