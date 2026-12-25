// Later additions: texts and styles for the local premise, commission 10 to 20 %, ratings by QR code, footer and map panel.
Object.assign(TEXT, {
  kick: ['Croatian company · local tours only · direct with local suppliers', 'Hrvatska firma · samo lokalne ture · direktno s lokalnim supplierima'],
  locT: ['Local tours, sold by a local company', 'Lokalne ture koje prodaje lokalna firma'],
  locL: ['Croatia Experiences is a Croatian company. Every tour you book here is run by a supplier from Croatia, and you book it directly with us.', 'Croatia Experiences je hrvatska firma. Svaku turu koju ovdje rezervirate vodi supplier iz Hrvatske, a rezervirate je direktno kod nas.'],
  l1: ['Everything comes from Croatia', 'Sve dolazi iz Hrvatske'], l1t: ['We list only tours run by local people and local companies. No resellers from abroad.', 'Objavljujemo samo ture koje vode lokalni ljudi i lokalne firme. Bez preprodavača izvana.'],
  l2: ['The money stays here', 'Novac ostaje ovdje'], l2t: ['Suppliers keep 80 to 90% of the price. What we earn we invest back in Croatia and in the local community.', 'Supplierima ostaje 80 do 90% cijene. Ono što zaradimo ulažemo natrag u Hrvatsku i u lokalnu zajednicu.'],
  l3: ['Direct with the supplier', 'Direktno sa supplierom'], l3t: ['We know every supplier and work with them directly, so you always know who is taking you out.', 'Svakog suppliera poznajemo i s njim radimo direktno, pa uvijek znate tko vas vodi.'],
  bookedHere: ['Run by {s}. You book here, with Croatia Experiences', 'Vodi {s}. Rezervirate ovdje, kod Croatia Experiences'],
  promoted: ['Promoted', 'Promovirano'], promotedT: ['This supplier pays us a higher commission, which places the tour higher in our lists.', 'Ovaj supplier nam plaća višu proviziju, zbog čega je tura više na našim popisima.'],
  rankNote: ['How we order tours: bookable tours come first, then tours whose supplier pays us a higher commission (marked Promoted), then bestsellers and guest ratings. You can also sort by rating, price or length.', 'Kako redamo ture: prvo ture koje se mogu rezervirati, zatim ture čiji supplier plaća višu proviziju (oznaka Promovirano), pa bestselleri i ocjene gostiju. Možete poredati i po ocjeni, cijeni ili trajanju.'],
  best: ['Bestseller', 'Bestseller'], sBest: ['Best rated', 'Najbolje ocijenjene'], sRec: ['Recommended', 'Preporučeno'],
  revs: ['Guest ratings', 'Ocjene gostiju'], extRev: ['{r} out of 5 from {n} reviews published by {s}', '{r} od 5 iz {n} recenzija koje je objavio {s}'],
  noRev: ['No ratings yet from guests who booked here.', 'Još nema ocjena gostiju koji su rezervirali ovdje.'],
  verified: ['Only guests with a confirmed booking can rate, once per booking.', 'Ocijeniti mogu samo gosti s potvrđenom rezervacijom, jednom po rezervaciji.'],
  rateT: ['Rate your tour', 'Ocijenite turu'], rateL: ['How was "{t}"?', 'Kako je bilo: "{t}"?'], rateTap: ['Tap the stars', 'Dodirnite zvjezdice'], rateC: ['Anything to add? Optional', 'Želite nešto dodati? Neobavezno'], rateB: ['Send rating', 'Pošalji ocjenu'],
  rateOk: ['Thank you! Your rating is saved.', 'Hvala! Vaša ocjena je spremljena.'], rateDone: ['This booking has already been rated. Thank you.', 'Ova rezervacija je već ocijenjena. Hvala.'],
  rateSoon: ['You can rate this tour from the day it takes place.', 'Turu možete ocijeniti od dana kad se održi.'], rateBad: ['This rating link is not valid.', 'Ova poveznica za ocjenu nije ispravna.'],
  e_already_rated: ['This booking has already been rated.', 'Ova rezervacija je već ocijenjena.'], e_not_allowed: ['This is not possible right now.', 'Ovo trenutno nije moguće.'],
  footLocal: ['A Croatian company. Local tours only.', 'Hrvatska firma. Samo lokalne ture.'], fAll: ['All tours', 'Sve ture'], fCompany: ['Company', 'Tvrtka'], fWhere: ['Dubrovnik, Croatia', 'Dubrovnik, Hrvatska'],
  mapPick: ['Move over a town, or tap it, to see what is there.', 'Prijeđite mišem preko mjesta, ili ga dodirnite, da vidite što nudi.'], mapGo: ['See tours in {c}', 'Pogledaj ture: {c}'], mapN: ['{n} tours', 'Tura: {n}'],
  supT: ['You run the tour. You keep up to 90%.', 'Vi vodite turu. Vama ostaje do 90%.'],
  supL: ['List your boat, walk, tasting or adventure with a Croatian company. No joining fee, no monthly fee, and a commission from 10% only when a booking happens.', 'Objavite svoj brod, turu, degustaciju ili avanturu kod hrvatske firme. Bez upisnine i bez mjesečne naknade, a provizija od 10% samo kad stigne rezervacija.'],
  comST: ['You choose the commission: 10 to 20%', 'Proviziju birate sami: 10 do 20%'],
  comSL: ['The lowest commission is 10% and it never goes above 20%. If you offer more than 10%, your tours are placed higher in our lists and guests see them marked as Promoted. You can change it at any time in your portal. Tours stay in local hands: a local company sells them, the money stays in Croatia and we invest what we earn back into the community.', 'Najniža provizija je 10% i nikad ne prelazi 20%. Ako ponudite više od 10%, vaše ture su više na našim popisima, a gosti ih vide s oznakom Promovirano. Možete je promijeniti bilo kad u portalu. Ture ostaju u lokalnim rukama: prodaje ih lokalna firma, novac ostaje u Hrvatskoj, a ono što zaradimo ulažemo natrag u zajednicu.'],
  comT: ['Commission', 'Provizija'], comL: ['Choose 10 to 20%. Above 10% your tours are placed higher and marked Promoted. It applies to new booking requests.', 'Odaberite 10 do 20%. Iznad 10% vaše ture su više na popisima i imaju oznaku Promovirano. Vrijedi za nove upite.'], comOk: ['Commission saved', 'Provizija je spremljena'],
  discT: ['Discount', 'Popust'], discOk: ['Discount saved', 'Popust je spremljen'], discL: ['A discount shows your regular price crossed out and applies to new booking requests. The regular price must be one you really charged.', 'Popust prikazuje vašu redovnu cijenu precrtanu i vrijedi za nove upite. Redovna cijena mora biti ona koju ste stvarno naplaćivali.'],
  qrB: ['QR for rating', 'QR za ocjenu'], qrL: ['Show this code to the guest after the tour. They scan it, tap the stars and that is it. No sign-up.', 'Pokažite ovaj kod gostu nakon ture. Skenira ga, dodirne zvjezdice i gotovo. Bez registracije.'], ratedB: ['Rated', 'Ocijenjeno'],
});

