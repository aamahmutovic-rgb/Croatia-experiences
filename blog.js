// Travel guides. Loads after app.js and portal.js. One file of posts per town: blog/<town>.json
Object.assign(TEXT, {
  blog: ['Travel guides', 'Vodiči'], post: ['Travel guides', 'Vodiči'],
  blogLead: ['What to see, where to swim and what to eat in {n} places, with the tours that take you there.', 'Što vidjeti, gdje se kupati i što jesti na {n} mjesta, uz ture koje vas tamo vode.'],
  blogCity: ['{c}: travel guides', '{c}: vodiči'], blogAll: ['All guides for {c}', 'Svi vodiči: {c}'],
  blogTours: ['Tours from this guide', 'Ture iz ovog vodiča'], blogMore: ['More about {c}', 'Još o mjestu {c}'],
  blogLang: ['', 'Članci su na engleskom jeziku.'], blogCount: ['{n} guides', 'Vodiča: {n}'],
});
const BLOG = {
  cache: {},
  async load(city) {
    if (!D.cities.some((c) => c.slug === city)) return [];
    if (!BLOG.cache[city]) {
      const r = await fetch(`blog/${city}.json`);
      if (!r.ok) throw new Error('load');
      BLOG.cache[city] = await r.json();
    }
    return BLOG.cache[city];
  },
  url: (city, p) => `?p=post&city=${city}&id=${encodeURIComponent(p.id)}`,
  list: (city, l) => `<ul class="posts">${l.map((p) => `<li><a href="${BLOG.url(city, p)}"><h3>${esc(p.title)}</h3><p>${esc(p.intro)}</p></a></li>`).join('')}</ul>`,
  note: () => (LANG === 'hr' ? `<p class="bcount">${t('blogLang')}</p>` : ''),
  tours: (p) => p.tours.map((s) => D.tours.find((x) => x.slug === s)).filter(Boolean),
};
pages.blog = async (q) => {
  const c = D.cities.find((x) => x.slug === q.get('city'));
  if (!c) {
    return `<div class="wrap"><h1>${t('blog')}</h1><p>${t('blogLead', { n: D.cities.length })}</p>${BLOG.note()}${typeof GUIDE !== 'undefined' ? `<div class="gtrips"><a href="?p=food"><b>${esc(t('foodT', { n: D.cities.length }))}</b><span>${t('foodLead')}</span></a></div>` : ''}
      <div class="regions">${REGIONS.map((r) => `<div><h3>${t(r)}</h3><ul>${D.cities.filter((x) => x.region === r).map((x) => `<li><a href="?p=blog&city=${x.slug}">${esc(x.name)}</a></li>`).join('')}</ul></div>`).join('')}</div></div>`;
  }
  const l = await BLOG.load(c.slug);
  document.title = `${t('blogCity', { c: c.name })} | ${CX.name}`;
  return `<div class="wrap"><nav class="crumb"><a href="?p=blog">${t('blog')}</a> / <a href="?city=${c.slug}">${esc(c.name)}</a></nav>
    <h1>${esc(t('blogCity', { c: c.name }))}</h1><p class="bcount">${t('blogCount', { n: l.length })}${typeof GUIDE !== 'undefined' ? ` · <a href="?p=todo&city=${c.slug}">${esc(t('top10', { c: c.name }))}</a>` : ''}</p>${BLOG.note()}${BLOG.list(c.slug, l)}</div>`;
};
pages.post = async (q) => {
  const c = D.cities.find((x) => x.slug === q.get('city')), l = c ? await BLOG.load(c.slug) : [], i = l.findIndex((p) => p.id === q.get('id'));
  if (i < 0) return pages.missing();
  const p = l[i], tours = BLOG.tours(p), photo = tours.find((x) => x.images[0]);
  document.title = `${p.title} | ${CX.name}`;
  const more = [1, 2, 3, 4].map((n) => l[(i + n) % l.length]);
  return `<div class="wrap"><article class="post" lang="en"><nav class="crumb" lang="${LANG}"><a href="?p=blog">${t('blog')}</a> / <a href="?p=blog&city=${c.slug}">${esc(c.name)}</a></nav>
    <h1>${esc(p.title)}</h1><p class="intro">${esc(p.intro)}</p>${photo ? img(photo.images[0], photo.title, '', false) : ''}
    ${p.parts.map(([h, x]) => `<h2>${esc(h)}</h2><p>${esc(x)}</p>`).join('')}</article>
    ${tours.length ? `<section><h2>${t('blogTours')}</h2>${grid(tours)}</section>` : ''}
    <section><h2>${esc(t('blogMore', { c: c.name }))}</h2>${BLOG.list(c.slug, more)}<p class="run"><a href="?p=blog&city=${c.slug}">${esc(t('blogAll', { c: c.name }))}</a></p></section>
    ${typeof GUIDE !== 'undefined' ? await GUIDE.under(c) : ''}</div>`;
};
// Adds the guides to the town page and to the menu, so app.js stays as it is
{
  const city = pages.city, bar = shell;
  pages.city = async (q) => {
    const html = await city(q), c = D.cities.find((x) => x.slug === q.get('city'));
    if (!c) return html;
    const l = await BLOG.load(c.slug).catch(() => []);
    return html + (typeof GUIDE !== 'undefined' ? await GUIDE.city(c) : '') + (l.length ? `<div class="wrap"><section><h2>${esc(t('blogCity', { c: c.name }))}</h2>${BLOG.note()}${BLOG.list(c.slug, l)}</section></div>` : '');
  };
  shell = (q) => {
    bar(q);
    const on = ['blog', 'post'].includes(q.get('p'));
    $('#top nav').insertAdjacentHTML('beforeend', `<a href="?p=blog"${on ? ' aria-current="page"' : ''}>${t('blog')}</a>`);
  };
}
