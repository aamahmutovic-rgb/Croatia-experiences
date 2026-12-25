// Top 10 things to do, town maps and trips across Croatia. Loads after blog.js.
// Data: guide/<town>.json (places, official link) and guide/trips.json. Built by ../build.py.
Object.assign(TEXT, {
  trips: ['Trips', 'Putovanja'], trip: ['Trips', 'Putovanja'], todo: ['Things to do', 'Što raditi'],
  tripsT: ['Trips across Croatia', 'Putovanja kroz Hrvatsku'],
  tripsLead: ['Ready-made routes from north to south, with every stop, how to get from one to the next by car, bus or boat, what it costs and which tours to take on the way.', 'Gotove rute od sjevera do juga: svako zaustavljanje, kako doći autom, autobusom ili brodom, koliko košta i koje ture uzeti usput.'],
  tripDays: ['{n} days', '{n} dana'], tripStops: ['{n} stops', 'Zaustavljanja: {n}'], tripDay: ['Day {d}', 'Dan {d}'], tripDaysN: ['Days {d}', 'Dani {d}'],
  tripRoute: ['The route', 'Ruta'], tripLegs: ['Getting from place to place', 'Kako od mjesta do mjesta'], tripPlan: ['Day by day', 'Dan po dan'],
  byCar: ['By car', 'Autom'], byBus: ['By bus', 'Autobusom'], byBoat: ['By boat', 'Brodom'], byTrain: ['By train', 'Vlakom'],
  tripHere: ['Trips that stop in {c}', 'Putovanja koja staju u mjestu {c}'], tripTours: ['Tours in {c}', 'Ture: {c}'],
  top10: ['Top 10 things to do in {c}', 'Top 10: što raditi u mjestu {c}'], top10All: ['See all 10 with photos', 'Pogledaj svih 10 sa slikama'],
  mapT: ['Map of {c}', 'Mapa: {c}'], mapNote: ['Map data from OpenStreetMap', 'Podaci mape: OpenStreetMap'], photoBy: ['Photo', 'Foto'],
  links: ['Official links', 'Službeni linkovi'], visit: ['Official tourist information for {c}', 'Službene turističke informacije: {c}'],
  todoAll: ['Things to do in every town', 'Što raditi u svakom mjestu'], near: ['Around this tour', 'U blizini ove ture'],
  guideLang: ['', 'Opisi su na engleskom jeziku.'],
  food: ['Taste Croatia', 'Okusi Hrvatske'], foodT: ['Taste Croatia: one local dish in each of {n} towns', 'Okusi Hrvatske: jedno domaće jelo u svakom od {n} mjesta'],
  foodLead: ['Croatia does not have one cuisine. It has dozens, and many dishes belong to a single town or island. This is what to order where, and the food and wine tours that take you to the people who make it.', 'Hrvatska nema jednu kuhinju, nego desetke, a mnoga jela pripadaju samo jednom gradu ili otoku. Ovdje piše što gdje naručiti, uz gastro ture koje vas vode do ljudi koji to rade.'],
  foodTour: ['Taste it on a tour', 'Probajte na turi'], foodTown: ['Tours in {c}', 'Ture: {c}'], foodAll: ['All food and wine tours', 'Sve gastro i vinske ture'],
});
const GUIDE = {
  cache: {}, trips: null,
  async load(city) {
    if (!D.cities.some((c) => c.slug === city)) return { places: [] };
    if (!GUIDE.cache[city]) { const r = await fetch(`guide/${city}.json`); GUIDE.cache[city] = r.ok ? await r.json() : { places: [] }; }
    return GUIDE.cache[city];
  },
  async all() {
    if (!GUIDE.trips) { const r = await fetch('guide/trips.json'); if (!r.ok) throw new Error('load'); GUIDE.trips = await r.json(); }
    return GUIDE.trips;
  },
  out: (href, label) => `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}</a>`,
  note: () => (LANG === 'hr' ? `<p class="bcount">${t('guideLang')}</p>` : ''),
  // A plain map: OpenStreetMap tiles in an SVG, numbered pins on top. pts: [{lat, lng, n, title, href | i}]
  map(pts, o = {}) {
    pts = pts.filter((p) => p.lat && p.lng);
    if (!pts.length) return '';
    const W = 600, H = o.h || 400, T = 256, pad = 46;
    const X = (lng, z) => ((lng + 180) / 360) * T * 2 ** z;
    const Y = (lat, z) => { const s = Math.sin((lat * Math.PI) / 180); return (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * T * 2 ** z; };
    const span = (z, f, k) => Math.max(...pts.map((p) => f(p[k], z))) - Math.min(...pts.map((p) => f(p[k], z)));
    let z = o.max || 15;
    while (z > 6 && (span(z, X, 'lng') > W - 2 * pad || span(z, Y, 'lat') > H - 2 * pad)) z--;
    const mid = (f, k) => (Math.max(...pts.map((p) => f(p[k], z))) + Math.min(...pts.map((p) => f(p[k], z)))) / 2;
    const x0 = Math.round(mid(X, 'lng') - W / 2), y0 = Math.round(mid(Y, 'lat') - H / 2);
    let tiles = '';
    for (let tx = Math.floor(x0 / T); tx <= Math.floor((x0 + W) / T); tx++) for (let ty = Math.floor(y0 / T); ty <= Math.floor((y0 + H) / T); ty++) {
      tiles += `<image href="https://tile.openstreetmap.org/${z}/${tx}/${ty}.png" x="${tx * T - x0}" y="${ty * T - y0}" width="${T}" height="${T}"/>`;
    }
    // pins that would sit on top of each other are spread in a small ring
    const xy = pts.map((p) => [X(p.lng, z) - x0, Y(p.lat, z) - y0]);
    xy.forEach((a, i) => { const same = xy.map((b, j) => (Math.hypot(a[0] - b[0], a[1] - b[1]) < 3 ? j : -1)).filter((j) => j >= 0); if (same.length > 1) same.forEach((j, k) => { const g = (k / same.length) * 2 * Math.PI; xy[j] = [xy[j][0] + 20 * Math.cos(g), xy[j][1] + 20 * Math.sin(g)]; }); });
    const line = o.line ? `<polyline class="gline" points="${xy.map((a) => a.map((v) => v.toFixed(1)).join(',')).join(' ')}"/>` : '';
    const pins = pts.map((p, i) => { const [x, y] = xy[i].map((v) => v.toFixed(1)); return `<a class="gpin" ${p.href ? `href="${esc(p.href)}"` : `data-c="pin" data-i="${p.n}" tabindex="0" role="button"`} aria-label="${p.n}. ${esc(p.title)}"><title>${p.n}. ${esc(p.title)}</title><circle cx="${x}" cy="${y}" r="13"/><text x="${x}" y="${+y + 4.5}">${p.n}</text></a>`; }).join('');
    return `<figure class="gmap"><svg viewBox="0 0 ${W} ${H}" role="group" aria-label="${esc(o.label || '')}">${tiles}${line}${pins}</svg><figcaption>${t('mapNote')}: ${GUIDE.out('https://www.openstreetmap.org/copyright', '© OpenStreetMap')}</figcaption></figure>`;
  },
  photo: (p) => (p.img ? `<div class="ph"><img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy"></div>` : ''),
  top(c, g, full) {
    if (!g.places.length) return '';
    const pins = g.places.map((p, i) => ({ ...p, n: i + 1, title: p.name, ...(full ? {} : { href: `?p=todo&city=${c.slug}` }) }));
    return `<div class="gtop"><div class="gside">${GUIDE.map(pins, { label: t('mapT', { c: c.name }) })}${full ? '' : `<ol class="gnames">${g.places.map((p) => `<li>${esc(p.name)}</li>`).join('')}</ol><p><a class="btn sm" href="?p=todo&city=${c.slug}">${t('top10All')}</a></p>`}</div>
      ${full ? `<ol class="gten" lang="en">${g.places.map((p, i) => `<li id="place-${i + 1}">${GUIDE.photo(p)}<div><h3><span>${i + 1}</span>${esc(p.name)}</h3><p>${esc(p.text)}</p>${p.img ? `<small>${t('photoBy')}: ${GUIDE.out(p.page, p.credit)}</small>` : ''}</div></li>`).join('')}</ol>` : ''}</div>`;
  },
  cards: (l) => `<div class="gtrips">${l.map((x) => `<a href="?p=trip&id=${x.id}"><b>${esc(x.title)}</b><span>${x.stops.map((s) => esc(cityOf(s).name)).filter((n, i, a) => n !== a[i - 1]).join(' · ')}</span><small>${t('tripDays', { n: x.days })}</small></a>`).join('')}</div>`,
  async here(c) { const d = await GUIDE.all().catch(() => null), l = d ? d.trips.filter((x) => x.stops.includes(c.slug)) : []; return l.length ? `<section><h2>${esc(t('tripHere', { c: c.name }))}</h2>${GUIDE.cards(l)}</section>` : ''; },
  links(d, g, c) {
    const l = [...(g && g.link ? [[t('visit', { c: c.name }), g.link]] : []), ...(d ? d.links : [])];
    return l.length ? `<section class="glinks"><h2>${t('links')}</h2><ul>${l.map(([n, u]) => `<li>${GUIDE.out(u, n)}</li>`).join('')}</ul></section>` : '';
  },
  // Under the tours on a town page: trips first, then the top 10 with the map
  async city(c) {
    const g = await GUIDE.load(c.slug).catch(() => ({ places: [] }));
    return `<div class="wrap">${await GUIDE.here(c)}${g.places.length ? `<section><h2>${esc(t('top10', { c: c.name }))}</h2>${GUIDE.note()}${GUIDE.top(c, g, false)}</section>` : ''}</div>`;
  },
  // Under a guide article or a tour
  async under(c, head) {
    const g = await GUIDE.load(c.slug).catch(() => ({ places: [] })), d = await GUIDE.all().catch(() => null);
    return `${await GUIDE.here(c)}${g.places.length ? `<section><h2>${esc(head || t('top10', { c: c.name }))}</h2>${GUIDE.top(c, g, false)}</section>` : ''}${GUIDE.links(d, g, c)}`;
  },
};
clicks.pin = (b) => { const el = document.getElementById('place-' + b.dataset.i); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches && e.target.matches('.gpin[data-c]')) clicks.pin(e.target); });