// QR code (byte mode, error level L, versions 1 to 9, mask 0). Returns rows of 0/1.
function qrMatrix(text) {
  const data = [...new TextEncoder().encode(text)], V = [0, [26, 7, 1], [44, 10, 1], [70, 15, 1], [100, 20, 1], [134, 26, 1], [172, 18, 2], [196, 20, 2], [242, 24, 2], [292, 30, 2]];
  let v = 1; while (v < 10 && V[v][0] - V[v][1] * V[v][2] < data.length + 2) v++;
  if (v > 9) throw new Error('too_long');
  const [tot, ecn, nb] = V[v], dn = tot - ecn * nb, bits = [], put = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push(val >>> i & 1); };
  put(4, 4); put(data.length, 8); data.forEach((b) => put(b, 8)); put(0, Math.min(4, dn * 8 - bits.length)); while (bits.length % 8) bits.push(0);
  const cw = []; for (let i = 0; i < bits.length; i += 8) cw.push(parseInt(bits.slice(i, i + 8).join(''), 2));
  for (let p = 0xEC; cw.length < dn; p ^= 0xFD) cw.push(p);
  const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = z << 1 ^ (z >>> 7) * 0x11D; z ^= (y >>> i & 1) * x; } return z; };
  const gen = Array(ecn).fill(0); gen[ecn - 1] = 1;
  for (let i = 0, root = 1; i < ecn; i++, root = mul(root, 2)) for (let j = 0; j < ecn; j++) { gen[j] = mul(gen[j], root); if (j + 1 < ecn) gen[j] ^= gen[j + 1]; }
  const rs = (d) => { const r = Array(ecn).fill(0); for (const b of d) { const f = b ^ r.shift(); r.push(0); gen.forEach((g, i) => { r[i] ^= mul(g, f); }); } return r; };
  const bl = dn / nb, blocks = [...Array(nb)].map((_, i) => cw.slice(i * bl, (i + 1) * bl)), ecs = blocks.map(rs), all = [];
  for (let i = 0; i < bl; i++) blocks.forEach((b) => all.push(b[i]));
  for (let i = 0; i < ecn; i++) ecs.forEach((b) => all.push(b[i]));
  const n = 17 + 4 * v, m = [...Array(n)].map(() => Array(n).fill(0)), fn = [...Array(n)].map(() => Array(n).fill(0));
  const set = (x, y, d) => { m[y][x] = d ? 1 : 0; fn[y][x] = 1; };
  for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]]) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
    const d = Math.max(Math.abs(dx), Math.abs(dy)), x = cx + dx, y = cy + dy; if (x >= 0 && x < n && y >= 0 && y < n) set(x, y, d !== 2 && d !== 4);
  }
  const ap = v === 1 ? [] : v < 7 ? [6, n - 7] : [6, (n - 1) / 2, n - 7], e = ap.length - 1;
  ap.forEach((y, i) => ap.forEach((x, j) => { if ((i === 0 && j === 0) || (i === 0 && j === e) || (i === e && j === 0)) return;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }));
  let rem = 8; for (let i = 0; i < 10; i++) rem = rem << 1 ^ (rem >>> 9) * 0x537;
  const fb = (8 << 10 | rem) ^ 0x5412, bit = (i) => fb >>> i & 1;
  for (let i = 0; i <= 5; i++) set(8, i, bit(i)); set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8)); for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
  for (let i = 0; i < 8; i++) set(n - 1 - i, 8, bit(i)); for (let i = 8; i < 15; i++) set(8, n - 15 + i, bit(i)); set(8, n - 8, 1);
  if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = r << 1 ^ (r >>> 11) * 0x1F25; const vb = v << 12 | r;
    for (let i = 0; i < 18; i++) { const a = n - 11 + i % 3, b = Math.floor(i / 3), d = vb >>> i & 1; set(a, b, d); set(b, a, d); } }
  let k = 0;
  for (let right = n - 1; right >= 1; right -= 2) { if (right === 6) right = 5;
    for (let vert = 0; vert < n; vert++) for (let j = 0; j < 2; j++) { const x = right - j, y = (right + 1 & 2) === 0 ? n - 1 - vert : vert;
      if (!fn[y][x] && k < all.length * 8) { m[y][x] = all[k >>> 3] >>> 7 - (k & 7) & 1; k++; } } }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fn[y][x] && (x + y) % 2 === 0) m[y][x] ^= 1;
  return m;
}
const qrSvg = (text) => { const m = qrMatrix(text), n = m.length + 8; let d = ''; m.forEach((r, y) => r.forEach((c, x) => { if (c) d += `M${x + 4} ${y + 4}h1v1h-1z`; }));
  return `<svg class="qr" viewBox="0 0 ${n} ${n}" role="img" aria-label="QR"><rect width="${n}" height="${n}" fill="#fff"/><path d="${d}"/></svg>`; };

