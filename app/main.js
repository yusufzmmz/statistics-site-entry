// main.js — the router. NusaData is one page with hash routes, so the whole
// site works from static files with no server logic: #/ is the overview,
// #/people, #/economy, #/provinces, #/prices, #/world and #/sources are the
// sections, and #/province/<slug> is one province's page.

import { viewOverview, viewPeople, viewEconomy, viewProvinces, viewProvince, viewPrices, viewWorld, viewSources } from './views.js';

const app = document.getElementById('app');

const ROUTES = [
  { match: /^#?\/?$/, view: viewOverview, nav: 'overview' },
  { match: /^#\/people$/, view: viewPeople, nav: 'people' },
  { match: /^#\/economy$/, view: viewEconomy, nav: 'economy' },
  { match: /^#\/provinces$/, view: viewProvinces, nav: 'provinces' },
  { match: /^#\/province\/([\w-]+)$/, view: (el, m) => viewProvince(el, m[1]), nav: 'provinces' },
  { match: /^#\/prices$/, view: viewPrices, nav: 'prices' },
  { match: /^#\/world$/, view: viewWorld, nav: 'world' },
  { match: /^#\/sources$/, view: viewSources, nav: 'sources' },
];

function render() {
  const hash = location.hash || '#/';
  const route = ROUTES.find((r) => r.match.test(hash)) || ROUTES[0];
  const m = hash.match(route.match);
  route.view(app, m);
  document.querySelectorAll('.site-nav a').forEach((a) =>
    a.classList.toggle('active', a.dataset.nav === route.nav));
  if (!render.keepScroll) window.scrollTo(0, 0);
  render.keepScroll = false;
}

window.addEventListener('hashchange', render);
render();
