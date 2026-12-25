// Supplier extras: what to prepare (on the page for suppliers) and the e-mails our team sends to suppliers.
// The e-mails open in the admin's own mail app, already written, so nothing is sent without a person pressing Send.
Object.assign(TEXT, {
  prepT: ['What to prepare', 'Što pripremiti'],
  prepL: ['Have these ready and you can publish your first experience in one sitting.', 'Pripremite ovo i prvo iskustvo možete objaviti u jednom sjedenju.'],
  prep1: ['Company or trade registration (PDF or photo)', 'Izvod iz registra ili obrtnica (PDF ili fotografija)'],
  prep2: ['Licence or permit for what you run, for example a boat licence or guide licence', 'Licenca ili dozvola za ono što vodite, na primjer dozvola za brod ili licenca vodiča'],
  prep3: ['Tax number (OIB) and the IBAN for payouts', 'OIB i IBAN za isplate'],
  prep4: ['Three or more of your own photos for each tour', 'Tri ili više vlastitih fotografija za svaku turu'],
  prep5: ['For each tour: title, description, duration, price, most guests, meeting point, days and times', 'Za svaku turu: naslov, opis, trajanje, cijena, najviše gostiju, mjesto polaska, dani i vrijeme'],
  prep6: ['Insurance policy, if you have one', 'Polica osiguranja, ako je imate'],
  selT: ['We choose a small number of tours in each town', 'U svakom mjestu biramo mali broj tura'],
  selL: ['Croatia Experiences is not an open listing. In every town we pick a limited number of experiences and we look at each one ourselves, so not every tour is accepted. What we look for is quality: a licensed and insured operator, your own real photos, a clear description and price, and a fast answer to guests. Suppliers who apply early in a town are looked at first.', 'Croatia Experiences nije otvoreni oglasnik. U svakom mjestu biramo ograničen broj iskustava i svako pregledamo sami, pa ne prihvaćamo svaku turu. Tražimo kvalitetu: licenciranog i osiguranog organizatora, vlastite prave fotografije, jasan opis i cijenu te brz odgovor gostima. Suppliere koji se u nekom mjestu prijave ranije pregledamo prvi.'],
  sel1: ['Limited number per town', 'Ograničen broj po mjestu'], sel1t: ['Guests get a short list of the best, not hundreds of the same tour.', 'Gosti dobiju kratak popis najboljih, a ne stotine istih tura.'],
  sel2: ['Every tour is reviewed', 'Svaka tura se pregledava'], sel2t: ['A person on our team reads it and looks at the photos before it goes live.', 'Netko iz našeg tima je pročita i pogleda fotografije prije objave.'],
  sel3: ['Quality keeps your place', 'Kvaliteta čuva vaše mjesto'], sel3t: ['Confirmed bookings, fast replies and happy guests keep a tour listed.', 'Potvrđene rezervacije, brzi odgovori i zadovoljni gosti drže turu na popisu.'],
  appliedL: ['We choose a limited number of tours in each town, so the next step matters: open your portal and add your tours, photos and documents. Choose a password for {e}.', 'U svakom mjestu biramo ograničen broj tura, zato je idući korak važan: otvorite portal i dodajte ture, fotografije i dokumente. Odaberite lozinku za {e}.'],
  mailTo: ['Write an email', 'Napiši email'],
  m_applied: ['Application received', 'Prijava primljena'], m_docs: ['Documents missing', 'Nedostaju dokumenti'], m_approved: ['Approved', 'Odobren'], m_rejected: ['Not approved', 'Nije odobren'],
  m_tourLive: ['Tour is live', 'Tura objavljena'], m_tourBack: ['Tour needs changes', 'Tura treba izmjene'],
});