// Portal: commission setting on the company tab, QR button on bookings that can be rated
const company0 = portal.company;
portal.company = () => `${company0()}<form data-f="commission" class="stack com"><h2>${t('comT')}</h2><p>${t('comL')}</p>
  ${field('pct', t('comT') + ' (%)', { options: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map((n) => [n, n + '%']), v: P.me.commission_pct || 10 })}<button class="btn">${t('save')}</button></form>`;
forms.commission = async (f) => { await api.fn('set_my_commission', { p_pct: +f.pct.value }); P.me.commission_pct = +f.pct.value; toast(t('comOk')); };
const withQr = (b, h) => !b.review_token || !['confirmed', 'completed'].includes(b.status) ? h : h.replace(/<\/div><\/article>$/, (b.reviewed ? `<span class="chip live">${t('ratedB')}</span>` : btn('qr', 'qrB', { k: b.review_token }, 'sm ghost')) + '</div></article>');
portal.bookings = async () => { const l = await api.fn('my_bookings_v2'); return l.length ? `<div class="list">${l.map((b) => withQr(b, bookingRow(b))).join('')}</div>` : blank('noBook'); };
admin.bookings = async () => (await api.get('bookings?select=*,tours(title),reviews(id)&order=created_at.desc&limit=300')).map((b) => withQr({ ...b, reviewed: !!(b.reviews && (!Array.isArray(b.reviews) || b.reviews.length)) }, bookingRow({ ...b, tour: b.tours.title }, true)));
clicks.qr = (b) => { const u = `${location.origin}${ROOT}?r=${b.dataset.k}`, d = document.createElement('div'); d.className = 'qrbox';
  d.innerHTML = `${qrSvg(u)}<p>${t('qrL')}</p><p><a href="${esc(u)}">${esc(u)}</a></p>`; b.closest('article').after(d); b.remove(); };

// Portal: a discount per tour, saved without sending the tour back to review
const tours0 = portal.tours;
portal.tours = async (uid, q) => {
  const h = await tours0(uid, q); if (q.get('id')) return h;
  const d = Object.fromEntries((await api.get(`tours?select=id,discount_pct&supplier_id=eq.${uid}`)).map((x) => [x.id, x.discount_pct]));
  return h.replace(/<a class="btn sm" href="\?p=portal&tab=tours&id=([0-9a-f-]{36})">/g, (m, id) => `<form data-f="discount" data-id="${id}" class="disc"><label>${t('discT')} <select name="pct">${[0, 5, 10, 15, 20, 25, 30, 40, 50].map((n) => `<option value="${n}"${n === (d[id] || 0) ? ' selected' : ''}>${n}%</option>`).join('')}</select></label><button class="btn sm ghost">${t('save')}</button></form>${m}`)
    .replace('<div class="list">', `<p class="muted">${t('discL')}</p><div class="list">`);
};
forms.discount = async (f) => { await api.fn('set_tour_discount', { p_tour: f.dataset.id, p_pct: +f.pct.value }); const x = D.tours.find((y) => y.id === f.dataset.id); if (x) x.discount_pct = +f.pct.value; toast(t('discOk')); };

// Map on the home page: hover or keyboard focus shows the town, on touch the first tap shows it and the button opens it
const mapShow = (a) => {
  const box = document.getElementById('mapinfo'), c = a && D.cities.find((x) => x.slug === new URLSearchParams(a.getAttribute('href')).get('city')); if (!box || !c) return;
  document.querySelectorAll('.dot.sel').forEach((x) => x.classList.remove('sel')); a.classList.add('sel');
  const n = D.tours.filter((x) => x.city === c.slug).length;
  box.innerHTML = `<h3>${esc(c.name)}</h3><p>${esc(c.blurb)}</p><p><b>${t('mapN', { n })}</b></p><a class="btn sm" href="?city=${c.slug}">${esc(t('mapGo', { c: c.name }))}</a>`;
};
document.addEventListener('mouseover', (e) => { const a = e.target.closest && e.target.closest('.dot'); if (a) mapShow(a); });
document.addEventListener('focusin', (e) => { const a = e.target.closest && e.target.closest('.dot'); if (a) mapShow(a); });
let byTouch = false, wasSel = false; document.addEventListener('pointerdown', (e) => { byTouch = e.pointerType !== 'mouse'; const a = e.target.closest && e.target.closest('.dot'); wasSel = !!a && a.classList.contains('sel'); }, true);
document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('.dot');
  if (a && !wasSel && byTouch) { e.preventDefault(); e.stopPropagation(); mapShow(a); } }, true);