pages.todo = async (q) => {
  const c = D.cities.find((x) => x.slug === q.get('city'));
  if (!c) {
    return `<div class="wrap"><h1>${t('todoAll')}</h1><div class="regions">${REGIONS.map((r) => `<div><h3>${t(r)}</h3><ul>${D.cities.filter((x) => x.region === r).map((x) => `<li><a href="?p=todo&city=${x.slug}">${esc(x.name)}</a></li>`).join('')}</ul></div>`).join('')}</div></div>`;
  }
  const g = await GUIDE.load(c.slug), d = await GUIDE.all().catch(() => null), tours = D.tours.filter((x) => x.city === c.slug).sort((a, b) => isOpen(b) - isOpen(a));
  const posts = typeof BLOG !== 'undefined' ? await BLOG.load(c.slug).catch(() => []) : [];
  document.title = `${t('top10', { c: c.name })} | ${CX.name}`;
  return `<div class="wrap"><nav class="crumb"><a href="?p=todo">${t('todo')}</a> / <a href="?city=${c.slug}">${esc(c.name)}</a></nav>
    <h1>${esc(t('top10', { c: c.name }))}</h1><p class="intro">${esc(c.blurb)}</p>${GUIDE.note()}${GUIDE.top(c, g, true)}
    ${tours.length ? `<section><h2>${esc(t('tripTours', { c: c.name }))}</h2>${grid(tours.slice(0, 8))}<p class="run"><a href="?city=${c.slug}">${esc(c.name)}: ${t('tours')}</a></p></section>` : ''}
    ${await GUIDE.here(c)}${posts.length ? `<section><h2>${esc(t('blogCity', { c: c.name }))}</h2>${BLOG.list(c.slug, posts)}</section>` : ''}${GUIDE.links(d, g, c)}</div>`;
};
pages.food = async () => {
  const r = await fetch('guide/food.json'); if (!r.ok) throw new Error('load');
  const l = await r.json(), eat = D.tours.filter((x) => x.category === 'food').sort((a, b) => isOpen(b) - isOpen(a));
  document.title = `${t('food')} | ${CX.name}`;
  return `<div class="wrap"><nav class="crumb"><a href="?p=blog">${t('blog')}</a></nav><h1>${esc(t('foodT', { n: l.length }))}</h1><p class="intro">${t('foodLead')}</p>${GUIDE.note()}
    ${REGIONS.map((reg) => { const cs = D.cities.filter((c) => c.region === reg && l.some((x) => x.town === c.slug)); return cs.length ? `<section><h2>${t(reg)}</h2><div class="gfood">${cs.map((c) => { const x = l.find((y) => y.town === c.slug), tour = eat.find((y) => y.city === c.slug);
      return `<div><p class="meta"><a href="?city=${c.slug}">${esc(c.name)}</a></p><h3 lang="en">${esc(x.name)}</h3><p lang="en">${esc(x.text)}</p><p>${tour ? `${t('foodTour')}: <a href="?tour=${esc(tour.slug)}">${esc(tour.title)}</a>${isOpen(tour) ? '' : ` <span class="meta">(${t('planned')})</span>`}` : `<a href="?city=${c.slug}">${esc(t('foodTown', { c: c.name }))}</a>`}</p></div>`; }).join('')}</div></section>` : ''; }).join('')}
    ${eat.length ? `<section><h2>${t('foodAll')}</h2>${grid(eat.slice(0, 12))}<p class="run"><a href="?p=tours&cat=food">${t('foodAll')}</a></p></section>` : ''}</div>`;
};
pages.trips = async () => {
  const d = await GUIDE.all();
  return `<div class="wrap"><h1>${t('tripsT')}</h1><p class="intro">${t('tripsLead')}</p>${GUIDE.note()}${GUIDE.cards(d.trips)}${GUIDE.links(d)}</div>`;
};
pages.trip = async (q) => {
  const d = await GUIDE.all(), x = d.trips.find((y) => y.id === q.get('id'));
  if (!x) return pages.missing();
  document.title = `${x.title} | ${CX.name}`;
  const name = (s) => cityOf(s).name, pts = x.stops.map((s, i) => ({ ...cityOf(s), n: i + 1, title: name(s), href: `?city=${s}` }));
  const modes = [['car', 'byCar'], ['bus', 'byBus'], ['boat', 'byBoat'], ['train', 'byTrain']];
  const has = (m) => x.legs.some((l) => d.legs[l][m]);
  return `<div class="wrap"><nav class="crumb"><a href="?p=trips">${t('trips')}</a></nav><article class="gtrip"><div lang="en"><h1>${esc(x.title)}</h1><p class="intro">${esc(x.lead)}</p></div>
    <p class="facts"><span>${t('tripDays', { n: x.days })}</span><span>${t('tripStops', { n: new Set(x.stops).size })}</span>${modes.filter(([m]) => has(m)).map(([, k]) => `<span>${t(k)}</span>`).join('')}</p>
    <section><h2>${t('tripRoute')}</h2>${GUIDE.map(pts, { line: true, max: 11, h: 520, label: x.title })}<ol class="gstops">${x.stops.map((s) => `<li><a href="?city=${s}">${esc(name(s))}</a></li>`).join('')}</ol></section>
    <section><h2>${t('tripPlan')}</h2>${x.plan.map(([day, s, text]) => { const c = cityOf(s), tours = D.tours.filter((y) => y.city === s).sort((a, b) => isOpen(b) - isOpen(a) || b.featured - a.featured).slice(0, 3);
      return `<div class="gday"><h3><span>${t(day.includes('-') ? 'tripDaysN' : 'tripDay', { d: day })}</span>${esc(c.name)}</h3><p lang="en">${esc(text)}</p><p><a href="?p=todo&city=${s}">${esc(t('top10', { c: c.name }))}</a></p>${tours.length ? grid(tours) : ''}</div>`; }).join('')}</section>
    <section><h2>${t('tripLegs')}</h2>${x.legs.map((l) => { const [a, b] = l.split('-'), g = d.legs[l], i = x.stops.indexOf(a), j = x.stops.indexOf(b), fwd = i >= 0 && j >= 0 ? i < j || (j === 0 && i === x.stops.length - 2) : true;
      return `<div class="gleg"><h3>${esc(name(fwd ? a : b))} → ${esc(name(fwd ? b : a))}</h3><dl lang="en">${modes.filter(([m]) => g[m]).map(([m, k]) => `<dt lang="${LANG}">${t(k)}</dt><dd>${esc(g[m])}</dd>`).join('')}</dl></div>`; }).join('')}<p class="bcount" lang="en">${esc(d.note)}</p></section>
    </article>${GUIDE.links(d)}</div>`;
};
// Menu link, and the trips and nearby places under every tour
{
  const bar = shell, tour = pages.tour;
  shell = (q) => {
    bar(q);
    const cur = q.get('p');
    $('#top nav').insertAdjacentHTML('beforeend', `<a href="?p=trips"${['trips', 'trip'].includes(cur) ? ' aria-current="page"' : ''}>${t('trips')}</a>`);
    $('#foot nav').insertAdjacentHTML('afterbegin', `<a href="?p=todo">${t('todo')}</a><a href="?p=food">${t('food')}</a>`);
  };
  pages.tour = async (q) => {
    const html = await tour.call(pages, q), x = D.tours.find((y) => y.slug === q.get('tour')), c = x && D.cities.find((y) => y.slug === x.city);
    return c ? `${html}<div class="wrap">${await GUIDE.under(c, t('near'))}</div>` : html;
  };
}