const MAIL = {
  applied: {
    en: ['Your application to Croatia Experiences', 'Hello {name},\n\nThank you for applying with {company}. Here is how to go live:\n\n1. Open your portal: {site}?p=login (use the password you chose, or "Forgot password?").\n2. Under "Tax and payout", save your legal name, OIB and IBAN.\n3. Under "Documents", upload your registration and your licence.\n4. Under "Tours", add your first tour with photos and a price, and press "Send for review".\n\nWe choose a limited number of experiences in each town and review every one ourselves, so not every tour is accepted. A complete profile with your own photos and documents is what gets a tour chosen. There is no joining fee. Our commission is {pct}% of a confirmed booking.\n\nIf anything is unclear, reply to this email.\n\nCroatia Experiences'],
    hr: ['Vaša prijava na Croatia Experiences', 'Poštovani {name},\n\nHvala na prijavi za {company}. Ovako dolazite do objave:\n\n1. Otvorite portal: {site}?p=login (lozinka koju ste odabrali, ili "Zaboravljena lozinka?").\n2. Pod "Porez i isplata" spremite pravni naziv, OIB i IBAN.\n3. Pod "Dokumenti" pošaljite izvod iz registra ili obrtnicu i licencu.\n4. Pod "Ture" dodajte prvu turu s fotografijama i cijenom i pritisnite "Pošalji na provjeru".\n\nU svakom mjestu biramo ograničen broj iskustava i svako pregledamo sami, pa ne prihvaćamo svaku turu. Potpun profil s vlastitim fotografijama i dokumentima je ono zbog čega tura bude odabrana. Nema upisnine. Naša provizija je {pct}% od potvrđene rezervacije.\n\nAko nešto nije jasno, odgovorite na ovaj email.\n\nCroatia Experiences'],
  },
  docs: {
    en: ['One more step before we can approve {company}', 'Hello {name},\n\nWe looked at your account and something is still missing before we can approve it:\n\n- registration document\n- licence or permit\n- tax and payout details (OIB and IBAN)\n\nPlease add what is missing in your portal: {site}?p=portal\n\nCroatia Experiences'],
    hr: ['Još jedan korak prije odobrenja za {company}', 'Poštovani {name},\n\nPregledali smo vaš račun i prije odobrenja još nešto nedostaje:\n\n- izvod iz registra ili obrtnica\n- licenca ili dozvola\n- porezni podaci i podaci za isplatu (OIB i IBAN)\n\nMolimo dodajte što nedostaje u portalu: {site}?p=portal\n\nCroatia Experiences'],
  },
  approved: {
    en: ['{company} is approved on Croatia Experiences', 'Hello {name},\n\nGood news: {company} is approved. We accept a limited number of suppliers in each town, and you are one of them. Tours you send for review can now go live, and booking requests will appear in your portal under "Bookings": {site}?p=portal\n\nFor each request you press Confirm or Decline. The guest\'s phone and email are shown once you confirm. You always see what you earn: the price minus our {pct}%.\n\nCroatia Experiences'],
    hr: ['{company} je odobren na Croatia Experiences', 'Poštovani {name},\n\nDobre vijesti: {company} je odobren. U svakom mjestu prihvaćamo ograničen broj suppliera i vi ste jedan od njih. Ture koje pošaljete na provjeru sada mogu biti objavljene, a upiti gostiju stižu u portal pod "Rezervacije": {site}?p=portal\n\nZa svaki upit pritisnete Potvrdi ili Odbij. Telefon i email gosta vidite nakon potvrde. Uvijek vidite koliko zarađujete: cijena minus naših {pct}%.\n\nCroatia Experiences'],
  },
  rejected: {
    en: ['About your application to Croatia Experiences', 'Hello {name},\n\nThank you for applying with {company}. We choose a limited number of experiences in each town, and at the moment we cannot approve the account, for this reason:\n\n[write the reason here]\n\nIf this changes, reply to this email and we will look again.\n\nCroatia Experiences'],
    hr: ['O vašoj prijavi na Croatia Experiences', 'Poštovani {name},\n\nHvala na prijavi za {company}. U svakom mjestu biramo ograničen broj iskustava i trenutno ne možemo odobriti račun, iz ovog razloga:\n\n[ovdje upišite razlog]\n\nAko se to promijeni, odgovorite na ovaj email i pogledat ćemo ponovno.\n\nCroatia Experiences'],
  },
  tourLive: {
    en: ['Your tour is live: {tour}', 'Hello,\n\n"{tour}" is now live on Croatia Experiences: {site}?tour={slug}\n\nIf you change the text, photos or price later, we check the tour again before the change is shown.\n\nCroatia Experiences'],
    hr: ['Vaša tura je objavljena: {tour}', 'Poštovani,\n\n"{tour}" je sada objavljena na Croatia Experiences: {site}?tour={slug}\n\nAko kasnije promijenite tekst, fotografije ili cijenu, turu ponovno provjerimo prije prikaza promjene.\n\nCroatia Experiences'],
  },
  tourBack: {
    en: ['Your tour needs a change: {tour}', 'Hello,\n\nWe looked at "{tour}" and it needs a change before we can publish it:\n\n{note}\n\nYou can edit it in your portal under "Tours" and send it for review again: {site}?p=portal&tab=tours\n\nCroatia Experiences'],
    hr: ['Vaša tura treba izmjenu: {tour}', 'Poštovani,\n\nPregledali smo "{tour}" i prije objave treba izmjenu:\n\n{note}\n\nMožete je urediti u portalu pod "Ture" i ponovno poslati na provjeru: {site}?p=portal&tab=tours\n\nCroatia Experiences'],
  },
};
const mailLink = (to, key, v = {}) => {
  const [s, b] = MAIL[key][LANG === 'hr' ? 'hr' : 'en'].map((x) => x.replace(/\{(\w+)\}/g, (_, n) => ({ site: location.origin + location.pathname, pct: CX.commission, ...v })[n] ?? ''));
  return `<a class="btn sm ghost" href="mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(b)}">${t('m_' + key)}</a>`;
};
const mailRow = (links) => `<p class="mails"><b>${t('mailTo')}:</b> ${links.join(' ')}</p>`;