document.head.insertAdjacentHTML('beforeend', `<style>
.logo svg.pin{width:26px;height:33px;flex:none}
.collage{position:absolute;inset:0;display:grid;grid-template-columns:repeat(10,1fr);grid-auto-rows:1fr;gap:3px}.collage img{width:100%;height:100%;min-height:0;object-fit:cover;display:block}
.hero:after{background:linear-gradient(180deg,rgba(4,30,43,.78),rgba(4,30,43,.6) 40%,rgba(4,30,43,.9))}
.kick{display:inline-block;margin:0 auto 14px;padding:6px 14px;border:1px solid rgba(255,255,255,.55);border-radius:99px;font-weight:600;font-size:.92rem;background:rgba(4,30,43,.45)}
.intro{font-size:1.1rem;color:var(--soft);max-width:62ch}.rate .intro{margin-inline:auto}
.stars{display:inline-block;letter-spacing:1px;line-height:1;background:linear-gradient(90deg,#e09b00 calc(var(--r)/5*100%),#cfd6da 0);-webkit-background-clip:text;background-clip:text;color:transparent}
.rt{margin:4px 0 0;font-size:.95rem}.rt span:last-child{color:var(--soft)}
.tag.best{background:#ffd34d}.tag.ad{left:auto;right:10px;background:rgba(20,32,43,.82);color:#fff;font-weight:500}
.marks{display:flex;gap:8px;margin:8px 0 0}.marks .tag{position:static}
.ranknote{color:var(--soft);font-size:.9rem;max-width:80ch;margin-top:22px}
.revs .rl{display:grid;gap:14px;margin:14px 0}.revs article{border-top:1px solid var(--line);padding-top:12px}.revs small,.muted{color:var(--soft)}.revs .stars{font-size:1.15rem}
.rate{text-align:center}.rate form{text-align:left;display:grid;gap:16px;max-width:460px;margin:0 auto}
.pick{border:0;padding:0;margin:0;text-align:center}.pick legend{margin:0 auto 4px;color:var(--soft)}.pick div{display:flex;flex-direction:row-reverse;justify-content:center}
.pick input{position:absolute;opacity:0;width:1px;height:1px}.pick label{-webkit-tap-highlight-color:transparent;font-size:3.4rem;line-height:1;color:#cfd6da;cursor:pointer;padding:0 3px}
.pick input:checked~label,.pick label:hover,.pick label:hover~label{color:#e09b00}.pick input:focus-visible+label{outline:2px solid var(--sea);border-radius:6px}
.qrbox{background:var(--mist);border-radius:10px;padding:18px;text-align:center;overflow-wrap:anywhere}.qr{width:min(260px,70vw);height:auto;border-radius:6px}
.price s{color:var(--soft);font-weight:400}.off{font-style:normal;font-weight:700;color:#fff;background:var(--red);border-radius:5px;padding:1px 6px;font-size:.85em}.disc{display:flex;gap:6px;align-items:center}.disc select{padding:4px 6px}
.com{margin-top:34px;border-top:1px solid var(--line);padding-top:22px}
.mapcard{position:relative}.mapinfo{background:#fff;border:1px solid var(--line);border-radius:10px;padding:14px 16px;margin-top:10px;min-height:92px}.mapinfo h3{margin:0 0 4px}.mapinfo p{margin:0 0 8px}
.dot.sel circle:not(.hit){fill:var(--red);stroke:#fff;stroke-width:2}
#foot{padding-block:44px 22px}#foot .f4{display:grid;grid-template-columns:1.5fr 1fr 1fr 1.2fr;gap:32px}#foot h4{margin:0 0 10px;color:#fff;font-size:1rem}#foot ul{list-style:none;margin:0;padding:0;display:grid;gap:7px}
#foot .logo{color:#fff;margin-bottom:12px;text-decoration:none}#foot .fsm{margin:0 0 6px;max-width:34ch}#foot .legal nav{display:flex;flex-wrap:wrap;gap:6px 18px}#foot .legal{display:flex;flex-wrap:wrap;gap:8px 24px;justify-content:space-between;border-top:1px solid rgba(255,255,255,.18);margin-top:30px;padding-top:16px;font-size:.9rem}
@media (max-width:760px){.collage{grid-template-columns:repeat(5,1fr)}#foot .f4{grid-template-columns:1fr 1fr}#foot .f4>div:first-child{grid-column:1/-1}}
</style>`);

