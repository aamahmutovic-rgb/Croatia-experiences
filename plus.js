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
clicks.qr = (b) => { const u = `${location.origin}${location.pathname}?r=${b.dataset.k}`, d = document.createElement('div'); d.className = 'qrbox';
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
