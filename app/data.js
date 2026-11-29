// data.js — every figure NusaData shows, held in one place with its source and
// reference period, so no view ever hard-codes a number of its own.
// Publishers: BPS (Statistics Indonesia, bps.go.id) and the World Bank's
// World Development Indicators. Figures were checked against the publishers'
// releases in November 2026; the Sources page lists each series in full.

export const META = {
  country: 'Indonesia',
  siteName: 'NusaData',
  tagline: 'Indonesia in Numbers',
  updated: 'November 2026',
  capital: 'Jakarta',
  provinceCount: 38,
  landAreaKm2: 1904569,
};

// The six numbers a visitor comes for first. `delta` is the plain-language
// reading of the change, never a second hidden figure.
export const HEADLINES = [
  { id: 'population', label: 'Population', value: 284.44, unit: 'million', decimals: 2,
    period: 'Mid-2025 estimate', source: 'BPS',
    delta: '4th most populous country in the world; +14.2 million since the 2020 census' },
  { id: 'gdp', label: 'GDP (current prices)', value: 22139, unit: 'Rp trillion', decimals: 0,
    period: '2024', source: 'BPS',
    delta: 'US$1.40 trillion — the 16th largest economy in the world (World Bank)' },
  { id: 'growth', label: 'Economic growth', value: 5.11, unit: '% a year', decimals: 2,
    period: '2025', source: 'BPS',
    delta: 'Up from 5.03% in 2024; growth has held near 5% since the pandemic rebound' },
  { id: 'inflation', label: 'Inflation (year on year)', value: 2.86, unit: '%', decimals: 2,
    period: 'October 2025', source: 'BPS',
    delta: 'Inside Bank Indonesia’s 2.5% ± 1% target band; core inflation 2.36%' },
  { id: 'unemployment', label: 'Open unemployment', value: 4.85, unit: '%', decimals: 2,
    period: 'August 2025', source: 'BPS Sakernas',
    delta: '7.46 million people; the lowest August reading of the decade so far' },
  { id: 'poverty', label: 'Poverty rate', value: 8.25, unit: '%', decimals: 2,
    period: 'September 2025', source: 'BPS',
    delta: '23.36 million people below the national line of Rp609,160 a month (March 2025)' },
];

// Population at each census and the latest mid-year estimate, millions.
// BPS censuses 1971–2020; 2025 is the BPS mid-year projection from the 2020 base.
export const POPULATION_SERIES = [
  { year: 1971, value: 119.2, kind: 'Census' },
  { year: 1980, value: 147.5, kind: 'Census' },
  { year: 1990, value: 179.4, kind: 'Census' },
  { year: 2000, value: 206.3, kind: 'Census' },
  { year: 2010, value: 237.6, kind: 'Census' },
  { year: 2020, value: 270.2, kind: 'Census' },
  { year: 2025, value: 284.4, kind: 'Mid-year estimate' },
];

// Nominal GDP at current prices, Rp trillion (BPS national accounts).
export const GDP_SERIES = [
  { year: 2019, value: 15833 },
  { year: 2020, value: 15438 },
  { year: 2021, value: 16977 },
  { year: 2022, value: 19588 },
  { year: 2023, value: 20892 },
  { year: 2024, value: 22139 },
  { year: 2025, value: 23821 },
];

// Real GDP growth, % year on year (BPS).
export const GROWTH_SERIES = [
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
  { year: 2025, value: 5.11 },
];

// Consumer-price inflation, % year on year, by month of 2025 (BPS CPI release,
// Berita Resmi Statistik No. 93/11/Th. XXVIII, 3 November 2025).
export const INFLATION_2025 = [
  { month: 'Jan', value: 0.76 },
  { month: 'Feb', value: -0.09 },
  { month: 'Mar', value: 1.03 },
  { month: 'Apr', value: 1.95 },
  { month: 'May', value: 1.60 },
  { month: 'Jun', value: 1.87 },
  { month: 'Jul', value: 2.37 },
  { month: 'Aug', value: 2.31 },
  { month: 'Sep', value: 2.65 },
  { month: 'Oct', value: 2.86 },
];