// Main towns on the home page: photos and a map that work together. Hover, focus or tap a photo or a pin to see the town.
// Photos are from Wikimedia Commons (credit links to the file page), Dubrovnik is our own.
Object.assign(TEXT, {
  m2T: ['Start with the big names', 'Krenite od najpoznatijih'], m2L: ['Twelve towns people come to Croatia for. Pick a photo or a pin on the map.', 'Dvanaest gradova zbog kojih se dolazi u Hrvatsku. Odaberite sliku ili točku na mapi.'],
  m2Top: ['Top 10 things to do', 'Top 10 stvari za vidjeti'], m2Photo: ['Photo', 'Fotografija'],
});
const TOWNS = [["dubrovnik", "", ""], ["split", "c/ce/Splitska_Riva.jpg/960px-Splitska_Riva.jpg", "Riva"], ["zagreb", "e/ef/Zagreb_Church_of_St._Mark_%2834411766366%29.jpg/960px-Zagreb_Church_of_St._Mark_%2834411766366%29.jpg", "St Mark's Church"], ["zadar", "c/c5/Church_of_St._Donatus_in_Zadar_%28by_Pudelek%29.JPG/960px-Church_of_St._Donatus_in_Zadar_%28by_Pudelek%29.JPG", "Church of St Donatus"], ["rovinj", "5/57/Rovinj1.JPG/960px-Rovinj1.JPG", "Church of St Euphemia"], ["pula", "6/61/Croatia_Pula_Temple_of_Roma_and_Augustus_2014-10-11_11-30-05.jpg/960px-Croatia_Pula_Temple_of_Roma_and_Augustus_2014-10-11_11-30-05.jpg", "Temple of Augustus"], ["hvar", "4/41/Spanish_Fortress%2C_Hvar_01.jpg/960px-Spanish_Fortress%2C_Hvar_01.jpg", "Fortica"], ["sibenik", "c/c7/View_of_%C5%A0ibenik.jpg/960px-View_of_%C5%A0ibenik.jpg", "Old town lanes"], ["trogir", "a/a8/Trogir_panorama_1b.jpg/960px-Trogir_panorama_1b.jpg", "Trogir Old Town"], ["korcula", "4/45/Korcula%2C_cathedral_St._Mark.JPG/960px-Korcula%2C_cathedral_St._Mark.JPG", "St Mark's Cathedral"], ["rijeka", "b/be/Trsat%2C_24.6.2006._%281%29.jpg/960px-Trsat%2C_24.6.2006._%281%29.jpg", "Trsat Castle"], ["osijek", "b/b8/Konkatedrala_sv._Petra_i_Pavla_Osijek.jpg/960px-Konkatedrala_sv._Petra_i_Pavla_Osijek.jpg", "Co-cathedral of St Peter and St Paul"]];
const m2 = { sel: 'dubrovnik' };
const m2List = () => TOWNS.map(([s, f, n]) => ({ c: D.cities.find((x) => x.slug === s), f, n })).filter((x) => x.c);
const m2Img = (x, w) => x.f ? `https://upload.wikimedia.org/wikipedia/commons/thumb/${x.f.replace('/960px-', `/${w}px-`)}` : pic('db:hero.jpg');
const m2Panel = () => { const x = m2List().find((y) => y.c.slug === m2.sel) || m2List()[0], c = x.c, n = D.tours.filter((y) => y.city === c.slug).length;
  return `<img src="${m2Img(x, 960)}" alt="${esc(x.n ? x.n + ', ' + c.name : c.name)}"><div class="m2txt"><h3>${esc(c.name)}</h3><p>${esc(c.blurb)}</p><p><b>${t('mapN', { n })}</b></p>
    <div class="m2btn"><a class="btn sm" href="?city=${c.slug}">${esc(t('mapGo', { c: c.name }))}</a>${pages.todo ? `<a class="btn sm ghost" href="?p=todo&city=${c.slug}">${t('m2Top')}</a>` : ''}</div>
    ${x.f ? `<small>${t('m2Photo')}: <a href="https://commons.wikimedia.org/wiki/File:${x.f.split('/')[2]}" target="_blank" rel="noopener">Wikimedia Commons</a></small>` : ''}</div>`; };
const m2Pick = (s) => { if (s === m2.sel) return; m2.sel = s; const p = document.getElementById('m2panel'); if (!p) return; p.innerHTML = m2Panel();
  document.querySelectorAll('[data-m2]').forEach((e) => { const on = e.dataset.m2 === s; e.classList.toggle('sel', on); if (e.tagName === 'BUTTON') e.setAttribute('aria-pressed', on); }); };
const home0 = pages.home;
pages.home = async (q) => { const l = m2List(), h = await home0(q); if (!l.length) return h; if (!l.some((x) => x.c.slug === m2.sel)) m2.sel = l[0].c.slug;
  return h.replace(`<section class="wrap"><h2>${t('timeT')}`, `<section class="wrap m2"><h2>${t('m2T')}</h2><p class="intro">${t('m2L')}</p>
    <div class="m2strip">${l.map((x) => `<button type="button" data-m2="${x.c.slug}" class="${x.c.slug === m2.sel ? 'sel' : ''}" aria-pressed="${x.c.slug === m2.sel}"><img src="${m2Img(x, 330)}" alt="" loading="lazy"><span>${esc(x.c.name)}</span></button>`).join('')}</div>
    <div class="m2grid"><div id="m2panel" class="m2panel" aria-live="polite">${m2Panel()}</div>
    <div class="mapcard"><figure class="map"><svg viewBox="0 0 600 590" role="group" aria-label="${t('m2T')}"><path class="land" d="${MAP}"/>
      ${l.map((x) => `<a href="?city=${x.c.slug}" data-m2="${x.c.slug}" class="d2${x.c.slug === m2.sel ? ' sel' : ''}" aria-label="${esc(x.c.name)}"><circle class="hit" cx="${mx(x.c)}" cy="${my(x.c)}" r="16"/><circle cx="${mx(x.c)}" cy="${my(x.c)}" r="8"/><text x="${mx(x.c)}" y="${my(x.c) - 15}" text-anchor="${x.c.lng > 18.4 ? 'end' : x.c.lng < 14 ? 'start' : 'middle'}">${esc(x.c.name)}</text></a>`).join('')}
    </svg></figure></div></div></section><section class="wrap"><h2>${t('timeT')}`); };
