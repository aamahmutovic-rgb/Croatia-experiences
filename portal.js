// Supplier sign-up, supplier portal and admin. Hiding a button here is only for looks: the database checks every action.
const P = { me: null, apply: null };
const chip = (s) => `<span class="chip ${s}">${t('st_' + s)}</span>`;
const btn = (c, k, d = {}, cls = 'sm') => `<button class="btn ${cls}" data-c="${c}"${Object.entries(d).map(([a, v]) => ` data-${a}="${esc(v)}"`).join('')}>${t(k)}</button>`;
const tabs = (p, l, cur) => `<nav class="tabs">${l.map(([k, n]) => `<a href="?p=${p}&tab=${k}"${k === cur ? ' aria-current="page"' : ''}>${t(n)}</a>`).join('')}</nav>`;
const pwField = () => field('password', t('password'), { type: 'password', auto: 'new-password', hint: t('pwHint'), attr: 'minlength="10"', max: 72 });
const when = (d) => new Date(d).toLocaleDateString(LANG === 'hr' ? 'hr-HR' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const lines = (v) => v.split('\n').map((x) => x.trim()).filter(Boolean);
const blank = (k = 'empty') => `<p class="empty">${t(k)}</p>`;
const narrow = (h) => `<div class="wrap narrow">${h}</div>`;

const companyFields = (s = {}) => field('company', t('company'), { v: s.company, max: 120, auto: 'organization' }) + field('contact', t('contactName'), { v: s.contact_name, max: 120, auto: 'name' })
  + field('phone', t('phone'), { v: s.phone, type: 'tel', max: 24, auto: 'tel', attr: 'placeholder="+385" pattern="\\+?[0-9 \\(\\)\\/\\-]{6,24}"' }) + field('city', t('city'), { v: s.city, options: s.city ? cityOptions() : [['', ''], ...cityOptions()] })
  + field('website', t('website'), { v: s.website, opt: 1, type: 'url', max: 299, attr: 'placeholder="https://"' });

pages.apply = (q) => narrow(`<h1>${t('applyT')}</h1><p>${t('supL')}</p><form data-f="apply" class="stack">${companyFields({ city: q.get('city') || '' })}
  ${field('email', t('email'), { type: 'email', auto: 'email', max: 200 })}${field('offer', t('offer'), { area: 5, max: 3000, attr: 'minlength="5"' })}${trap}
  <button class="btn">${t('applyB')}</button><small>${t('agree')} <a href="?p=privacy">${t('privacy')}</a></small></form><p class="run"><a href="?p=login">${t('have')}</a></p>`);
pages.login = () => api.signedIn() ? pages.portal(new URLSearchParams()) : narrow(`<h1>${t('loginT')}</h1><form data-f="login" class="stack">${field('email', t('email'), { type: 'email', auto: 'username', max: 200 })}
  ${field('password', t('password'), { type: 'password', auto: 'current-password', max: 72 })}<button class="btn">${t('login')}</button></form>
  <p class="run"><button class="link" data-c="forgot">${t('forgot')}</button> <a href="?p=apply">${t('noAcc')}</a></p>`);
pages.password = () => narrow(`<h1>${t('newPw')}</h1><form data-f="password" class="stack">${pwField()}<button class="btn">${t('save')}</button></form>`);

forms.apply = async (f) => {
  const v = Object.fromEntries(new FormData(f));
  await api.fn('apply_as_supplier', { p_company: v.company, p_contact: v.contact, p_email: v.email, p_phone: v.phone, p_city: v.city, p_website: v.website, p_offer: v.offer, p_site: v.site });
  delete v.site;
  try { localStorage.setItem('cx_apply', JSON.stringify(v)); } catch {}
  $('#main').innerHTML = narrow(`<h1>${t('appliedT')}</h1><p>${esc(t('appliedL', { e: v.email }))}</p><form data-f="signup" data-email="${esc(v.email)}" class="stack">${pwField()}<button class="btn">${t('create')}</button></form>`);
  scrollTo(0, 0);
};
forms.signup = async (f) => {
  try {
    if (await api.signUp(f.dataset.email, f.password.value)) return go('?p=portal');
    $('#main').innerHTML = narrow(`<h1>${t('appliedT')}</h1><p class="ok">${t('checkMail')}</p><a class="btn" href="?p=login">${t('login')}</a>`);
  } catch (e) {
    if (e.code === 'weak_password') throw e;
    $('#main').innerHTML = narrow(`<h1>${t('appliedT')}</h1><p class="ok">${t('mailOff')}</p>`);
  }
};
forms.login = async (f) => { await api.signIn(f.email.value, f.password.value); D.admin = await api.fn('am_i_admin').catch(() => false); go(D.admin ? '?p=admin' : '?p=portal'); };
forms.password = async (f) => { await api.setPassword(f.password.value); toast(t('saved')); go('?p=portal'); };
clicks.forgot = async () => { const e = $('[name=email]'); if (!e.reportValidity()) return; await api.reset(e.value); toast(t('resetSent')); };
clicks.signout = async () => { await api.signOut(); D.admin = false; go('?p=login'); };

// ---- Supplier portal ----
const PT = [['home', 'tabHome'], ['tours', 'tabTours'], ['bookings', 'tabBook'], ['company', 'tabCompany'], ['legal', 'tabLegal'], ['docs', 'tabDocs']];
pages.portal = async (q) => {
  if (!api.signedIn()) return pages.login();
  const uid = api.user().id;
  [P.me] = await api.get('suppliers?id=eq.' + uid);
  if (!P.me) {
    let v = {}; try { v = JSON.parse(localStorage.getItem('cx_apply')) || {}; } catch {}
    return narrow(`<h1>${t('openAcc')}</h1><form data-f="open" class="stack">${companyFields({ ...v, contact_name: v.contact })}${field('about', t('offer'), { area: 4, v: v.offer, max: 3000 })}<button class="btn">${t('create')}</button></form><p class="run">${btn('signout', 'signOut', {}, 'link')}</p>`);
  }
  const tab = PT.some((x) => x[0] === q.get('tab')) ? q.get('tab') : 'home';
  return `<div class="wrap portal"><div class="row"><h1>${esc(P.me.company)}</h1><div>${chip(P.me.status)} ${btn('signout', 'signOut', {}, 'link')}</div></div>${tabs('portal', PT, tab)}${await portal[tab](uid, q)}</div>`;
};
forms.open = async (f) => {
  const v = Object.fromEntries(new FormData(f));
  await api.fn('open_supplier_account', { p_company: v.company, p_contact: v.contact, p_phone: v.phone, p_city: v.city, p_website: v.website, p_about: v.about });
  localStorage.removeItem('cx_apply'); go('?p=portal');
};
const portal = {
  async home(uid) {
    const [l, d, x] = await Promise.all([api.fn('my_legal_details'), api.get('supplier_documents?select=kind&supplier_id=eq.' + uid), api.get('tours?select=id&supplier_id=eq.' + uid)]);
    const td = [[!!l, 'td1', 'legal'], [d.some((i) => i.kind === 'registration') && d.some((i) => i.kind === 'licence'), 'td2', 'docs'], [x.length > 0, 'td3', 'tours'], [P.me.status === 'approved', 'td4', 'company']];
    return `<h2>${t('todo')}</h2><ul class="todo">${td.map(([ok, k, tab]) => `<li class="${ok ? 'ok' : ''}"><a href="?p=portal&tab=${tab}">${t(k)}</a></li>`).join('')}</ul><section class="safe"><h2>${t('safeT')}</h2><p>${t('safeL')}</p></section>`;
  },
  async tours(uid, q) {
    const l = await api.get(`tours?supplier_id=eq.${uid}&order=created_at.desc`), id = q.get('id');
    if (id) return tourForm(l.find((x) => x.id === id) || {});
    return `<p><a class="btn" href="?p=portal&tab=tours&id=new">${t('addTour')}</a></p>${l.length ? `<div class="list">${l.map((x) => `<article><div><h3>${esc(x.title)}</h3><p>${esc(cityOf(x.city).name)}, ${x.price_eur ? eur(+x.price_eur) : t('onRequest')}</p>${x.review_note ? `<p class="note">${esc(x.review_note)}</p>` : ''}</div>
      <div class="act">${chip(x.status)}<a class="btn sm" href="?p=portal&tab=tours&id=${x.id}">${t('edit')}</a>${x.status === 'live' ? btn('tourState', 'pause', { id: x.id, v: 'paused' }) : x.status === 'paused' ? btn('tourState', 'resume', { id: x.id, v: 'live' }) : ''}</div></article>`).join('')}</div>` : blank('noTours')}`;
  },
  async bookings() {
    const l = await api.fn('my_bookings');
    return l.length ? `<div class="list">${l.map((b) => bookingRow(b)).join('')}</div>` : blank('noBook');
  },
  company: () => `<form data-f="company" class="stack">${companyFields(P.me)}${field('about', t('offer'), { area: 5, v: P.me.about, max: 3000, opt: 1 })}<button class="btn">${t('save')}</button></form>`,
  async legal() {
    const l = await api.fn('my_legal_details');
    return `<p>${t('safeL')}</p>${l ? `<p class="ok">${esc(t('onFile', { o: l.oib_last4, i: l.iban_last4 }))}</p>` : ''}<form data-f="legal" class="stack" autocomplete="off">${field('legal_name', t('legalName'), { max: 200 })}${field('oib', t('oib'), { max: 20 })}${field('iban', 'IBAN', { max: 42 })}${field('address', t('address'), { max: 300 })}<button class="btn">${t('save')}</button></form>`;
  },
  async docs(uid) {
    const l = await api.get(`supplier_documents?supplier_id=eq.${uid}&order=created_at.desc`);
    return `<form data-f="doc" class="stack">${field('kind', t('docKind'), { options: ['registration', 'licence', 'insurance', 'other'].map((k) => [k, t(k)]) })}${field('file', t('file'), { type: 'file', attr: 'accept=".pdf,.jpg,.jpeg,.png"' })}<button class="btn">${t('uploadB')}</button></form>
      ${l.length ? `<div class="list">${l.map((d) => `<article><div><h3>${t(d.kind)}</h3><p>${esc(d.name)}, ${when(d.created_at)}</p></div><div class="act">${btn('openDoc', 'openF', { path: d.path })}${btn('delDoc', 'del', { path: d.path, id: d.id }, 'sm ghost')}</div></article>`).join('')}</div>` : blank('noDocs')}`;
  },
};
const bookingRow = (b, adm) => `<article><div><h3>${esc(b.tour)}</h3><p>${esc(b.ref)}, ${when(b.day)}, ${t('guests', { a: b.adults, c: b.children })}</p><p>${esc(b.guest_name)}${b.guest_phone ? `, <a href="tel:${esc(b.guest_phone)}">${esc(b.guest_phone)}</a>, <a href="mailto:${esc(b.guest_email)}">${esc(b.guest_email)}</a>` : `. ${t('hidden')}`}</p>${b.note ? `<p class="note">${esc(b.note)}</p>` : ''}
  <p>${b.total_eur ? `${eur(+b.total_eur)}. ${adm ? `${t('commission')}: ${eur(+b.commission_eur)}` : t('earn', { n: eur(+b.supplier_eur) })}` : t('onRequest')}</p></div>
  <div class="act">${chip(b.status)}${b.status === 'requested' ? btn('book', 'confirm', { id: b.id, v: 'confirmed' }) + btn('book', 'decline', { id: b.id, v: 'declined' }, 'sm ghost') : b.status === 'confirmed' ? btn('book', 'done', { id: b.id, v: 'completed' }) + btn('book', 'cancel', { id: b.id, v: 'cancelled' }, 'sm ghost') : ''}</div></article>`;

function tourForm(x) {
  P.images = [...(x.images || [])];
  const n = (k, l, o) => field(k, t(l), { type: 'number', v: x[k], ...o });
  return `<h2>${t(x.id ? 'editTour' : 'addTour')}</h2><p>${t('reviewNote')}</p><form data-f="tour" data-id="${x.id || ''}" class="stack wide">
    ${field('title', t('fTitle'), { v: x.title, max: 120, attr: 'minlength="5"' })}${field('city', t('city'), { v: x.city || P.me.city, options: cityOptions() })}${field('category', t('fCat'), { v: x.category, options: CATS.map((c) => [c, t(c)]) })}
    ${field('description', t('fDesc'), { v: x.description, area: 7, max: 4000, attr: 'minlength="20"', cls: 'full' })}
    ${n('hours', 'fHours', { attr: 'min="0.25" max="240" step="0.25"' })}${n('max_guests', 'fMax', { v: x.max_guests || 10, attr: 'min="1" max="500"' })}
    ${n('price_eur', 'fPrice', { attr: 'min="1" max="100000" step="0.01"' })}${n('price_high_eur', 'fHigh', { opt: 1, attr: 'min="1" max="100000" step="0.01"' })}
    ${field('price_unit', t('fUnit'), { v: x.price_unit, options: [['person', t('per_person')], ['group', t('per_group')]] })}${n('child_discount', 'fChild', { v: x.child_discount || 0, attr: 'min="0" max="100"' })}
    ${field('meeting_point', t('meet'), { v: x.meeting_point, max: 300 })}${field('schedule', t('fSched'), { v: x.schedule, max: 300 })}
    ${field('includes', t('fIncl'), { v: (x.includes || []).join('\n'), area: 4, opt: 1 })}${field('route', t('fRoute'), { v: (x.route || []).join('\n'), area: 4, opt: 1 })}
    ${field('languages', t('fLang'), { v: (x.languages || ['en', 'hr']).join(', '), attr: 'pattern="[a-z]{2}(\\s*,\\s*[a-z]{2})*"' })}${field('photos', t('fPhotos'), { type: 'file', opt: 1, attr: 'accept="image/jpeg,image/png,image/webp" multiple' })}
    <div class="thumbs full" id="thumbs">${thumbs()}</div>
    <p class="full"><button class="btn" value="pending">${t('submit')}</button> <button class="btn ghost" value="draft">${t('saveDraft')}</button> <a href="?p=portal&tab=tours">${t('back')}</a></p></form>`;
}
const thumbs = () => P.images.map((p, i) => `<div>${img(p, '')}<button type="button" class="link" data-c="dropImg" data-i="${i}">${t('del')}</button></div>`).join('');
clicks.dropImg = (b) => { P.images.splice(+b.dataset.i, 1); $('#thumbs').innerHTML = thumbs(); };
const okFile = (f, types, mb) => { if (!types.includes(f.type) || f.size > mb * 1048576 || !f.size) { const e = new Error('file'); throw e; } };
const ext = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'application/pdf': 'pdf' };