// Poverty rate, March of each year, % of population (BPS, national poverty
// line). September 2025 (8.25%) is the latest reading and is on the Sources page.
export const POVERTY_SERIES = [
  { year: 2020, value: 9.78 },
  { year: 2021, value: 10.14 },
  { year: 2022, value: 9.54 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 9.03 },
  { year: 2025, value: 8.47 },
];

// Open unemployment rate (TPT), August of each year, % of the labour force
// (BPS Sakernas labour force survey).
export const UNEMPLOYMENT_SERIES = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
  { year: 2025, value: 4.85 },
];

// Human Development Index (IPM, BPS method, 0–100 scale).
export const HDI_SERIES = [
  { year: 2020, value: 72.81 },
  { year: 2021, value: 73.16 },
  { year: 2022, value: 73.77 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
  { year: 2025, value: 75.90 },
];

// The parts of the 2025 HDI (BPS, released 5 November 2025).
export const HDI_PARTS_2025 = [
  { label: 'Life expectancy at birth', value: '74.47 years' },
  { label: 'Expected years of schooling', value: '13.30 years' },
  { label: 'Mean years of schooling (age 25+)', value: '9.07 years' },
  { label: 'Adjusted real spending per person', value: 'Rp12.80 million a year' },
];

// Largest industries by share of GDP, 2024, % (BPS national accounts;
// manufacturing 18.98% is the largest single industry).
export const SECTOR_SHARES = [
  { label: 'Manufacturing', value: 19.0 },
  { label: 'Wholesale & retail trade', value: 13.1 },
  { label: 'Agriculture, forestry & fishing', value: 12.6 },
  { label: 'Construction', value: 9.9 },
  { label: 'Mining & quarrying', value: 9.2 },
  { label: 'All other industries', value: 36.2 },
];

// Merchandise trade, 2024, US$ billion (BPS foreign trade statistics).
export const TRADE_2024 = { exports: 264.7, imports: 233.7, balance: 31.0 };

// Work in August 2025 (BPS Sakernas, released 5 November 2025).
export const LABOUR_2025 = [
  { label: 'People out of work', value: '7.46 million', note: '4.85% of the labour force' },
  { label: 'Workers in informal jobs', value: '84.58 million', note: '57.8% of everyone employed' },
  { label: 'Average employee wage', value: 'Rp3.33 million', note: 'Per month, August 2025' },
  { label: 'Workers underemployed', value: '11.6 million', note: 'Under 35 hours a week and wanting more' },
];

// Demographic shape from the 2025 Intercensal Survey (BPS SUPAS 2025).
export const DEMOGRAPHY_2025 = [
  { label: 'Working-age share (15–64)', value: '68.94%', note: 'The demographic dividend, still open' },
  { label: 'Aged 60 and over', value: '11.97%', note: 'Up from 7.59% in 2010 — the population is ageing' },
  { label: 'Fertility rate', value: '2.13 children', note: 'Per woman, just above replacement level' },
  { label: 'Living on Java', value: '55.65%', note: 'Six provinces hold over half the nation' },
];

// The provinces as counted by the 2020 Population Census (BPS): the last full
// headcount. Since 2022 the island of Papua has been divided further, taking
// the country to 38 provinces; the census table keeps the 2020 boundaries so
// every figure here is one consistent count. Areas are BPS land areas, km².
export const PROVINCES = [
  { slug: 'aceh', name: 'Aceh', capital: 'Banda Aceh', group: 'Sumatra', areaKm2: 57956, population: 5274871 },
  { slug: 'north-sumatra', name: 'North Sumatra', capital: 'Medan', group: 'Sumatra', areaKm2: 72981, population: 14799361 },
  { slug: 'west-sumatra', name: 'West Sumatra', capital: 'Padang', group: 'Sumatra', areaKm2: 42012, population: 5534472 },
  { slug: 'riau', name: 'Riau', capital: 'Pekanbaru', group: 'Sumatra', areaKm2: 87023, population: 6494087 },
  { slug: 'jambi', name: 'Jambi', capital: 'Jambi', group: 'Sumatra', areaKm2: 50058, population: 3548228 },
  { slug: 'south-sumatra', name: 'South Sumatra', capital: 'Palembang', group: 'Sumatra', areaKm2: 91592, population: 8467432 },
  { slug: 'bengkulu', name: 'Bengkulu', capital: 'Bengkulu', group: 'Sumatra', areaKm2: 19919, population: 2010670 },
  { slug: 'lampung', name: 'Lampung', capital: 'Bandar Lampung', group: 'Sumatra', areaKm2: 34623, population: 9007848 },
  { slug: 'bangka-belitung', name: 'Bangka Belitung Islands', capital: 'Pangkal Pinang', group: 'Sumatra', areaKm2: 16424, population: 1455678 },
  { slug: 'riau-islands', name: 'Riau Islands', capital: 'Tanjung Pinang', group: 'Sumatra', areaKm2: 8269, population: 2064564 },
  { slug: 'jakarta', name: 'Jakarta', capital: 'Jakarta', group: 'Java', areaKm2: 664, population: 10562088 },
  { slug: 'west-java', name: 'West Java', capital: 'Bandung', group: 'Java', areaKm2: 35377, population: 48274162 },
  { slug: 'central-java', name: 'Central Java', capital: 'Semarang', group: 'Java', areaKm2: 32800, population: 36516035 },
  { slug: 'yogyakarta', name: 'Yogyakarta', capital: 'Yogyakarta', group: 'Java', areaKm2: 3133, population: 3668719 },
  { slug: 'east-java', name: 'East Java', capital: 'Surabaya', group: 'Java', areaKm2: 47803, population: 40665696 },
  { slug: 'banten', name: 'Banten', capital: 'Serang', group: 'Java', areaKm2: 9662, population: 11904562 },
  { slug: 'bali', name: 'Bali', capital: 'Denpasar', group: 'Bali & Nusa Tenggara', areaKm2: 5780, population: 4317404 },
  { slug: 'west-nusa-tenggara', name: 'West Nusa Tenggara', capital: 'Mataram', group: 'Bali & Nusa Tenggara', areaKm2: 18572, population: 5320092 },
  { slug: 'east-nusa-tenggara', name: 'East Nusa Tenggara', capital: 'Kupang', group: 'Bali & Nusa Tenggara', areaKm2: 48718, population: 5325566 },
  { slug: 'west-kalimantan', name: 'West Kalimantan', capital: 'Pontianak', group: 'Kalimantan', areaKm2: 147307, population: 5414390 },
  { slug: 'central-kalimantan', name: 'Central Kalimantan', capital: 'Palangka Raya', group: 'Kalimantan', areaKm2: 153564, population: 2669969 },
  { slug: 'south-kalimantan', name: 'South Kalimantan', capital: 'Banjarbaru', group: 'Kalimantan', areaKm2: 38744, population: 4073584 },
  { slug: 'east-kalimantan', name: 'East Kalimantan', capital: 'Samarinda', group: 'Kalimantan', areaKm2: 127346, population: 3766039 },
  { slug: 'north-kalimantan', name: 'North Kalimantan', capital: 'Tanjung Selor', group: 'Kalimantan', areaKm2: 75467, population: 701814 },
  { slug: 'north-sulawesi', name: 'North Sulawesi', capital: 'Manado', group: 'Sulawesi', areaKm2: 13851, population: 2621923 },
  { slug: 'central-sulawesi', name: 'Central Sulawesi', capital: 'Palu', group: 'Sulawesi', areaKm2: 61841, population: 2985734 },
  { slug: 'south-sulawesi', name: 'South Sulawesi', capital: 'Makassar', group: 'Sulawesi', areaKm2: 46717, population: 9073509 },
  { slug: 'southeast-sulawesi', name: 'Southeast Sulawesi', capital: 'Kendari', group: 'Sulawesi', areaKm2: 38067, population: 2624875 },
  { slug: 'gorontalo', name: 'Gorontalo', capital: 'Gorontalo', group: 'Sulawesi', areaKm2: 11257, population: 1171681 },
  { slug: 'west-sulawesi', name: 'West Sulawesi', capital: 'Mamuju', group: 'Sulawesi', areaKm2: 16787, population: 1419229 },
  { slug: 'maluku', name: 'Maluku', capital: 'Ambon', group: 'Maluku & Papua', areaKm2: 46914, population: 1848923 },
  { slug: 'north-maluku', name: 'North Maluku', capital: 'Sofifi', group: 'Maluku & Papua', areaKm2: 31982, population: 1282937 },
  { slug: 'west-papua', name: 'West Papua', capital: 'Manokwari', group: 'Maluku & Papua', areaKm2: 102955, population: 1134068 },
  { slug: 'papua', name: 'Papua', capital: 'Jayapura', group: 'Maluku & Papua', areaKm2: 319036, population: 4303707 },
];

export const CENSUS_TOTAL_2020 = 270203917;

// Consumer-price inflation, calendar year, % year on year (BPS CPI:
// 2022's 5.51% is the post-fuel-subsidy spike; 2024's 1.57% the low).
export const INFLATION_ANNUAL = [
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
  { year: 2025, value: 2.86 },
];

// Anchors for the pay calculator (rupiah a month, 2025): the national
// poverty line and the average employee wage, both BPS.
export const POVERTY_LINE_MONTHLY = 609160; // March 2025
export const AVG_WAGE_MONTHLY = 3330000; // Sakernas, August 2025

// Provincial minimum wages (UMP) 2025, Rp a month, set by Permenaker
// No. 16 of 2024 (+6.5% on 2024). Jakarta is the highest in the country,
// Central Java the lowest; the rest are the other Java provinces plus
// Papua and Bali, the names a reader is most likely to look up. The
// average across all 38 provinces is Rp3,315,728 (Ministry of Manpower).
export const UMP_2025 = [
  { province: 'Jakarta', value: 5396761 },
  { province: 'Papua', value: 4285850 },
  { province: 'Bali', value: 2996560 },
  { province: 'Banten', value: 2905119 },
  { province: 'East Java', value: 2305985 },
  { province: 'Yogyakarta', value: 2264080 },
  { province: 'West Java', value: 2191232 },
  { province: 'Central Java', value: 2169349 },
];
export const UMP_AVG_2025 = 3315728;

// GDP per person, 2024, current US$ (World Bank, World Development
// Indicators, July 2026 update). Indonesia also stands at about $16,450
// in purchasing-power dollars — what a dollar buys at home, not what it
// exchanges for — so the table compares the nominal dollars.
export const ASEAN_GDP_PC_2024 = [
  { label: 'Singapore', value: 94897 },
  { label: 'Malaysia', value: 12625 },
  { label: 'Thailand', value: 7387 },
  { label: 'Indonesia', value: 4958, color: '#c8402a' },
  { label: 'Vietnam', value: 4536 },
  { label: 'Philippines', value: 4090 },
];

// Indonesia, ten years apart. 2015 comes from the BPS releases of the
// time (GDP release No. 16/02/Th. XIX, February 2016; Sakernas August
// 2015; Susenas September 2015; IPM 2015). 2025 is the same series as
// elsewhere on this site; GDP per person uses 2024, the latest year the
// World Bank has published.
export const DECADE = [
  { label: 'Population', then: '255.5 million', now: '284.44 million', change: '+28.9 million people' },
  { label: 'GDP at current prices', then: 'Rp11,541 trillion', now: 'Rp23,821 trillion', change: 'More than doubled' },
  { label: 'GDP per person', then: 'US$3,377', now: 'US$4,958', change: '+47% in dollars' },
  { label: 'Economic growth', then: '4.79%', now: '5.11%', change: 'A steadier 5%' },
  { label: 'Inflation, year on year', then: '3.35%', now: '2.86%', change: 'Inside the target band' },
  { label: 'Open unemployment (August)', then: '6.18%', now: '4.85%', change: '−1.33 points' },
  { label: 'Poverty rate (September)', then: '11.13%', now: '8.25%', change: '−2.88 points' },
  { label: 'Human Development Index', then: '69.55', now: '75.90', change: '+6.35 points' },
];

// Every series on the site, named for the Sources page: what it is, who
// publishes it, and the release it was read from.
export const SOURCES = [
  { topic: 'Population, mid-2025', publisher: 'BPS — Statistics Indonesia', detail: 'Mid-year projection on the 2020 census base: 284,438,800 people. The 2025 Intercensal Survey (SUPAS) counted 284.67 million on its own definitions.' },
  { topic: 'Population by census year', publisher: 'BPS — Statistics Indonesia', detail: 'Population Censuses 1971, 1980, 1990, 2000, 2010 and 2020 (270,203,917 people in 2020).' },
  { topic: 'Population by province', publisher: 'BPS — Statistics Indonesia', detail: '2020 Population Census counts and BPS land areas. West Java remains the largest province: 50.76 million in the mid-2025 estimate.' },
  { topic: 'GDP and growth', publisher: 'BPS — Statistics Indonesia', detail: 'National accounts: GDP at current prices Rp22,139 trillion in 2024 and Rp23,821 trillion in 2025; growth 5.03% (2024) and 5.11% (2025). The World Bank puts 2024 GDP at US$1.396 trillion, 16th in the world.' },
  { topic: 'Inflation', publisher: 'BPS — Statistics Indonesia', detail: 'Consumer Price Index release for October 2025 (Berita Resmi Statistik No. 93/11/Th. XXVIII): 2.86% year on year, CPI 109.04 (2022 = 100).' },
  { topic: 'Jobs and wages', publisher: 'BPS — Statistics Indonesia', detail: 'National Labour Force Survey (Sakernas), August 2025, released 5 November 2025: open unemployment 4.85%, 57.8% of workers informal.' },
  { topic: 'Poverty', publisher: 'BPS — Statistics Indonesia', detail: 'National Socioeconomic Survey (Susenas): 8.47% in March 2025 against a poverty line of Rp609,160 per person per month; 8.25% in September 2025.' },
  { topic: 'Human development', publisher: 'BPS — Statistics Indonesia', detail: 'Indeks Pembangunan Manusia 2025 (released 5 November 2025): 75.90, “high” category; life expectancy 74.47 years.' },
  { topic: 'Age structure and fertility', publisher: 'BPS — Statistics Indonesia', detail: '2025 Intercensal Survey (SUPAS): working-age share 68.94%, aged 60+ 11.97%, fertility 2.13 children per woman.' },
  { topic: 'Foreign trade', publisher: 'BPS — Statistics Indonesia', detail: 'Merchandise exports US$264.7 billion and imports US$233.7 billion in 2024, a surplus of US$31.0 billion.' },
  { topic: 'Annual inflation', publisher: 'BPS — Statistics Indonesia', detail: 'Consumer Price Index, calendar-year change: 2.72% (2019), 1.68% (2020), 1.87% (2021), 5.51% (2022), 2.61% (2023), 1.57% (2024), 2.86% (2025).' },
  { topic: 'Minimum wages by province', publisher: 'Ministry of Manpower — Permenaker No. 16 of 2024', detail: 'Provincial minimum wages (UMP) 2025, up 6.5% on 2024: Jakarta Rp5,396,761 (highest), Central Java Rp2,169,349 (lowest); the average across all 38 provinces is Rp3,315,728.' },
  { topic: 'GDP per person in ASEAN', publisher: 'World Bank — World Development Indicators', detail: 'GDP per capita, current US$, 2024 (July 2026 update): Singapore $94,897; Malaysia $12,625; Thailand $7,387; Indonesia $4,958; Vietnam $4,536; Philippines $4,090. Indonesia in purchasing-power terms is about $16,450.' },
  { topic: 'Indonesia in 2015', publisher: 'BPS — Statistics Indonesia', detail: 'GDP release No. 16/02/Th. XIX (February 2016): GDP Rp11,540.8 trillion, growth 4.79%, GDP per person US$3,377. Sakernas August 2015: unemployment 6.18%. Susenas September 2015: poverty 11.13% (28.51 million people). IPM 2015: 69.55. Population 255.5 million (SUPAS 2015).' },
];