const m2At = (e) => e.target.closest && e.target.closest('[data-m2]');
document.addEventListener('mouseover', (e) => { const a = m2At(e); if (a) m2Pick(a.dataset.m2); });
document.addEventListener('focusin', (e) => { const a = m2At(e); if (a) m2Pick(a.dataset.m2); });
document.addEventListener('click', (e) => { const a = m2At(e); if (!a) return; if (a.tagName !== 'BUTTON') { e.preventDefault(); e.stopPropagation(); } m2Pick(a.dataset.m2); }, true);
document.head.insertAdjacentHTML('beforeend', `<style>
.m2strip{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;margin-top:20px}
.m2strip button{position:relative;padding:0;border:3px solid transparent;border-radius:12px;overflow:hidden;cursor:pointer;background:var(--deep);aspect-ratio:4/3;font:inherit;-webkit-tap-highlight-color:transparent}
.m2strip img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .25s}.m2strip button:hover img{transform:scale(1.06)}
.m2strip span{position:absolute;inset:auto 0 0 0;padding:18px 8px 6px;color:#fff;font-weight:700;font-size:.92rem;text-align:left;background:linear-gradient(transparent,rgba(0,0,0,.72))}
.m2strip button.sel{border-color:var(--red)}
.m2grid{display:grid;grid-template-columns:1.25fr 1fr;gap:28px;align-items:stretch;margin-top:18px}
.m2panel{background:#fff;border:1px solid var(--line);border-radius:18px;overflow:hidden;display:flex;flex-direction:column}.m2panel>img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block;background:var(--mist)}
.m2txt{padding:16px 20px 18px}.m2txt h3{margin:0 0 4px;font-size:1.5rem}.m2txt p{margin:0 0 8px}.m2btn{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 8px}.m2txt small{color:var(--soft)}
.d2 circle{fill:#fff;stroke:var(--deep);stroke-width:2}.d2 .hit{fill:transparent;stroke:none}.d2.sel circle:not(.hit){fill:var(--red);stroke:#fff;stroke-width:3;r:11px}
.d2 text{font:600 17px Figtree,sans-serif;fill:#fff;paint-order:stroke;stroke:var(--deep);stroke-width:5px;opacity:0;pointer-events:none}.d2.sel text{opacity:1}.d2:focus-visible{outline:0}.d2:focus-visible circle:not(.hit){stroke:#f2b705}
@media (max-width:760px){.m2strip{display:flex;overflow-x:auto;scroll-snap-type:x proximity;padding-bottom:6px}.m2strip button{flex:0 0 38%;scroll-snap-align:start}.m2grid{grid-template-columns:1fr;gap:14px}}
</style>`);

// Footer: links to official Croatian sources. Plain text links on purpose: we show no official logo or label, because none has been granted to us.
Object.assign(TEXT, { offT: ['Official information for visitors', 'Službene informacije za posjetitelje'], offN: ['Links to official sources. They are independent of us and do not endorse this site.', 'Poveznice na službene izvore. Neovisni su o nama i ne podupiru ovu stranicu.'],
  off1: ['Croatian National Tourist Board', 'Hrvatska turistička zajednica'], off2: ['Ministry of Tourism and Sport', 'Ministarstvo turizma i sporta'], off3: ['Road and ferry conditions (HAK)', 'Stanje na cestama i trajektima (HAK)'], off4: ['Weather and sea forecast (DHMZ)', 'Vremenska prognoza i more (DHMZ)'], off5: ['Emergency number 112', 'Hitni broj 112'] });
const shell1 = shell;
shell = (q) => { shell1(q); const l = document.querySelector('#foot .legal'); if (!l || document.querySelector('#foot .offi')) return;
  l.insertAdjacentHTML('beforebegin', `<div class="offi"><h4>${t('offT')}</h4><ul>${[['off1', 'https://croatia.hr'], ['off2', 'https://mint.gov.hr'], ['off3', 'https://www.hak.hr'], ['off4', 'https://meteo.hr']].map(([k, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t(k)}</a></li>`).join('')}<li><a href="tel:112">${t('off5')}</a></li></ul><p>${t('offN')}</p></div>`); };
document.head.insertAdjacentHTML('beforeend', `<style>#foot .offi{border-top:1px solid rgba(255,255,255,.16);margin-top:28px;padding-top:20px}#foot .offi ul{display:flex;flex-wrap:wrap;gap:8px 22px}#foot .offi p{margin:10px 0 0;font-size:.85rem;opacity:.7}</style>`);

// Supplier portal: itinerary helper. The supplier lists the stops with minutes, we work out the clock times, fill in "Stops" and the duration.
Object.assign(TEXT, {
  itT: ['Itinerary helper', 'Pomoćnik za plan ture'], itL: ['Add each stop in order with the minutes you spend there. We work out the times and fill in the stops and the duration for you. You can still edit the result.', 'Dodajte stanice redom i minute koje tamo provodite. Mi izračunamo vremena i upišemo stanice i trajanje. Rezultat i dalje možete urediti.'],
  itStart: ['Start time', 'Vrijeme polaska'], itPlace: ['Stop or place', 'Stanica ili mjesto'], itMin: ['Minutes', 'Minute'], itWhat: ['What happens there', 'Što se tamo radi'],
  itAdd: ['Add a stop', 'Dodaj stanicu'], itMake: ['Fill in the itinerary', 'Upiši plan ture'], itDone: ['Itinerary filled in: {n} stops, {h} h', 'Plan je upisan: {n} stanica, {h} h'], itNeed: ['Add at least two stops with minutes.', 'Dodajte barem dvije stanice s minutama.'],
});
const itRow = (p = '', m = '', w = '') => `<div class="itrow"><input class="itp" maxlength="60" placeholder="${t('itPlace')}" aria-label="${t('itPlace')}" value="${esc(p)}"><input class="itm" type="number" min="5" max="1440" step="5" placeholder="${t('itMin')}" aria-label="${t('itMin')}" value="${esc(m)}"><input class="itw" maxlength="110" placeholder="${t('itWhat')}" aria-label="${t('itWhat')}" value="${esc(w)}"></div>`;
const tourForm0 = tourForm;
tourForm = (x) => { const old = (x.route || []).map((l) => l.match(/^(\d\d:\d\d) ([^:]+?)(?:: (.*?))? \((\d+) min\)$/)), ok = old.length > 1 && old.every(Boolean);
  return tourForm0(x).replace('<div class="thumbs full"', `<div class="itin full"><h3>${t('itT')}</h3><p class="muted">${t('itL')}</p><label>${t('itStart')} <input type="time" class="its" value="${ok ? old[0][1] : '09:00'}"></label>
    <div class="itrows">${ok ? old.map((m) => itRow(m[2], m[4], m[3] || '')).join('') : itRow() + itRow() + itRow()}</div>
    <p><button type="button" class="btn sm ghost" data-c="itAdd">${t('itAdd')}</button> <button type="button" class="btn sm" data-c="itMake">${t('itMake')}</button></p></div><div class="thumbs full"`); };
