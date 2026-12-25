const $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const CATS = ['boat', 'walking', 'food', 'nature', 'culture', 'adventure', 'daytrip', 'water', 'transfer'];
const REGIONS = ['south', 'dalmatia', 'zadar', 'kvarner', 'istria', 'inland', 'slavonia'];
const eur = (n) => new Intl.NumberFormat(LANG === 'hr' ? 'hr-HR' : 'en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
const today = () => new Date().toLocaleDateString('sv', { timeZone: 'Europe/Zagreb' });
const D = { cities: [], tours: [], admin: false };
const cityOf = (s) => D.cities.find((c) => c.slug === s) || { name: s };
const isOpen = (x) => x.kind === 'real';
const durOf = (x) => !x.hours ? '' : x.hours <= 2 ? 'short' : x.hours <= 5 ? 'half' : 'full';

// Stored photo: "db:" = dubrovnik-boat-trips.com, "wm:" = Wikimedia Commons, "up:" = uploaded by a supplier
function pic(p, w = 960) {
  if (!p) return '';
  const v = p.slice(3);
  if (p.startsWith('db:')) return 'https://dubrovnik-boat-trips.com/img/' + v;
  if (p.startsWith('wm:')) return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(v)}?width=${w}`;
  if (p.startsWith('up:')) return `${CX.api}/storage/v1/object/public/tour-photos/${v.split('/').map(encodeURIComponent).join('/')}`;
  return '';
}
const img = (p, alt, cls = '', lazy = true, w) => `<div class="ph ${cls}">${pic(p) ? `<img src="${esc(pic(p, w))}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ''}>` : ''}</div>`;

function toast(m) { const e = $('#toast'); e.textContent = m; e.className = 'on'; clearTimeout(toast.t); toast.t = setTimeout(() => { e.className = ''; }, 5000); }
function problem(e) { const m = String(e.message || ''), k = 'e_' + (TEXT['e_' + m] ? m : TEXT['e_' + e.code] ? e.code : 'any'); return t(k); }

const field = (n, label, o = {}) => {
  const a = `id="f-${n}" name="${n}"${o.opt ? '' : ' required'}${o.max ? ` maxlength="${o.max}"` : ''}${o.auto ? ` autocomplete="${o.auto}"` : ''}${o.attr ? ' ' + o.attr : ''}`;
  const c = o.options ? `<select ${a}>${o.options.map(([v, l]) => `<option value="${esc(v)}"${String(v) === String(o.v ?? '') ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`
    : o.area ? `<textarea ${a} rows="${o.area}">${esc(o.v)}</textarea>` : `<input ${a} type="${o.type || 'text'}" value="${esc(o.v)}">`;
  return `<div class="f ${o.cls || ''}"><label for="f-${n}">${esc(label)}</label>${c}${o.hint ? `<small>${esc(o.hint)}</small>` : ''}</div>`;
};
const trap = '<div class="trap" aria-hidden="true"><label>Leave empty<input name="site" tabindex="-1" autocomplete="off"></label></div>';
const cityOptions = (first) => [...(first ? [['', first]] : []), ...D.cities.map((c) => [c.slug, c.name]).sort((a, b) => a[1].localeCompare(b[1], 'hr'))];

function length(x) { return !x.hours ? '' : x.hours < 1 ? t('minutes', { n: Math.round(x.hours * 60) }) : t('hours', { n: +x.hours }); }
const cut = (x, v) => Math.round(v * (100 - (x.discount_pct || 0))) / 100;   // price after the supplier's own discount
function price(x) {
  if (!isOpen(x)) return `<span class="soon">${t('priceSoon')}</span>`;
  if (!x.price_eur) return `<span class="soon">${t('onRequest')}</span>`;
  return `<span class="price">${t('from')} ${x.discount_pct ? `<s>${eur(+x.price_eur)}</s> ` : ''}<b>${eur(cut(x, +x.price_eur))}</b> <span>${t('per_' + x.price_unit)}</span>${x.discount_pct ? ` <em class="off">-${x.discount_pct}%</em>` : ''}</span>`;
}
const card = (x) => `<a class="card" href="?tour=${esc(x.slug)}">
  ${img(x.images[0], x.title, '', true, 500)}
  ${!isOpen(x) ? `<span class="tag">${t('planned')}</span>` : x.bestseller ? `<span class="tag best">${t('best')}</span>` : ''}${promoted(x) ? `<span class="tag ad" title="${esc(t('promotedT'))}">${t('promoted')}</span>` : ''}
  <div class="cb"><p class="meta">${esc(cityOf(x.city).name)}, ${t(x.category).toLowerCase()}${x.hours ? ', ' + length(x) : ''}</p>
  <h3>${esc(x.title)}</h3>${starLine(x)}${price(x)}</div></a>`;
// Rating shown for a tour: our own guest ratings first, otherwise the total the supplier already published, with its source
const rated = (x) => x.rating_count ? [+x.rating_avg, x.rating_count, ''] : x.ext_count ? [+x.ext_rating, x.ext_count, x.ext_source] : null;
const starIcons = (r) => `<span class="stars" style="--r:${+r}" aria-hidden="true">★★★★★</span>`;
const starLine = (x) => { const r = rated(x); return r ? `<p class="rt"${r[2] ? ` title="${esc(t('extRev', { r: r[0].toFixed(1), n: r[1], s: r[2] }))}"` : ''}>${starIcons(r[0])} <b>${r[0].toFixed(1)}</b> <span>(${r[1].toLocaleString(LANG === 'hr' ? 'hr-HR' : 'en-GB')})</span></p>` : ''; };
const promoted = (x) => isOpen(x) && x.commission_pct > 10;
// Default order. A higher commission moves a tour up, so those tours carry the "Promoted" mark and the lists say so.
const rank = (a, b) => isOpen(b) - isOpen(a) || (b.commission_pct || 10) - (a.commission_pct || 10) || b.bestseller - a.bestseller || b.featured - a.featured || (rated(b) || [0])[0] - (rated(a) || [0])[0];
const rankNote = () => `<p class="ranknote">${t('rankNote')}</p>`;
const LOGO = '<svg class="pin" viewBox="0 0 32 40" aria-hidden="true"><path fill="#c8102e" d="M16 39S2 24.6 2 14.6a14 14 0 0 1 28 0C30 24.6 16 39 16 39z"/><rect x="8.5" y="7" width="15" height="15" rx="2" fill="#fff"/><path fill="#c8102e" d="M8.5 9a2 2 0 0 1 2-2h3v5h-5zM18.5 7h3a2 2 0 0 1 2 2v3h-5zM13.5 12h5v5h-5zM8.5 17h5v5h-3a2 2 0 0 1-2-2zM18.5 17h5v3a2 2 0 0 1-2 2h-3z"/></svg>';
const TILES = 'old-town-walls-from-sea blue-cave-inside-swimmers kolocep-island-clear-water green-lagoon-boats-anchored mljet-island-aerial-coast sunj-bay-lopud-from-above lokrum-rock-arch-sea sipan-harbour-village-elaphiti dubrovnik-old-town-west-harbour ston-oysters-plate-lemon peljesac-red-wine-glass-bay sunset-boat-trip-back-to-dubrovnik green-lagoon-swim-turquoise-water kolocep-coast-viewpoint lopud-franciscan-monastery-fort mljet-national-park-cycling sunj-beach-lopud-sand jet-skis-turquoise-water-from-above sea-cave-boat-elaphiti trsteno-arboretum-neptune-fountain fish-under-peka-mljet grilled-fish-lunch-on-board sea-cave-blue-water-elaphiti sunset-couple-private-boat snorkelling-clear-water-adriatic elaphiti-garden-sea-mountain-view olives-elaphiti-islands-olive-oil lokrum-peacocks lopud-botanical-garden-park blue-cave-kolocep-glowing-water'.split(' ');
const grid = (l) => `<div class="grid">${l.map(card).join('')}</div>`;

// Map: the outline is Natural Earth data (public domain), projected the same way as the dots
const MAP = 'M309 13 315 17 316 16 322 18 332 29 333 27 339 30 340 29 343 35 345 41 360 60 366 64 375 65 379 70 382 79 386 81 383 83 387 85 388 83 388 87 393 86 394 88 396 87 404 87 412 89 417 95 418 102 433 106 436 108 438 111 441 109 449 109 459 111 464 110 471 110 482 115 486 113 490 116 497 109 500 110 502 109 506 105 514 93 526 97 528 92 531 93 538 90 538 92 535 95 538 99 533 100 532 106 538 112 539 120 544 123 544 125 539 132 538 138 542 143 549 139 557 146 555 149 548 148 547 154 550 159 549 161 545 163 545 165 550 169 555 170 557 175 562 178 575 184 583 184 585 185 586 188 585 193 576 193 575 191 573 193 569 194 565 193 561 188 559 189 560 196 553 196 552 197 555 204 556 213 556 218 559 219 560 222 554 228 549 225 546 227 549 233 537 234 530 230 526 227 525 223 528 219 527 215 522 213 517 204 516 204 513 207 510 202 504 203 503 203 503 208 501 208 496 205 491 200 482 199 474 194 471 196 470 201 466 202 460 201 455 196 452 195 443 204 435 207 421 193 416 194 410 199 401 200 403 196 398 197 399 196 398 194 397 195 392 197 381 190 379 194 373 195 361 188 359 184 356 186 356 182 355 184 351 182 352 183 350 184 348 177 339 186 337 191 316 186 310 185 305 188 301 197 297 200 292 215 290 215 280 211 271 202 266 193 262 191 261 187 248 186 242 187 239 190 238 194 238 202 236 210 237 219 233 225 237 236 237 239 232 242 233 246 241 256 245 255 249 252 250 257 253 257 254 259 256 264 262 266 263 271 260 277 262 279 267 278 270 280 275 294 272 299 276 299 279 302 277 312 280 322 286 329 291 339 294 342 299 342 301 348 307 351 324 371 328 381 338 389 358 411 369 419 378 420 381 422 383 426 381 437 383 444 387 449 394 455 398 464 412 473 416 478 419 489 416 491 411 492 405 490 400 483 403 480 397 482 399 480 397 480 396 476 394 478 386 467 366 456 349 434 344 430 331 428 319 424 310 416 308 417 297 416 305 412 301 411 292 410 282 414 270 414 275 417 276 419 270 419 270 420 261 417 260 418 256 416 255 417 255 415 258 414 258 411 255 412 252 409 254 408 251 407 253 406 251 405 251 400 256 399 256 398 250 397 255 397 253 395 254 392 253 391 253 393 239 383 231 382 229 377 224 375 222 373 227 375 228 374 218 369 212 362 207 360 198 346 194 344 184 332 184 330 177 324 179 321 178 318 174 314 177 312 178 312 180 316 183 313 181 312 183 312 182 309 192 316 190 312 192 310 188 305 204 314 212 315 214 315 214 313 206 312 202 307 193 302 171 278 164 273 152 253 153 251 152 234 156 221 149 203 130 189 122 180 122 178 123 177 122 176 118 173 121 176 118 177 106 170 99 168 97 169 93 176 90 195 87 198 84 197 86 201 83 205 82 204 82 208 81 207 83 213 82 218 77 219 74 222 75 217 71 210 71 215 74 218 71 222 71 221 71 225 69 226 69 229 65 229 67 231 65 239 67 241 61 240 60 241 59 238 57 238 56 239 58 240 59 245 58 246 57 241 53 239 53 237 52 237 52 235 50 235 47 232 47 231 50 233 52 230 49 231 47 229 49 227 46 220 35 207 31 206 32 203 30 199 32 198 41 197 37 196 29 197 28 196 29 192 27 189 28 182 26 180 29 177 26 174 30 172 25 171 23 169 24 166 20 157 20 146 28 150 31 153 44 153 50 157 57 158 66 151 63 149 65 146 69 147 76 152 81 151 88 148 99 151 103 151 112 145 115 135 123 125 125 134 132 139 131 143 142 149 144 153 148 154 152 152 154 146 156 146 164 151 169 151 177 157 181 158 194 154 198 150 192 145 189 134 192 131 199 129 195 123 192 125 190 124 187 120 188 118 192 115 204 111 207 106 210 106 213 104 223 105 228 102 227 96 228 91 228 82 230 76 224 71 220 65 221 58 225 53 227 52 235 52 242 46 248 46 261 41 265 36 265 30 269 30 273 28 278 31 286 31 286 29 283 26 282 14 285 11 292 7 298 8 301 11 305 11 309 13zM493 544 493 553 495 557 499 560 499 563 497 560 491 557 491 555 474 544 472 541 472 536 458 531 457 529 459 529 455 525 454 526 442 518 440 516 441 513 438 513 433 510 430 512 424 508 428 514 427 515 427 513 425 511 397 502 398 498 395 496 389 495 376 487 364 487 360 485 357 483 358 480 355 478 362 481 370 480 378 481 393 488 399 492 399 495 404 497 406 495 409 496 418 502 420 501 424 506 426 506 423 502 423 500 420 501 418 499 419 497 423 495 431 498 433 497 435 504 438 509 442 511 451 519 473 535 481 538 484 538 488 543 493 544zM342 514 349 515 348 519 344 521 342 519 339 521 338 520 337 518 338 516 336 516 337 515 342 514zM418 519 425 523 427 526 392 515 391 517 386 513 393 511 391 513 402 514 413 518 412 519 418 519zM368 489 374 495 374 496 372 495 366 496 357 494 341 498 322 494 320 493 327 489 320 487 322 486 328 486 338 490 358 487 366 489 368 489zM282 475 284 474 283 476 279 480 271 483 265 482 267 481 268 479 264 476 268 473 276 473 278 474 278 475 280 474 282 475zM326 467 313 465 295 458 307 455 312 459 315 459 309 454 313 454 315 455 318 454 323 455 326 459 325 460 329 462 342 462 345 464 357 466 370 466 374 467 326 467zM307 446 298 440 300 441 301 440 301 438 303 437 300 431 307 433 325 434 337 437 336 438 339 438 345 443 343 446 337 449 320 449 307 446zM297 438 295 440 293 439 286 435 279 432 278 430 280 429 286 429 288 430 288 432 291 432 297 438zM228 397 234 400 228 399 221 394 222 393 226 394 228 397zM188 368 201 381 193 376 186 368 185 367 186 366 188 368zM192 354 188 348 200 354 201 358 204 360 206 365 198 361 197 359 192 354zM188 348 185 343 183 344 182 342 181 344 175 338 170 332 169 328 185 341 188 348zM148 330 150 330 151 331 149 332 147 331 146 329 146 327 148 330zM177 357 184 362 184 363 182 364 177 360 176 361 182 365 182 367 175 362 167 351 163 343 151 331 149 326 157 333 159 336 163 338 164 337 163 339 165 340 167 346 172 351 174 352 177 357zM151 275 140 261 138 255 148 269 152 272 152 268 154 268 164 278 167 279 170 285 169 285 164 282 165 280 161 278 156 276 155 277 160 279 168 291 172 294 169 291 167 286 171 288 186 303 188 304 186 305 179 301 184 304 185 306 183 306 184 308 176 305 180 310 174 306 172 304 174 302 172 300 174 298 171 296 168 297 165 292 153 284 155 282 151 275zM110 274 118 282 118 285 116 285 109 277 109 277 112 277 109 274 106 272 104 274 102 273 104 269 101 262 99 253 105 258 106 268 110 274zM138 245 140 248 134 247 130 242 135 243 134 241 137 242 133 236 137 237 136 235 140 236 138 240 146 246 149 251 149 255 138 245zM117 261 116 263 118 263 118 265 116 267 113 266 108 262 105 255 105 249 103 248 102 240 99 238 97 230 95 228 96 223 102 228 104 228 105 221 106 222 107 221 103 217 100 208 94 200 95 195 97 192 101 193 102 203 104 210 107 216 112 218 113 219 111 226 112 242 111 242 113 247 113 255 117 261zM137 223 128 218 127 209 125 210 126 212 116 211 111 208 108 204 112 202 113 198 118 197 117 195 119 192 120 186 118 183 120 182 124 183 123 184 127 192 125 193 131 194 131 204 134 205 138 206 138 209 144 215 145 218 143 219 140 218 139 219 140 222 137 223zM289 416 295 419 283 420 279 419 283 418 285 416 289 416zM140 311 143 314 139 315 138 312 140 311zM126 304 130 309 125 304 124 303 126 304zM144 299 145 303 144 304 140 301 140 294 142 294 144 295 144 299zM91 261 93 258 94 259 92 262 93 268 90 266 91 261z';
const mx = (c) => ((c.lng - 13.3) * 96).toFixed(1), my = (c) => ((46.6 - c.lat) * 134.6).toFixed(1);
function map() {
  const n = (c) => D.tours.filter((x) => x.city === c.slug && isOpen(x)).length;
  return `<figure class="map"><svg viewBox="0 0 600 590" role="group" aria-label="${t('mapHelp')}"><path class="land" d="${MAP}"/>
    ${[...D.cities].sort((a, b) => n(a) - n(b)).map((c) => `<a href="?city=${c.slug}" class="dot${n(c) ? ' on' : ''}" aria-label="${esc(c.name)}"><circle class="hit" cx="${mx(c)}" cy="${my(c)}" r="13"/><circle cx="${mx(c)}" cy="${my(c)}" r="${n(c) ? 9 : 4.5}"/><text x="${mx(c)}" y="${my(c) - 14}" text-anchor="${c.lng > 18.4 ? 'end' : c.lng < 14 ? 'start' : 'middle'}">${esc(c.name)}</text></a>`).join('')}
  </svg><figcaption><span class="k on"></span>${t('open')} <span class="k"></span>${t('planned')}</figcaption></figure>`;
}

const searchForm = () => `<form class="search" data-f="search">
  <div><label for="s-c">${t('where')}</label><select id="s-c" name="city">${cityOptions(t('anywhere')).map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('')}</select></div>
  <div><label for="s-k">${t('what')}</label><select id="s-k" name="cat"><option value="">${t('anything')}</option>${CATS.map((c) => `<option value="${c}">${t(c)}</option>`).join('')}</select></div>
  <button class="btn">${t('search')}</button></form>`;

const calc = () => `<form class="calc" data-f="noop"><label for="calc">${t('calcL')}</label><div class="amt"><span>€</span><input id="calc" type="number" min="1" max="100000" value="100" inputmode="decimal"></div>
  <dl><div><dt>${t('calcU')}</dt><dd id="c10"></dd></div><div class="big"><dt>${t('calcY')}</dt><dd id="c90"></dd></div></dl></form>`;
function calcRun() { const i = $('#calc'); if (!i) return; const v = Math.max(0, +i.value || 0), c = Math.round(v * CX.commission) / 100; $('#c10').textContent = eur(c); $('#c90').textContent = eur(Math.round((v - c) * 100) / 100); }

const supplierBand = () => `<section class="band"><div class="wrap two"><div><h2>${t('supT')}</h2><p>${t('supL')}</p><a class="btn" href="?p=suppliers">${t('join')}</a></div>${calc()}</div></section>`;
const why = () => `<section class="wrap"><h2>${t('directT')}</h2><div class="three">${[1, 2, 3].map((i) => `<div><h3>${t('d' + i)}</h3><p>${t('d' + i + 't')}</p></div>`).join('')}</div></section>`;

const pages = {
  home() {
    const feat = D.tours.filter((x) => isOpen(x) && x.featured).slice(0, 8);
    const n = (k) => D.tours.filter((x) => durOf(x) === k).length;
    return `<section class="hero"><div class="collage" aria-hidden="true">${TILES.map((n, i) => `<img src="${pic('db:tours/route/' + n + '-sq.jpg')}" alt=""${i > 9 ? ' loading="lazy"' : ''}>`).join('')}</div><div class="wrap hin"><p class="kick">${t('kick')}</p><h1>${t('h1')}</h1><p class="lead">${t('lead', { n: D.cities.length })}</p>${searchForm()}</div></section>
    <section class="wrap local"><h2>${t('locT')}</h2><p class="intro">${t('locL')}</p><div class="three">${[1, 2, 3].map((i) => `<div><h3>${t('l' + i)}</h3><p>${t('l' + i + 't')}</p></div>`).join('')}</div></section>
    <section class="wrap"><h2>${t('timeT')}</h2><div class="times">${['short', 'half', 'full'].map((k) => `<a href="?p=tours&dur=${k}"><b>${t('d_' + k)}</b><span>${t('d_' + k + 's')}</span><small>${t('nTours', { n: n(k) })}</small></a>`).join('')}</div></section>
    <section class="wrap"><div class="row"><div><h2>${t('openNow')}</h2><p>${t('openNowSub')}</p></div><a class="more" href="?city=dubrovnik">${t('seeAll')}</a></div>${grid(feat)}</section>
    <section class="wrap"><h2>${t('places')}</h2><div class="where"><div class="mapcard">${map()}<div id="mapinfo" class="mapinfo"><p>${t('mapPick')}</p></div></div><div class="regions">${REGIONS.map((r) => `<div><h3>${t(r)}</h3><ul>${D.cities.filter((c) => c.region === r).map((c) => `<li><a href="?city=${c.slug}">${esc(c.name)}</a></li>`).join('')}</ul></div>`).join('')}</div></div></section>
    ${why()}
    <section class="wrap narrow faq"><h2>${t('faqT')}</h2>${[1, 2, 3, 4].map((i) => `<details><summary>${t('q' + i)}</summary><p>${t('a' + i)}</p></details>`).join('')}</section>
    <section class="cta"><img class="hbg" src="${pic('db:cta-bg.jpg')}" alt="" loading="lazy"><div class="wrap hin"><h2>${t('ctaT')}</h2><a class="btn" href="?p=tours">${t('tours')}</a></div></section>${supplierBand()}`;
  },
  city(q) {
    const c = D.cities.find((x) => x.slug === q.get('city'));
    if (!c) return pages.missing();
    const l = D.tours.filter((x) => x.city === c.slug), open = l.filter(isOpen), plan = l.filter((x) => !isOpen(x));
    document.title = `${c.name}: ${t('tours')} | ${CX.name}`;
    const groups = CATS.map((k) => [k, open.filter((x) => x.category === k)]).filter((g) => g[1].length);
    return `<section class="chead">${img(c.image, c.name, 'bg', false, 1280)}<div class="wrap"><h1>${esc(c.name)}</h1><p>${esc(c.blurb)}</p></div></section>
    <div class="wrap">${groups.map(([k, g]) => `<section><h2>${t(k)}</h2>${grid(g)}</section>`).join('')}${open.length ? rankNote() : ''}
    ${plan.length ? `<section><h2>${t('planned')}</h2><p>${esc(t('cityPlannedNote', { c: c.name }))}</p>${grid(plan)}</section>` : ''}
    <p class="run"><b>${esc(t('runIt', { c: c.name }))}</b> <a href="?p=apply&city=${c.slug}">${t('join')}</a></p></div>`;
  },
  tours(q) {
    const v = (k) => q.get(k) || '';
    return `<div class="wrap"><h1>${t('tours')}</h1><form class="filters" data-f="noop" id="filters">
      ${field('q', t('words'), { opt: 1, v: v('q'), type: 'search' })}${field('city', t('where'), { opt: 1, options: cityOptions(t('anywhere')), v: v('city') })}
      ${field('cat', t('what'), { opt: 1, options: [['', t('anything')], ...CATS.map((c) => [c, t(c)])], v: v('cat') })}
      ${field('dur', t('dur'), { opt: 1, options: [['', t('dAny')], ['short', t('d_short')], ['half', t('d_half')], ['full', t('d_full')]], v: v('dur') })}
      ${field('sort', t('sort'), { opt: 1, options: [['', t('sRec')], ['best', t('sBest')], ['low', t('sLow')], ['high', t('sHigh')], ['short', t('sShort')]], v: v('sort') })}
      <label class="chk"><input type="checkbox" name="open" value="1"${v('open') ? ' checked' : ''}> ${t('onlyOpen')}</label></form>
      <p id="count" aria-live="polite"></p><div id="list"></div>${rankNote()}</div>`;
  },
  async tour(q) {
    const x = D.tours.find((y) => y.slug === q.get('tour'));
    if (!x) return pages.missing();
    const c = cityOf(x.city), open = isOpen(x);
    document.title = `${x.title} | ${CX.name}`;
    const list = (k, a, tag = 'ul') => a.length ? `<h2>${t(k)}</h2><${tag} class="${k}">${a.map((i) => `<li>${esc(i)}</li>`).join('')}</${tag}>` : '';
    const lang = new Intl.DisplayNames([LANG], { type: 'language' }), ln = (l) => { try { return lang.of(l); } catch { return l; } };
    const rv = open && x.rating_count ? await api.get(`reviews?select=rating,comment,guest,created_at&tour_id=eq.${x.id}&order=created_at.desc&limit=30`).catch(() => []) : [], ex = x.ext_count ? [(+x.ext_rating).toFixed(1), x.ext_count, x.ext_source] : null;
    const revs = !open ? '' : `<section class="revs"><h2>${t('revs')}</h2>${ex ? `<p>${starIcons(ex[0])} ${esc(t('extRev', { r: ex[0], n: ex[1], s: ex[2] }))}</p>` : ''}
      ${rv.length ? `<div class="rl">${rv.map((r) => `<article><p>${starIcons(r.rating)} <b>${esc(r.guest)}</b> <small>${new Date(r.created_at).toLocaleDateString(LANG === 'hr' ? 'hr-HR' : 'en-GB', { month: 'long', year: 'numeric' })}</small></p>${r.comment ? `<p>${esc(r.comment)}</p>` : ''}</article>`).join('')}</div>` : `<p class="muted">${t('noRev')}</p>`}<p class="muted">${t('verified')}</p></section>`;
    const same = D.tours.filter((y) => y.city === x.city && y.id !== x.id).sort((a, b) => (b.category === x.category) - (a.category === x.category) || isOpen(b) - isOpen(a)).slice(0, 4);
    return `<div class="wrap"><nav class="crumb"><a href="?city=${c.slug}">${esc(c.name)}</a> / ${t(x.category)}</nav><h1>${esc(x.title)}</h1>
      ${x.bestseller || promoted(x) ? `<p class="marks">${x.bestseller ? `<span class="tag best">${t('best')}</span>` : ''}${promoted(x) ? `<span class="tag ad" title="${esc(t('promotedT'))}">${t('promoted')}</span>` : ''}</p>` : ''}${starLine(x)}
      <p class="facts">${[length(x), open && t('upTo', { n: x.max_guests })].filter(Boolean).map((f) => `<span>${esc(f)}</span>`).join('')}</p>${open && x.supplier_name ? `<p class="runby">${t('runByL')} <a href="?p=supplier&s=${encodeURIComponent(x.supplier_name)}">${esc(x.supplier_name)}</a>. ${t('bookedOn')}</p>` : ''}
      <div class="gal g${Math.min(3, x.images.length)}">${x.images.slice(0, 3).map((p, i) => img(p, x.title, '', i > 0, 1280)).join('')}</div>
      ${x.credit ? `<p class="credit">${t('photo')}: ${esc(x.credit)}</p>` : ''}
      <div class="tour"><div class="tx"><h2>${t('about')}</h2><p>${esc(x.description).replace(/\n+/g, '</p><p>')}</p>${list('route', x.route, 'ol')}${list('included', x.includes)}
      ${open ? `<dl class="info">${x.schedule ? `<dt>${t('when')}</dt><dd>${esc(x.schedule)}</dd>` : ''}${x.meeting_point ? `<dt>${t('meet')}</dt><dd>${esc(x.meeting_point)}</dd>` : ''}<dt>${t('langs')}</dt><dd>${esc(x.languages.map(ln).join(', '))}</dd></dl>` : ''}</div>
      <aside class="box" id="box">${open ? pages.ask(x) : `<h2>${t('planT')}</h2><p>${esc(t('planL', { c: c.name }))}</p><form data-f="interest" data-id="${x.id}" data-city="${x.city}">${field('email', t('email'), { type: 'email', auto: 'email', max: 200 })}${trap}<button class="btn">${t('tellMe')}</button></form>`}</aside></div>
      ${revs}${same.length ? `<section><h2>${esc(t('more', { c: c.name }))}</h2>${grid(same)}</section>` : ''}</div>`;
  },
  ask: (x) => `<div class="bp">${price(x)}</div><form data-f="book" data-id="${x.id}"><h2>${t('askT')}</h2>
      ${field('day', t('date'), { type: 'date', attr: `min="${today()}"` })}
      <div class="pair">${field('adults', t('adults'), { type: 'number', v: 2, attr: `min="1" max="${x.max_guests}"` })}${field('children', t('children'), { type: 'number', v: 0, attr: `min="0" max="${x.max_guests}"` })}</div>
      ${field('name', t('name'), { auto: 'name', max: 120 })}${field('email', t('email'), { type: 'email', auto: 'email', max: 200 })}${field('phone', t('phone'), { type: 'tel', auto: 'tel', max: 24, attr: 'placeholder="+385" pattern="\\+?[0-9 \\(\\)\\/\\-]{6,24}"' })}${field('note', t('note'), { opt: 1, area: 2, max: 1000 })}${trap}
      <p class="est" id="est" aria-live="polite"></p><button class="btn">${t('send')}</button><small>${t('estN')} ${t('agree')} <a href="?p=privacy">${t('privacy')}</a></small></form>`,
  how: () => `<div class="wrap narrow"><h1>${t('howT')}</h1><ol class="steps">${[1, 2, 3].map((i) => `<li><h2>${t('hw' + i)}</h2><p>${t('hw' + i + 't')}</p></li>`).join('')}</ol></div>${why()}${supplierBand()}`,
  suppliers: () => `${supplierBand().replace('?p=suppliers', '?p=apply').replace('<h2>', '<h1>').replace('</h2>', '</h1>')}<div class="wrap"><section><h2>${t('steps')}</h2><ol class="steps four">${[1, 2, 3, 4].map((i) => `<li><h3>${t('st' + i)}</h3><p>${t('st' + i + 't')}</p></li>`).join('')}</ol></section>
    <section><h2>${t('comST')}</h2><p class="sel">${t('comSL')}</p></section><section class="safe"><h2>${t('safeT')}</h2><p>${t('safeL')}</p></section><p class="run"><a class="btn" href="?p=apply">${t('join')}</a> <a href="?p=login">${t('have')}</a></p></div>`,
  privacy: () => `<div class="wrap narrow prose"><h1>${t('privacy')}</h1>${LANG === 'hr' ? `
    <p>Prikupljamo samo ono što nam vi upišete. Za upit za turu to su ime, email, mobitel, datum i broj osoba. Za suppliere to su podaci o tvrtki, porezni podaci, IBAN i dokumenti.</p>
    <p>Ako ispunite naš obrazac za suppliere na Facebooku ili Instagramu, od Mete primamo vaše ime, email, telefon, naziv tvrtke, mjesto, vrstu tura i podatak je li djelatnost registrirana. Te podatke koristimo samo da vas kontaktiramo oko pridruživanja.</p>
    <p>Ocjenu ture ostavljate preko poveznice iz QR koda, bez registracije. Uz ocjenu javno prikazujemo samo vaše ime, bez prezimena.</p>
    <p>Upit vidi supplier koji vodi turu i naš tim. Kontakt gosta supplier vidi tek nakon što potvrdi upit. Podatke ne prodajemo i ne koristimo oglasne kolačiće. U vašem pregledniku čuvamo samo jezik i, ako ste supplier, prijavu.</p>
    <p>Podaci se čuvaju u bazi u Europskoj uniji (Frankfurt). Fotografije se učitavaju s Wikimedia Commons i dubrovnik-boat-trips.com, a slova s Google Fonts, pa ti servisi vide vašu IP adresu.</p>
    <p>Za uvid, ispravak ili brisanje podataka pišite na` : `
    <p>We collect only what you type in. For a tour request that is your name, email, mobile, date and number of guests. For suppliers it is company details, tax details, IBAN and documents.</p>
    <p>If you fill in our supplier form on Facebook or Instagram, we receive from Meta your name, email, phone, company name, town, type of tours and whether the business is registered. We use these only to contact you about joining.</p>
    <p>You rate a tour through the link in a QR code, with no sign-up. Next to a rating we show only your first name.</p>
    <p>A request is seen by the supplier who runs the tour and by our team. The supplier sees your contact details only after confirming the request. We do not sell data and use no advertising cookies. In your browser we keep only your language and, for suppliers, the sign-in.</p>
    <p>Data is stored in a database in the European Union (Frankfurt). Photos load from Wikimedia Commons and dubrovnik-boat-trips.com, and fonts from Google Fonts, so those services see your IP address.</p>
    <p>To see, correct or delete your data, write to`} <a href="mailto:${CX.contact}">${CX.contact}</a>.</p></div>`,
  credits: () => { const m = new Map(); [...D.tours, ...D.cities.map((c) => ({ images: [c.image], credit: c.credit }))].forEach((x) => (x.images || []).forEach((p) => p && p.startsWith('wm:') && m.set(p.slice(3), x.credit)));
    return `<div class="wrap narrow prose"><h1>${t('credits')}</h1><ul>${[...m].map(([f, c]) => `<li><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f)}" rel="noopener">${esc(f.replace(/\.\w+$/, ''))}</a>: ${esc(c)}</li>`).join('')}</ul><p>Map outline: Natural Earth.</p></div>`; },
  async rate(q) {
    const k = q.get('r') || '', i = /^[0-9a-f-]{36}$/i.test(k) ? await api.fn('review_info', { p_token: k }).catch(() => null) : null;
    const box = (h) => `<div class="wrap narrow rate"><h1>${t('rateT')}</h1>${h}</div>`;
    if (!i) return box(`<p class="empty">${t('rateBad')}</p>`);
    if (i.done) return box(`<p class="ok">${t('rateDone')}</p>`);
    if (!i.open) return box(`<p class="empty">${t('rateSoon')}</p>`);
    return box(`<p class="intro">${esc(t('rateL', { t: i.tour }))}</p><form data-f="rate" data-k="${esc(k)}"><fieldset class="pick"><legend>${t('rateTap')}</legend><div>${[5, 4, 3, 2, 1].map((n) => `<input type="radio" name="rating" id="s${n}" value="${n}" required><label for="s${n}" aria-label="${n} / 5">★</label>`).join('')}</div></fieldset>
      ${field('comment', t('rateC'), { opt: 1, area: 3, max: 600 })}${trap}<button class="btn">${t('rateB')}</button></form>`);
  },
  missing: () => `<div class="wrap narrow"><h1>${t('notFound')}</h1><p><a class="btn" href="?p=tours">${t('tours')}</a></p></div>`,
};

function listTours() {
  const f = $('#filters'); if (!f) return;
  const d = new FormData(f), q = (d.get('q') || '').toLowerCase().trim(), s = d.get('sort');
  const plain = (v) => v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const l = D.tours.filter((x) => (!d.get('city') || x.city === d.get('city')) && (!d.get('cat') || x.category === d.get('cat')) && (!d.get('dur') || durOf(x) === d.get('dur')) && (!d.get('open') || isOpen(x))
    && plain(q).split(/\s+/).every((w) => plain(`${x.title} ${x.description} ${cityOf(x.city).name} ${t(x.category)}`).includes(w)));
  const p = (x) => cut(x, +x.price_eur) || (s === 'low' ? 1e9 : -1);
  l.sort((a, b) => s === 'low' ? p(a) - p(b) : s === 'high' ? p(b) - p(a) : s === 'short' ? (a.hours || 99) - (b.hours || 99) : s === 'best' ? (rated(b) || [0])[0] - (rated(a) || [0])[0] || (rated(b) || [0, 0])[1] - (rated(a) || [0, 0])[1] : rank(a, b));
  $('#count').textContent = t('results', { n: l.length });
  $('#list').innerHTML = l.length ? grid(l) : `<p class="empty">${t('none')}</p>`;
  const u = new URLSearchParams({ p: 'tours' }); for (const [k, v] of d) if (v) u.set(k, v);
  history.replaceState(null, '', '?' + u);
}
function estimate() {
  const f = $('[data-f=book]'); if (!f) return;
  const x = D.tours.find((y) => y.id === f.dataset.id), d = f.day.value.slice(5), high = d >= '06-15' && d <= '09-15';
  const u = cut(x, +(high && x.price_high_eur || x.price_eur)), n = x.price_unit === 'group' ? u : u * f.adults.value + Math.round(u * (100 - x.child_discount)) / 100 * f.children.value;
  $('#est').innerHTML = u && d ? `${t('est')} <b>${x.price_unit === 'group' ? t('from') + ' ' : ''}${eur(n)}</b>` : '';
}

const forms = {
  noop() {},
  search(f) { go('?' + new URLSearchParams({ p: 'tours', city: f.city.value, cat: f.cat.value })); },
  async book(f) {
    const r = await api.fn('request_booking', { p_tour: f.dataset.id, p_day: f.day.value, p_adults: +f.adults.value, p_children: +f.children.value || 0, p_name: f.name.value, p_email: f.email.value, p_phone: f.phone.value, p_note: f.note.value, p_site: f.site.value });
    $('#box').innerHTML = `<h2>${t('sentT')}</h2><p>${esc(t('sentL', { r: r.ref }))}</p>`; $('#box').scrollIntoView({ block: 'center' });
  },
  async interest(f) {
    await api.fn('register_interest', { p_email: f.email.value, p_city: f.dataset.city, p_tour: f.dataset.id, p_site: f.site.value });
    f.outerHTML = `<p class="ok">${t('thanks')}</p>`;
  },
  async rate(f) {
    await api.fn('submit_review', { p_token: f.dataset.k, p_rating: +f.rating.value, p_comment: f.comment.value, p_site: f.site.value });
    $('#main').innerHTML = `<div class="wrap narrow rate"><h1>${t('rateT')}</h1><p class="ok">${t('rateOk')}</p><p><a class="btn" href="?p=tours">${t('tours')}</a></p></div>`;
  },
};
const clicks = { lang(b) { LANG = b.dataset.v; try { localStorage.setItem('cx_lang', LANG); } catch {} render(false); } };

function shell(q) {
  document.documentElement.lang = LANG;
  const cur = q.get('p') || '';
  const a = (p, k) => `<a href="?p=${p}"${cur === p ? ' aria-current="page"' : ''}>${t(k)}</a>`;
  $('#top').innerHTML = `<div class="wrap bar"><a class="logo" href="?">${LOGO}<span>Croatia<br>Experiences</span></a><nav>${a('tours', 'tours')}${a('how', 'how')}${a('suppliers', 'forSuppliers')}</nav>
    <div class="right">${api.signedIn() ? (D.admin ? a('admin', 'admin') : '') + a('portal', 'portal') : a('login', 'signIn')}<button data-c="lang" data-v="${LANG === 'hr' ? 'en' : 'hr'}" lang="${LANG === 'hr' ? 'en' : 'hr'}" aria-label="${LANG === 'hr' ? 'English' : 'Hrvatski'}">${LANG === 'hr' ? 'EN' : 'HR'}</button></div></div>`;
  const top = ['dubrovnik', 'split', 'zadar', 'pula', 'zagreb', 'hvar'].map((c) => D.cities && D.cities.find((x) => x.slug === c)).filter(Boolean);
  $('#foot').innerHTML = `<div class="wrap"><div class="f4"><div><a class="logo" href="?">${LOGO}<span>Croatia<br>Experiences</span></a><p class="fsm">${t('footL')}</p><p class="fsm">${t('footLocal')}</p></div>
    <div><h4>${t('tours')}</h4><ul><li>${a('tours', 'fAll')}</li>${top.map((c) => `<li><a href="?city=${c.slug}">${esc(c.name)}</a></li>`).join('')}</ul></div>
    <div><h4>${t('fCompany')}</h4><ul><li>${a('how', 'how')}</li><li>${a('suppliers', 'forSuppliers')}</li><li>${a('apply', 'join')}</li><li>${a('login', 'signIn')}</li></ul></div>
    <div><h4>${t('contact')}</h4><ul><li><a href="mailto:${CX.contact}">${CX.contact}</a></li><li>${t('fWhere')}</li></ul></div></div>
    <div class="legal"><span>© ${new Date().getFullYear()} ${CX.name}</span><nav>${a('privacy', 'privacy')}${a('credits', 'credits')}</nav></div></div>`;
}
async function render(top = true) {
  const q = new URLSearchParams(location.search), own = location.pathname.slice(ROOT.length).match(/^(tour\/)?([a-z0-9-]+)\/$/);
  if (own && !q.get('p') && !q.get('tour') && !q.get('r')) q.set(own[1] ? 'tour' : 'city', own[2]);   // a town or a tour at its own address
  const p = q.get('tour') ? 'tour' : q.get('r') ? 'rate' : q.get('p') || (q.get('city') ? 'city' : 'home');
  document.title = `${p === 'home' ? '' : t(({ how: 'howT', login: 'loginT', suppliers: 'forSuppliers', apply: 'applyT', rate: 'rateT' })[p] || p) + ' | '}${CX.name}`;
  shell(q); document.body.classList.toggle('is-home', p === 'home');
  const m = $('#main'), page = Object.hasOwn(pages, p) && p !== 'ask' ? pages[p] : pages.missing;
  try { m.innerHTML = await page(q); } catch (e) { m.innerHTML = `<div class="wrap narrow"><p class="empty">${esc(problem(e))}</p></div>`; }
  if (top) { scrollTo(0, 0); if (render.moved) m.focus({ preventScroll: true }); }
  listTours(); calcRun(); estimate();
  const can = document.querySelector('link[rel=canonical]'); if (can) can.href = location.origin + location.pathname + location.search;
  document.querySelectorAll('a[href^="?city="], a[href^="?tour="]').forEach((a) => { if (!a.closest('svg')) a.setAttribute('href', nice(a.getAttribute('href'))); });
}
// Towns and bookable tours have their own address (split/, tour/blue-cave/); everything else stays a query on the home address
function nice(u) {
  const q = new URLSearchParams(u), c = q.get('city'), s = q.get('tour');
  if (u[0] !== '?' || q.get('p') || q.get('r')) return u;
  if (s && [...q.keys()].length === 1 && D.tours.some((x) => x.slug === s && isOpen(x))) return `tour/${s}/`;
  if (c && !s && D.cities.some((x) => x.slug === c)) { q.delete('city'); return `${c}/${[...q.keys()].length ? '?' + q : ''}`; }
  return u;
}
function go(u) { history.pushState(null, '', u === '?' ? ROOT : nice(u)); render.moved = true; return render(); }

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]'), h = a ? a.getAttribute('href') : '';
  if (h[0] === '#' && h.length > 1) { e.preventDefault(); const el = document.getElementById(h.slice(1)); if (el) { el.scrollIntoView(); el.focus({ preventScroll: true }); } return; }   // with a <base>, a bare #link would leave the page
  if (a && (h[0] === '?' || /^(tour\/)?[a-z0-9-]+\/(\?.*)?$/.test(h)) && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); go(h); return; }
  const b = e.target.closest('[data-c]');
  if (b) run(b, () => clicks[b.dataset.c](b));
});
document.addEventListener('submit', (e) => { e.preventDefault(); const f = e.target, b = e.submitter; run(b, () => forms[f.dataset.f](f, b)); });
async function run(b, fn) {
  if (b) { if (b.dataset.busy) return; b.dataset.busy = 1; }
  try { await fn(); } catch (e) { console.warn(e.message); toast(problem(e)); } finally { if (b) delete b.dataset.busy; }
}
document.addEventListener('input', (e) => { if (e.target.id === 'calc') calcRun(); else if (e.target.closest('#filters')) listTours(); else if (e.target.closest('[data-f=book]')) estimate(); });
document.addEventListener('error', (e) => { if (e.target.tagName === 'IMG') e.target.remove(); }, true);
addEventListener('popstate', () => render());

async function start() {
  const link = await api.fromLink().catch(() => 'error');
  if (link) history.replaceState(null, '', link === 'recovery' ? '?p=password' : link === 'error' ? '?p=login' : '?p=portal');
  try {
    const cols = 'id,slug,supplier_name,city,category,title,description,hours,price_eur,price_high_eur,price_unit,child_discount,max_guests,meeting_point,includes,route,languages,schedule,images,credit,kind,featured,commission_pct,rating_avg,rating_count,bestseller,ext_rating,ext_count,ext_source,discount_pct';
    [D.cities, D.tours, D.admin] = await Promise.all([api.get('cities?order=sort,name'), api.get(`tours?status=eq.live&select=${cols}&order=featured.desc,created_at,title&limit=1000`), api.signedIn() ? api.fn('am_i_admin').catch(() => false) : false]);
  } catch { shell(new URLSearchParams()); $('#main').innerHTML = `<div class="wrap narrow"><p class="empty">${t('e_load')}</p></div>`; return; }
  D.tours.sort(rank);
  if (location.pathname === ROOT && location.search && nice(location.search) !== location.search) history.replaceState(null, '', nice(location.search));   // old ?city= and ?tour= links move to the page's own address
  render();
}
addEventListener('DOMContentLoaded', start);