// Admin lists: the same rows as before, with the e-mail buttons under each one
admin.apps = async () => (await api.get('supplier_applications?order=created_at.desc&limit=300')).map((a) => item(a.company, [`${a.contact_name}, ${a.phone}, ${a.email}`, `${cityOf(a.city).name}${a.website ? ', ' + a.website : ''}, ${when(a.created_at)}`, a.offer],
  chip(a.status) + (a.status === 'new' ? btn('app', 'markC', { id: a.id, v: 'contacted' }) : '') + (a.status !== 'closed' ? btn('app', 'close', { id: a.id, v: 'closed' }, 'sm ghost') : ''))
  .replace('</div><div class="act">', mailRow([mailLink(a.email, 'applied', { name: a.contact_name, company: a.company })]) + '</div><div class="act">'));
admin.suppliers = async () => {
  const [s, d] = await Promise.all([api.get('suppliers?order=created_at.desc&limit=300'), api.get('supplier_documents?limit=1000')]);
  return s.map((x) => item(x.company, [`${x.contact_name}, ${x.phone}, ${x.email}`, `${cityOf(x.city).name}${x.website ? ', ' + x.website : ''}`, x.about], chip(x.status) + (x.status !== 'approved' ? btn('sup', 'approve', { id: x.id, v: 'approved' }) : btn('sup', 'suspend', { id: x.id, v: 'suspended' }, 'sm ghost')) + (x.status === 'pending' ? btn('sup', 'reject', { id: x.id, v: 'rejected' }, 'sm ghost') : '')
    + btn('reveal', 'reveal', { id: x.id }, 'sm ghost') + d.filter((i) => i.supplier_id === x.id).map((i) => `<button class="link" data-c="openDoc" data-path="${esc(i.path)}">${t(i.kind)}</button>`).join(''))
    .replace('</div><div class="act">', mailRow(['docs', 'approved', 'rejected'].map((k) => mailLink(x.email, k, { name: x.contact_name, company: x.company }))) + '</div><div class="act">'));
};
admin.tours = async () => {
  const [l, s] = await Promise.all([api.get('tours?supplier_id=not.is.null&order=updated_at.desc&limit=300'), api.get('suppliers?select=id,email&limit=1000')]);
  const mail = Object.fromEntries(s.map((x) => [x.id, x.email]));
  return l.sort((a, b) => (b.status === 'pending') - (a.status === 'pending')).map((x) => `<article><div>${x.images.length ? `<div class="thumbs">${x.images.map((p) => img(p, '')).join('')}</div>` : ''}<h3>${esc(x.title)}</h3><p>${esc(x.supplier_name)}, ${esc(cityOf(x.city).name)}, ${price(x)}</p><p>${esc(x.description)}</p>
    ${mail[x.supplier_id] ? mailRow([mailLink(mail[x.supplier_id], 'tourLive', { tour: x.title, slug: x.slug }), mailLink(mail[x.supplier_id], 'tourBack', { tour: x.title, note: x.review_note || '[...]' })]) : ''}</div>
    <div class="act">${chip(x.status)}${x.status !== 'live' ? btn('tour', 'approve', { id: x.id, v: 'live' }) : ''}${['pending', 'live'].includes(x.status) ? `<label>${t('whyRej')}<input class="why"></label>${btn('tour', 'reject', { id: x.id, v: 'rejected' }, 'sm ghost')}` : ''}</div></article>`);
};

// Page for suppliers: add the list of what to prepare before the last buttons
const suppliersPage0 = pages.suppliers;
pages.suppliers = () => suppliersPage0().replace('<div class="wrap"><section>', `<div class="wrap"><section><h2>${t('selT')}</h2><p class="sel">${t('selL')}</p><ol class="steps">${[1, 2, 3].map((i) => `<li><h3>${t('sel' + i)}</h3><p>${t('sel' + i + 't')}</p></li>`).join('')}</ol></section><section>`).replace('<section class="safe">', `<section><h2>${t('prepT')}</h2><p>${t('prepL')}</p><ul class="prep">${[1, 2, 3, 4, 5, 6].map((i) => `<li>${t('prep' + i)}</li>`).join('')}</ul></section><section class="safe">`);

document.head.insertAdjacentHTML('beforeend', '<style>.mails{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px}.sel{max-width:68ch}.prep{padding-left:1.2em;max-width:68ch}.prep li{padding:4px 0}</style>');