clicks.itAdd = (b) => { const r = b.closest('.itin').querySelector('.itrows'); if (r.children.length < 20) { r.insertAdjacentHTML('beforeend', itRow()); r.lastElementChild.querySelector('input').focus(); } };
clicks.itMake = (b) => { const box = b.closest('.itin'), f = b.closest('form'), clean = (s) => s.replace(/[\n:()]/g, ' ').replace(/\s+/g, ' ').trim();
  const rows = [...box.querySelectorAll('.itrow')].map((r) => ({ p: clean(r.querySelector('.itp').value), m: Math.round(+r.querySelector('.itm').value), w: clean(r.querySelector('.itw').value) })).filter((r) => r.p && r.m >= 5 && r.m <= 1440);
  if (rows.length < 2) { toast(t('itNeed')); return; }
  const [h0, m0] = (box.querySelector('.its').value || '09:00').split(':').map(Number); let at = h0 * 60 + m0, sum = 0;
  f.route.value = rows.map((r) => { const s = `${String(Math.floor(at / 60) % 24).padStart(2, '0')}:${String(at % 60).padStart(2, '0')} ${r.p}${r.w ? ': ' + r.w : ''} (${r.m} min)`; at += r.m; sum += r.m; return s; }).join('\n');
  const h = Math.min(240, Math.max(0.25, Math.round(sum / 15) / 4)); f.hours.value = h; toast(t('itDone', { n: rows.length, h })); };
document.head.insertAdjacentHTML('beforeend', `<style>.itin{background:var(--mist);border-radius:12px;padding:16px 18px}.itin h3{margin:0 0 4px}.itin .muted{margin:0 0 10px}.itrows{display:grid;gap:8px;margin:12px 0}.itrow{display:grid;grid-template-columns:1.2fr 90px 2fr;gap:8px}.itrow input,.its{padding:9px 10px;border:1px solid var(--line);border-radius:8px;font:inherit;background:#fff;min-width:0}.itin p{margin:0}
@media (max-width:760px){.itrow{grid-template-columns:1fr 84px}.itrow .itw{grid-column:1/-1}.itrow{padding-bottom:8px;border-bottom:1px solid var(--line)}}</style>`);

// Itinerary helper, AI part: the supplier types rough notes, our server function asks Claude for a draft and the form is filled in.
Object.assign(TEXT, {
  aiT: ['Or let AI write a draft', 'Ili neka AI napiše nacrt'], aiL: ['Write a few rough notes: where you go, what guests do, what is included. AI writes the description and the stops. Check everything before you send it for review.', 'Napišite par natuknica: kamo idete, što gosti rade, što je uključeno. AI napiše opis i stanice. Sve provjerite prije slanja na pregled.'],
  aiN: ['Your notes', 'Vaše natuknice'], aiGo: ['Write a draft with AI', 'Napiši nacrt uz AI'], aiDone: ['Draft is in. Please read it and correct what is not right.', 'Nacrt je upisan. Pročitajte ga i ispravite što nije točno.'], aiKeep: ['Replace the description you already wrote?', 'Zamijeniti opis koji ste već napisali?'],
  e_ai_off: ['The AI helper is not switched on yet.', 'AI pomoćnik još nije uključen.'], e_ai_budget: ['The AI helper has reached its limit for today. Please try again tomorrow.', 'AI pomoćnik je dosegnuo današnji limit. Probajte ponovno sutra.'],
  e_ai_limit: ['You have reached your AI draft limit: 5 a day and 10 a month.', 'Dosegnuli ste limit AI nacrta: 5 dnevno i 10 mjesečno.'], e_ai_short: ['Add a title and at least a sentence of notes first.', 'Prvo upišite naziv i barem rečenicu natuknica.'], e_ai_failed: ['The AI helper could not write a draft. Please try again.', 'AI pomoćnik nije uspio napisati nacrt. Probajte ponovno.'],
});
const tourForm2 = tourForm;
tourForm = (x) => tourForm2(x).replace('</div><div class="thumbs full"', `<div class="itai"><h4>${t('aiT')}</h4><p class="muted">${t('aiL')}</p><textarea class="itn" rows="4" maxlength="1500" aria-label="${t('aiN')}" placeholder="${t('aiN')}"></textarea><p><button type="button" class="btn sm" data-c="itAi">${t('aiGo')}</button></p></div></div><div class="thumbs full"`);
clicks.itAi = async (b) => { const box = b.closest('.itin'), f = b.closest('form');
  const d = await api.ai({ title: f.title.value, city: f.city.selectedOptions[0] ? f.city.selectedOptions[0].textContent : '', category: f.category.value, hours: f.hours.value, notes: box.querySelector('.itn').value, lang: LANG });
  box.querySelector('.itrows').innerHTML = d.stops.map((s) => itRow(s.place, s.minutes, s.what)).join('');
  if (f.description.value.trim().length < 20 || confirm(t('aiKeep'))) f.description.value = d.description;
  if (d.includes.length && !f.includes.value.trim()) f.includes.value = d.includes.join('\n');
  const h = f.hours.value; clicks.itMake(box.querySelector('[data-c=itMake]')); if (h) f.hours.value = h; toast(t('aiDone')); };
document.head.insertAdjacentHTML('beforeend', `<style>.itai{border-top:1px solid var(--line);margin-top:14px;padding-top:12px}.itai h4{margin:0 0 4px}.itn{width:100%;padding:9px 10px;border:1px solid var(--line);border-radius:8px;font:inherit;background:#fff;box-sizing:border-box;margin-bottom:8px}</style>`);