forms.tour = async (f, b) => {
  const uid = api.user().id, files = [...f.photos.files];
  files.forEach((x) => okFile(x, ['image/jpeg', 'image/png', 'image/webp'], 5));
  for (const x of files.slice(0, 12 - P.images.length)) { const path = `${uid}/${crypto.randomUUID()}.${ext[x.type]}`; await api.upload('tour-photos', path, x); P.images.push('up:' + path); }
  f.photos.value = '';
  const v = Object.fromEntries(new FormData(f)); delete v.photos;
  const body = { ...v, hours: +v.hours, max_guests: +v.max_guests, price_eur: +v.price_eur, price_high_eur: +v.price_high_eur || null, child_discount: +v.child_discount, includes: lines(v.includes), route: lines(v.route), languages: v.languages.split(',').map((x) => x.trim()), images: P.images, status: b ? b.value : 'draft' };
  if (f.dataset.id) await api.edit('tours?id=eq.' + f.dataset.id, body); else await api.add('tours', { ...body, supplier_id: uid, slug: 'new-' + crypto.randomUUID() });
  toast(t('saved')); go('?p=portal&tab=tours');
};
forms.company = async (f) => { await api.edit('suppliers?id=eq.' + P.me.id, { company: f.company.value, contact_name: f.contact.value, phone: f.phone.value, city: f.city.value, website: f.website.value || null, about: f.about.value }); toast(t('saved')); render(false); };
forms.legal = async (f) => { await api.fn('save_legal_details', { p_legal_name: f.legal_name.value, p_oib: f.oib.value, p_iban: f.iban.value, p_address: f.address.value }); toast(t('saved')); render(false); };
forms.doc = async (f) => {
  const x = f.file.files[0], uid = api.user().id; okFile(x, ['application/pdf', 'image/jpeg', 'image/png'], 10);
  const path = `${uid}/${crypto.randomUUID()}.${ext[x.type]}`;
  await api.upload('supplier-docs', path, x); await api.add('supplier_documents', { supplier_id: uid, kind: f.kind.value, path, name: x.name.slice(-200) });
  toast(t('saved')); render(false);
};
clicks.openDoc = async (b) => { const u = await api.fileLink('supplier-docs', b.dataset.path); if (!window.open(u, '_blank', 'noopener')) location.href = u; };
clicks.delDoc = async (b) => { await api.removeFile('supplier-docs', b.dataset.path); await api.remove('supplier_documents?id=eq.' + b.dataset.id); render(false); };
clicks.tourState = async (b) => { await api.edit('tours?id=eq.' + b.dataset.id, { status: b.dataset.v }); render(false); };
clicks.book = async (b) => { await api.fn('set_booking_status', { p_id: b.dataset.id, p_status: b.dataset.v }); render(false); };

// ---- Admin ----
const AT = [['bookings', 'tabBook'], ['apps', 'tabApps'], ['suppliers', 'tabSup'], ['tours', 'tabTours'], ['interest', 'tabInt'], ['log', 'tabLog']];
pages.admin = async (q) => {
  if (!D.admin) return pages.login();
  const tab = AT.some((x) => x[0] === q.get('tab')) ? q.get('tab') : 'bookings', l = await admin[tab]();
  return `<div class="wrap portal"><div class="row"><h1>${t('admin')}</h1>${btn('signout', 'signOut', {}, 'link')}</div>${tabs('admin', AT, tab)}${l.length ? `<div class="list">${l.join('')}</div>` : blank()}</div>`;
};
const item = (h, ps, act = '') => `<article><div><h3>${esc(h)}</h3>${ps.filter(Boolean).map((p) => `<p>${esc(p)}</p>`).join('')}</div><div class="act">${act}</div></article>`;
const admin = {
  bookings: async () => (await api.get('bookings?select=*,tours(title)&order=created_at.desc&limit=300')).map((b) => bookingRow({ ...b, tour: b.tours.title }, true)),
  apps: async () => (await api.get('supplier_applications?order=created_at.desc&limit=300')).map((a) => item(a.company, [`${a.contact_name}, ${a.phone}, ${a.email}`, `${cityOf(a.city).name}${a.website ? ', ' + a.website : ''}, ${when(a.created_at)}`, a.offer],
    chip(a.status) + (a.status === 'new' ? btn('app', 'markC', { id: a.id, v: 'contacted' }) : '') + (a.status !== 'closed' ? btn('app', 'close', { id: a.id, v: 'closed' }, 'sm ghost') : ''))),
  suppliers: async () => {
    const [s, d] = await Promise.all([api.get('suppliers?order=created_at.desc&limit=300'), api.get('supplier_documents?limit=1000')]);
    return s.map((x) => item(x.company, [`${x.contact_name}, ${x.phone}, ${x.email}`, `${cityOf(x.city).name}${x.website ? ', ' + x.website : ''}`, x.about], chip(x.status) + (x.status !== 'approved' ? btn('sup', 'approve', { id: x.id, v: 'approved' }) : btn('sup', 'suspend', { id: x.id, v: 'suspended' }, 'sm ghost')) + (x.status === 'pending' ? btn('sup', 'reject', { id: x.id, v: 'rejected' }, 'sm ghost') : '')
      + btn('reveal', 'reveal', { id: x.id }, 'sm ghost') + d.filter((i) => i.supplier_id === x.id).map((i) => `<button class="link" data-c="openDoc" data-path="${esc(i.path)}">${t(i.kind)}</button>`).join('')));
  },
  tours: async () => (await api.get('tours?supplier_id=not.is.null&order=updated_at.desc&limit=300')).sort((a, b) => (b.status === 'pending') - (a.status === 'pending')).map((x) => `<article><div>${x.images.length ? `<div class="thumbs">${x.images.map((p) => img(p, '')).join('')}</div>` : ''}<h3>${esc(x.title)}</h3><p>${esc(x.supplier_name)}, ${esc(cityOf(x.city).name)}, ${price(x)}</p><p>${esc(x.description)}</p></div>
    <div class="act">${chip(x.status)}${x.status !== 'live' ? btn('tour', 'approve', { id: x.id, v: 'live' }) : ''}${['pending', 'live'].includes(x.status) ? `<label>${t('whyRej')}<input class="why"></label>${btn('tour', 'reject', { id: x.id, v: 'rejected' }, 'sm ghost')}` : ''}</div></article>`),
  interest: async () => {
    const m = {}; (await api.get('interest?select=email,city,tours(title)&order=created_at.desc&limit=1000')).forEach((i) => (m[i.city] = m[i.city] || []).push(`${i.email}: ${i.tours ? i.tours.title : ''}`));
    return Object.entries(m).sort((a, b) => b[1].length - a[1].length).map(([c, l]) => item(`${cityOf(c).name}: ${l.length}`, l));
  },
  log: async () => (await api.fn('admin_audit')).map((l) => item(l.action, [`${new Date(l.at).toLocaleString('hr-HR')}, ${l.actor || ''}`, l.target])),
};
clicks.app = async (b) => { await api.edit('supplier_applications?id=eq.' + b.dataset.id, { status: b.dataset.v }); render(false); };
clicks.sup = async (b) => { await api.fn('admin_set_supplier', { p_id: b.dataset.id, p_status: b.dataset.v }); render(false); };
clicks.tour = async (b) => { const w = $('.why', b.closest('article')); await api.fn('admin_set_tour', { p_id: b.dataset.id, p_status: b.dataset.v, p_note: b.dataset.v === 'rejected' && w ? w.value : null }); render(false); };
clicks.reveal = async (b) => { const d = await api.fn('admin_reveal_legal', { p_supplier: b.dataset.id }); const p = document.createElement('p'); p.className = 'note'; p.textContent = d ? `${d.legal_name}, OIB ${d.oib}, IBAN ${d.iban}, ${d.address}` : t('empty'); b.replaceWith(p); };