// Payment (Ale, 2026-12-25): the guest pays our commission online as a deposit when booking and the rest to the supplier on the spot.
// The online deposit is not built yet, so the texts say it is being set up and guests are not told to pay anything online.
Object.assign(TEXT, {
  payT: ['The guest pays you. We keep only a small deposit.', 'Gost plaća vama. Mi zadržavamo samo malu kaparu.'],
  payL: ['When booking, the guest pays a deposit online that equals our commission, from 10%. Everything else the guest pays directly to you on the day, in cash or by card, however you already work. No money of yours waits with us, there are no payouts to chase and no invoices from us to pay.', 'Pri rezervaciji gost online plaća kaparu koja je jednaka našoj proviziji, od 10%. Sve ostalo gost plaća izravno vama na dan ture, gotovinom ili karticom, kako već radite. Vaš novac ne stoji kod nas, ne čekate isplate i ne plaćate nam fakture.'],
  pay1: ['Cash is fine', 'Gotovina je u redu'], pay1t: ['Take the rest of the price on the day, the way your guests are used to.', 'Ostatak cijene naplatite na dan ture, onako kako su vaši gosti navikli.'],
  pay2: ['Fewer no-shows', 'Manje nedolazaka'], pay2t: ['A guest who has paid a deposit is far more likely to turn up.', 'Gost koji je platio kaparu puno će vjerojatnije doći.'],
  pay3: ['Being set up', 'U pripremi'], pay3t: ['Online deposit payment is being set up. Until it is live, bookings come as requests and no deposit is taken.', 'Online plaćanje kapare je u pripremi. Dok ne proradi, rezervacije stižu kao upiti i kapara se ne naplaćuje.'],
  a1: ['No. A request is free. Once the supplier confirms the date and the price, you pay the supplier directly, in cash or by card, as they offer.', 'Ne. Upit je besplatan. Kad supplier potvrdi termin i cijenu, plaćate izravno supplieru, gotovinom ili karticom, kako on nudi.'],
  prep3: ['Tax number (OIB) and IBAN', 'OIB i IBAN'],
});
const suppliersPage1 = pages.suppliers;
pages.suppliers = () => suppliersPage1().replace('<div class="wrap"><section>', `<div class="wrap"><section class="paysec"><h2>${t('payT')}</h2><p class="sel">${t('payL')}</p><ol class="steps">${[1, 2, 3].map((i) => `<li><h3>${t('pay' + i)}</h3><p>${t('pay' + i + 't')}</p></li>`).join('')}</ol></section><section>`);
Object.assign(TEXT, { st2t: ['Add your company, licence, tax details, tours, photos and prices.', 'Dodajte tvrtku, licencu, porezne podatke, ture, fotografije i cijene.'] });

// Home: instead of one mixed grid, a "top tours" block per town (Ale, 2026-12-25). Order inside a block is our normal ranking.
Object.assign(TEXT, { topIn: ['Top tours in {c}', 'Najbolje ture: {c}'], soonIn: ['Opening soon in {c}', 'Uskoro: {c}'], topAll: ['All tours in {c}', 'Sve ture: {c}'] });
const home1 = pages.home;
pages.home = async (q) => { const h = await home1(q), a = h.indexOf(`<section class="wrap"><div class="row"><div><h2>${t('openNow')}`), b = a < 0 ? -1 : h.indexOf('</section>', a); if (b < 0) return h;
  const towns = ['dubrovnik', ...TOWNS.map((x) => x[0])].filter((s, i, l) => l.indexOf(s) === i).map((s) => D.cities.find((c) => c.slug === s)).filter(Boolean)
    .map((c) => [c, D.tours.filter((x) => x.city === c.slug)]).filter((x) => x[1].length).slice(0, 6);
  return h.slice(0, a) + towns.map(([c, l], i) => `<section class="wrap topin"><div class="row"><div><h2>${esc(t(l.some(isOpen) ? 'topIn' : 'soonIn', { c: c.name }))}</h2></div><a class="more" href="?city=${c.slug}">${esc(t('topAll', { c: c.name }))}</a></div>${grid(l.slice(0, i ? 4 : 8))}</section>`).join('') + h.slice(b + 10); };

// The supplier is named only on the tour's own page, in small print, with a link to this profile (Ale, 2026-12-25).
Object.assign(TEXT, { runByL: ['This tour is run by', 'Ovu turu vodi'], bookedOn: ['You book it here, on Croatia Experiences.', 'Rezervirate je ovdje, na Croatia Experiences.'], supplier: ['Supplier', 'Supplier'],
  supL2: ['A local supplier on Croatia Experiences. These are the tours they run.', 'Lokalni supplier na Croatia Experiences. Ovo su ture koje vodi.'], supNone: ['We could not find this supplier.', 'Nismo pronašli ovog suppliera.'],
  d1t: ['No agency in between. The company that runs your tour is named on the tour page.', 'Bez agencije između. Tvrtka koja vodi turu navedena je na stranici ture.'] });
pages.supplier = (q) => { const s = q.get('s') || '', l = D.tours.filter((x) => isOpen(x) && x.supplier_name === s);
  return l.length ? `<div class="wrap"><h1>${esc(s)}</h1><p class="intro">${t('supL2')}</p>${grid(l)}</div>` : `<div class="wrap narrow"><p class="empty">${t('supNone')}</p></div>`; };
document.head.insertAdjacentHTML('beforeend', '<style>.runby{font-size:.85rem;color:var(--soft);margin:6px 0 0}.runby a{color:inherit}</style>');
