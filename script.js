const $ = s => document.querySelector(s);
const m = n => '$' + n.toLocaleString('en-US');
const E = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const HERO_IMG = 'https://images.unsplash.com/photo-1571984405176-5958bd9ac31d?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';

const DEST_IMGS = {
  Bali: 'https://images.pexels.com/photos/32719062/pexels-photo-32719062.jpeg?cs=srgb&dl=pexels-agus-jaya-2153430597-32719062.jpg&fm=jpg',
  Santorini: 'https://images.unsplash.com/photo-1785943013943-d05eb858c964?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  Tokyo: 'https://images.unsplash.com/photo-1782307873132-2c713c11c1a6?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  Maldives: 'https://so-hotels.com/wp-content/uploads/sites/19/2024/03/so-maldives-water-villas-intro-650x800-1.jpg'
};

const S = [
  {
    n: 'Seaside Paradise Villa',
    l: 'Seminyak, Bali',
    p: 145,
    r: 4.8,
    x: 30,
    y: 35,
    img: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/699658531.jpg?k=a83a308a341159f4038f0f45597b8a8c1011bcbe3878ba290515c0c7a8982b69&o=',
    gal: [
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/699658531.jpg?k=a83a308a341159f4038f0f45597b8a8c1011bcbe3878ba290515c0c7a8982b69&o=',
      'https://images.trvl-media.com/lodging/39000000/38110000/38105700/38105627/ee0cfa6c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
      'https://images.pexels.com/photos/32719062/pexels-photo-32719062.jpeg?cs=srgb&dl=pexels-agus-jaya-2153430597-32719062.jpg&fm=jpg',
      'https://images.trvl-media.com/lodging/7000000/6150000/6141600/6141502/961cfd8c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
      HERO_IMG
    ]
  },
  {
    n: 'Jungle Retreat Lodge',
    l: 'Ubud, Bali',
    p: 210,
    r: 4.9,
    x: 55,
    y: 20,
    img: 'https://images.trvl-media.com/lodging/7000000/6150000/6141600/6141502/961cfd8c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
    gal: [
      'https://images.trvl-media.com/lodging/7000000/6150000/6141600/6141502/961cfd8c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/699658531.jpg?k=a83a308a341159f4038f0f45597b8a8c1011bcbe3878ba290515c0c7a8982b69&o=',
      'https://images.pexels.com/photos/32719062/pexels-photo-32719062.jpeg?cs=srgb&dl=pexels-agus-jaya-2153430597-32719062.jpg&fm=jpg',
      HERO_IMG,
      'https://images.trvl-media.com/lodging/39000000/38110000/38105700/38105627/ee0cfa6c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill'
    ]
  },
  {
    n: 'Oceanfront Villa Seminyak',
    l: 'Seminyak, Bali',
    p: 420,
    r: 4.95,
    x: 25,
    y: 60,
    img: 'https://images.trvl-media.com/lodging/39000000/38110000/38105700/38105627/ee0cfa6c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
    gal: [
      'https://images.trvl-media.com/lodging/39000000/38110000/38105700/38105627/ee0cfa6c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
      HERO_IMG,
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/699658531.jpg?k=a83a308a341159f4038f0f45597b8a8c1011bcbe3878ba290515c0c7a8982b69&o=',
      'https://images.pexels.com/photos/32719062/pexels-photo-32719062.jpeg?cs=srgb&dl=pexels-agus-jaya-2153430597-32719062.jpg&fm=jpg',
      'https://images.trvl-media.com/lodging/7000000/6150000/6141600/6141502/961cfd8c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill'
    ]
  },
  {
    n: 'Royal Palm Resort',
    l: 'Nusa Dua, Bali',
    p: 320,
    r: 4.7,
    x: 62,
    y: 72,
    img: 'https://images.pexels.com/photos/32719062/pexels-photo-32719062.jpeg?cs=srgb&dl=pexels-agus-jaya-2153430597-32719062.jpg&fm=jpg',
    gal: [
      'https://images.pexels.com/photos/32719062/pexels-photo-32719062.jpeg?cs=srgb&dl=pexels-agus-jaya-2153430597-32719062.jpg&fm=jpg',
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/699658531.jpg?k=a83a308a341159f4038f0f45597b8a8c1011bcbe3878ba290515c0c7a8982b69&o=',
      HERO_IMG,
      'https://images.trvl-media.com/lodging/39000000/38110000/38105700/38105627/ee0cfa6c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
      'https://images.trvl-media.com/lodging/7000000/6150000/6141600/6141502/961cfd8c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill'
    ]
  },
  {
    n: 'Caldera Cliff Cave Suite',
    l: 'Oia, Santorini',
    p: 290,
    r: 4.9,
    x: 38,
    y: 34,
    img: 'https://santorinidave.com/wp-content/uploads/2025/09/me-at-the-katikies-infinity-pool.jpeg',
    gal: [
      'https://santorinidave.com/wp-content/uploads/2025/09/me-at-the-katikies-infinity-pool.jpeg',
      DEST_IMGS.Santorini,
      HERO_IMG,
      'https://images.trvl-media.com/lodging/39000000/38110000/38105700/38105627/ee0cfa6c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/699658531.jpg?k=a83a308a341159f4038f0f45597b8a8c1011bcbe3878ba290515c0c7a8982b69&o='
    ]
  },
  {
    n: 'Aegean Sunset Horizon Villa',
    l: 'Fira, Santorini',
    p: 360,
    r: 4.85,
    x: 64,
    y: 62,
    img: DEST_IMGS.Santorini,
    gal: [
      DEST_IMGS.Santorini,
      'https://santorinidave.com/wp-content/uploads/2025/09/me-at-the-katikies-infinity-pool.jpeg',
      'https://images.trvl-media.com/lodging/39000000/38110000/38105700/38105627/ee0cfa6c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
      HERO_IMG,
      'https://images.pexels.com/photos/32719062/pexels-photo-32719062.jpeg?cs=srgb&dl=pexels-agus-jaya-2153430597-32719062.jpg&fm=jpg'
    ]
  },
  {
    n: 'Shinjuku Sky Tower Hotel',
    l: 'Shinjuku, Tokyo',
    p: 240,
    r: 4.8,
    x: 48,
    y: 42,
    img: 'https://ak-d.tripcdn.com/images/1mi1p224x9ax5vn8bFAA2.jpg?proc=source/trip',
    gal: [
      'https://ak-d.tripcdn.com/images/1mi1p224x9ax5vn8bFAA2.jpg?proc=source/trip',
      DEST_IMGS.Tokyo,
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/699658531.jpg?k=a83a308a341159f4038f0f45597b8a8c1011bcbe3878ba290515c0c7a8982b69&o=',
      'https://images.trvl-media.com/lodging/7000000/6150000/6141600/6141502/961cfd8c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
      HERO_IMG
    ]
  },
  {
    n: 'Ginza Neon Panorama Suite',
    l: 'Ginza, Tokyo',
    p: 275,
    r: 4.75,
    x: 68,
    y: 66,
    img: DEST_IMGS.Tokyo,
    gal: [
      DEST_IMGS.Tokyo,
      'https://ak-d.tripcdn.com/images/1mi1p224x9ax5vn8bFAA2.jpg?proc=source/trip',
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/699658531.jpg?k=a83a308a341159f4038f0f45597b8a8c1011bcbe3878ba290515c0c7a8982b69&o=',
      HERO_IMG,
      'https://images.pexels.com/photos/32719062/pexels-photo-32719062.jpeg?cs=srgb&dl=pexels-agus-jaya-2153430597-32719062.jpg&fm=jpg'
    ]
  },
  {
    n: 'Emerald Lagoon Water Villa',
    l: 'Baa Atoll, Maldives',
    p: 480,
    r: 4.95,
    x: 42,
    y: 48,
    img: 'https://www.joali.com/media/bxxhqlqe/joali_sunsetluxuryvilla_18_2000.jpg?format=webp&v=1698418377',
    gal: [
      'https://www.joali.com/media/bxxhqlqe/joali_sunsetluxuryvilla_18_2000.jpg?format=webp&v=1698418377',
      DEST_IMGS.Maldives,
      HERO_IMG,
      'https://images.trvl-media.com/lodging/39000000/38110000/38105700/38105627/ee0cfa6c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
      'https://images.pexels.com/photos/32719062/pexels-photo-32719062.jpeg?cs=srgb&dl=pexels-agus-jaya-2153430597-32719062.jpg&fm=jpg'
    ]
  },
  {
    n: 'Coral Reef Overwater Bungalow',
    l: 'North Male, Maldives',
    p: 390,
    r: 4.9,
    x: 60,
    y: 70,
    img: DEST_IMGS.Maldives,
    gal: [
      DEST_IMGS.Maldives,
      'https://www.joali.com/media/bxxhqlqe/joali_sunsetluxuryvilla_18_2000.jpg?format=webp&v=1698418377',
      HERO_IMG,
      'https://images.pexels.com/photos/32719062/pexels-photo-32719062.jpeg?cs=srgb&dl=pexels-agus-jaya-2153430597-32719062.jpg&fm=jpg',
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/699658531.jpg?k=a83a308a341159f4038f0f45597b8a8c1011bcbe3878ba290515c0c7a8982b69&o='
    ]
  }
];

/* Experiences Data */
const EXP = [
  {
    n: 'Mount Batur Sunrise Volcano Trek',
    l: 'Kintamani, Bali',
    cat: 'Adventure',
    dur: '6 hours',
    p: 55,
    r: 4.9,
    img: 'https://mytravelindonesia.com/Media/mytravel/images/Adventure-content-4.jpg'
  },
  {
    n: 'Traditional Balinese Market & Cooking Class',
    l: 'Ubud, Bali',
    cat: 'Culinary',
    dur: '4 hours',
    p: 48,
    r: 4.95,
    img: 'https://balistarisland.com/wp-content/uploads/2026/10/bali-cooking-class-1.webp'
  },
  {
    n: 'Nusa Penida Coral Reef Snorkeling Safari',
    l: 'Nusa Penida, Bali',
    cat: 'Water',
    dur: '7 hours',
    p: 75,
    r: 4.85,
    img: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80'
  },
  {
    n: 'Jungle Flower Bath & Holistic Spa Ritual',
    l: 'Ubud, Bali',
    cat: 'Wellness',
    dur: '2.5 hours',
    p: 90,
    r: 4.9,
    img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80'
  },
  {
    n: 'Uluwatu Sunset Cliff & Kecak Dance Tour',
    l: 'Uluwatu, Bali',
    cat: 'Adventure',
    dur: '5 hours',
    p: 42,
    r: 4.75,
    img: HERO_IMG
  },
  {
    n: 'Private Seminyak Sunset Yacht Cruise',
    l: 'Seminyak, Bali',
    cat: 'Water',
    dur: '3 hours',
    p: 130,
    r: 4.88,
    img: 'https://images.pexels.com/photos/32719062/pexels-photo-32719062.jpeg?cs=srgb&dl=pexels-agus-jaya-2153430597-32719062.jpg&fm=jpg'
  }
];

/* Deals Data */
const DEALS = [
  { s: 2, tag: '25% OFF', code: 'OCEAN25', oldP: 420, newP: 315, desc: 'Complimentary airport pickup & daily floating breakfast included.' },
  { s: 4, tag: '20% OFF', code: 'SANTORINI20', oldP: 290, newP: 232, desc: 'Caldera infinity pool access and private sunset terrace in Oia.' },
  { s: 8, tag: 'SAVE $50', code: 'STAY50', oldP: 480, newP: 430, desc: 'Overwater villa escape with coral reef snorkel gear included.' }
];

/* Promo Code Rules */
const PROMOS = {
  OCEAN25: { type: 'pct', val: 0.25, label: '25% off stay' },
  SANTORINI20: { type: 'pct', val: 0.20, label: '20% off stay' },
  UBUD20: { type: 'pct', val: 0.20, label: '20% off stay' },
  CLIFF45: { type: 'flat', val: 45, label: '$45 off' },
  STAY50: { type: 'flat', val: 50, label: '$50 off' }
};

/* Help Center FAQs */
const FAQS = [
  { cat: 'Bookings', q: 'How do I modify or cancel my reservation?', a: 'Go to your Profile page under Bookings. Most stays offer free cancellation up to 5 days before check-in with an instant refund to your original payment method.' },
  { cat: 'Payments', q: 'When will my card be charged?', a: 'Your card is authorized and charged once you click "Pay and confirm" at checkout. You will immediately receive a booking reference code.' },
  { cat: 'Payments', q: 'How do I apply a promo code from the Deals section?', a: 'Copy any promo code on the Deals page and enter it in the Promo Code box on the Checkout page to discount your total right away.' },
  { cat: 'Stays', q: 'What are standard check-in and check-out times?', a: 'Standard check-in starts at 2:00 PM and check-out is by 11:00 AM. Early check-in can be requested directly with your host 24 hours prior.' },
  { cat: 'Safety', q: 'Are all villas and hosts verified?', a: 'Yes. Every StayVista property undergoes an in-person inspection for cleanliness, Wi-Fi reliability, and safety compliance before listing.' }
];

const saved = (() => {
  try { return JSON.parse(sessionStorage.getItem('sv_state') || '{}'); }
  catch { return {}; }
})();

let u = saved.u || 0,
    nm = saved.nm || 'Alex Johnson',
    em = saved.em || 'alex.johnson@example.com',
    id = saved.id ?? 2,
    sv = new Set(saved.sv || []),
    bk = saved.bk || [],
    q = saved.q || '',
    mx = saved.mx || 500,
    rt = saved.rt || 0,
    so = saved.so || 'rec',
    ci = saved.ci || '2026-12-18',
    co = saved.co || '2026-12-21',
    g = saved.g || 2,
    ref = saved.ref || '',
    returnTo = saved.returnTo || '';

let expCat = 'All', expBooked = null, helpQ = '', helpSent = false, copiedCode = '';
let promoCode = saved.promoCode || '', promoMsg = '', promoErr = '';

const saveState = () => {
  try {
    sessionStorage.setItem('sv_state', JSON.stringify({
      u, nm, em, id, sv: [...sv], bk, q, mx, rt, so, ci, co, g, ref, returnTo, promoCode
    }));
  } catch {}
};

const im = s => `background-image:url('${E(s.img)}')`;
const nt = () => Math.max(1, Math.round((new Date(co) - new Date(ci)) / 864e5) || 1);
const fix = () => {
  if (!(new Date(co) > new Date(ci))) {
    const d = new Date(ci);
    d.setDate(d.getDate() + 1);
    co = d.toISOString().slice(0, 10);
  }
  saveState();
};

const discountAmt = (a, code) => {
  const p = PROMOS[(code || '').toUpperCase()];
  if (!p) return 0;
  const raw = p.type === 'pct' ? Math.round(a * p.val) : p.val;
  return Math.min(a, raw);
};

const cost = s => {
  const a = s.p * nt();
  const d = discountAmt(a, promoCode);
  const sub = Math.max(0, a - d);
  const f = Math.round(sub * .12);
  return { a, d, c: 60, f, t: sub + 60 + f };
};

const ini = () => nm.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
const go = i => { id = i; saveState(); location.hash = 'stay'; };
const hrt = (i, b) => { event.stopPropagation(); sv.has(i) ? sv.delete(i) : sv.add(i); b.classList.toggle('on'); saveState(); };

const startAuth = mode => {
  const cur = location.hash.slice(1) || 'home';
  if (cur !== 'login' && cur !== 'signup') {
    returnTo = cur;
  }
  saveState();
  location.hash = mode;
};

/* Commit Home search form cleanly and navigate to #search */
const submitHomeSearch = form => {
  q = form.q.value.trim();
  ci = form.a.value || ci;
  co = form.b.value || co;
  g = +form.g.value || 2;
  fix();
  saveState();
  if (location.hash === '#search') {
    render();
  } else {
    location.hash = 'search';
  }
};

const nav = a => `<header class="hd"><div class="w"><a class="lg" href="#home">◆ StayVista</a><nav>${[
  ['Stays', 'search'],
  ['Experiences', 'experiences'],
  ['Deals', 'deals'],
  ['Help', 'help']
].map(([t, h]) => `<a href="#${h}"${a == h ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>${u ? `<a class="av" href="#profile" aria-label="Profile">${ini()}</a>` : `<a class="btn o" href="#login" onclick="event.preventDefault();startAuth('login')">Log in</a><a class="btn" href="#signup" onclick="event.preventDefault();startAuth('signup')">Sign up</a>`}</div></header>`;

const foot = `<footer class="ft"><div class="w fg"><div><b>◆ StayVista</b><small>Book unique hotels, villas and resorts worldwide.</small></div>${[
  ['Explore', ['Stays', 'search'], ['Experiences', 'experiences'], ['Deals', 'deals']],
  ['Support', ['Help center', 'help'], ['Cancellation policy', 'help'], ['Safety & trust', 'help']],
  ['Account', ['Log in', 'login'], ['Sign up', 'signup'], ['My bookings', 'profile']]
].map(c => `<div><b>${c[0]}</b>${c.slice(1).map(([label, route]) => `<a href="#${route}">${label}</a>`).join('')}</div>`).join('')}</div><div class="w"><small>© 2026 StayVista. All rights reserved.</small></div></footer>`;

const card = i => {
  const s = S[i];
  return `<article class="card" onclick="go(${i})"><div class="im" style="${im(s)}"></div><button class="hr${sv.has(i) ? ' on' : ''}" aria-label="Save ${s.n}" onclick="hrt(${i},this)">♥</button><div class="cb"><small>${s.l}</small><h3><a href="#stay" onclick="id=${i};saveState()">${s.n}</a></h3><div class="row"><span>★ ${s.r}</span><span><b>${m(s.p)}</b> / night</span></div></div></article>`;
};

const fld = (n, l, t, v, ac, ph) => `<label class="fd">${l}<input name="${n}" type="${t}" value="${E(v)}" autocomplete="${ac}" placeholder="${ph || ''}" aria-describedby="er-${n}"><span class="er" id="er-${n}"></span></label>`;

const sbar = () => `<form class="sb" onsubmit="event.preventDefault();submitHomeSearch(this)">
  <label>Where<input name="q" placeholder="Bali, Santorini, Tokyo, Maldives" value="${E(q)}"></label>
  <label>Check-in<input type="date" name="a" min="2026-12-08" value="${ci}"></label>
  <label>Check-out<input type="date" name="b" value="${co}"></label>
  <label>Guests<select name="g">${[1, 2, 3, 4, 5, 6].map(n => `<option${n == g ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
  <button class="btn">Search stays</button>
</form>`;

const home = () => nav('home') + `<section class="hero"><div class="w"><h1>Find your perfect vacation stay</h1><p>Discover handpicked hotels, villas and unique stays at the best prices.</p>${sbar()}</div></section><main class="w"><h2>Popular destinations</h2><div class="g4">${['Bali', 'Santorini', 'Tokyo', 'Maldives'].map(d => `<a class="dest" href="#search" onclick="q='${d}';saveState()" style="background-image:url('${DEST_IMGS[d]}')"><b>${d}</b></a>`).join('')}</div><h2>Trending stays</h2><div class="g3">${[2, 4, 8].map(card).join('')}</div></main>` + foot;

/* Filter stays strictly by the entered location query q, max price mx, and minimum rating rt */
const flt = () => {
  const term = q.trim().toLowerCase();
  return S.map((s, i) => i).filter(i => {
    const s = S[i];
    const matchesPlace = !term || s.l.toLowerCase().includes(term) || s.n.toLowerCase().includes(term);
    return matchesPlace && s.p <= mx && s.r >= rt;
  }).sort((a, b) => so == 'p' ? S[a].p - S[b].p : so == 'r' ? S[b].r - S[a].r : a - b);
};

const res = () => {
  const f = flt();
  const placeLabel = q.trim() ? ` in <b>${E(q.trim())}</b>` : '';
  return `<div class="row" style="margin-bottom:4px"><p aria-live="polite" style="margin:0"><b>${f.length}</b> stays${placeLabel} · ${ci} to ${co} (${nt()} nights) · ${g} guests</p>${q.trim() ? `<button type="button" class="btn o sm" onclick="q='';saveState();render(1)">Show all places</button>` : ''}</div>` +
    (f.length
      ? `<div class="g2">${f.map(card).join('')}</div>`
      : `<div class="empty"><h3>No stays found for “${E(q.trim())}”</h3><p class="mu">Try searching Bali, Santorini, Tokyo, or Maldives, or adjust your price/rating filters.</p><button class="btn" onclick="q='';mx=500;rt=0;saveState();render(1)">Show all stays</button></div>`);
};

const pins = () => flt().map(i => `<button class="pin" style="left:${S[i].x}%;top:${S[i].y}%" onclick="go(${i})" aria-label="${S[i].n}, ${m(S[i].p)} per night">${m(S[i].p)}</button>`).join('');

const upd = () => { saveState(); $('#res').innerHTML = res(); $('#map').innerHTML = pins(); };

const search = () => nav('search') + `<main class="w"><div class="fl">
  <label>Destination<input id="fl-q" type="text" placeholder="Where to?" value="${E(q)}" oninput="q=this.value;upd()"></label>
  <label>Check-in<input type="date" min="2026-12-08" value="${ci}" onchange="ci=this.value||ci;fix();render(1)"></label>
  <label>Check-out<input type="date" value="${co}" onchange="co=this.value||co;fix();render(1)"></label>
  <label>Guests<select onchange="g=+this.value;upd()">${[1, 2, 3, 4, 5, 6].map(n => `<option${n == g ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
  <label>Max price <b id="pv">${m(mx)}</b><input type="range" min="100" max="500" step="5" value="${mx}" oninput="mx=+this.value;$('#pv').textContent=m(mx);upd()"></label>
  <div><div class="mu" style="font-size:14px;font-weight:500">Rating</div><div class="ch">${[[0, 'Any'], [4.5, '4.5+'], [4.8, '4.8+']].map(([v, t]) => `<button class="chip${rt == v ? ' on' : ''}" aria-pressed="${rt == v}" onclick="rt=${v};saveState();render(1)">${t}</button>`).join('')}</div></div>
  <label>Sort by<select onchange="so=this.value;upd()">${[['rec', 'Recommended'], ['p', 'Price: low to high'], ['r', 'Top rated']].map(([v, t]) => `<option value="${v}"${so == v ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
</div><div class="sl"><div id="res">${res()}</div><div class="mapw"><div class="map" id="map">${pins()}</div></div></div></main>` + foot;

/* EXPERIENCES PAGE */
const experiences = () => {
  const list = EXP.filter(x => expCat === 'All' || x.cat === expCat);
  return nav('experiences') +
    `<section class="subhero"><div class="w"><h1>Unforgettable local experiences</h1><p>Book guided volcano treks, cooking classes, reef dives, and spa rituals led by trusted locals.</p></div></section>` +
    `<main class="w">` +
    (expBooked ? `<div class="okban" style="margin-top:20px">✓ Spot reserved for <b>${E(expBooked.n)}</b> (${g} guests · ${m(expBooked.p * g)}). Our local concierge will confirm pickup details via email.</div>` : '') +
    `<div class="fl"><div class="ch">${['All', 'Adventure', 'Culinary', 'Water', 'Wellness'].map(c => `<button class="chip${expCat === c ? ' on' : ''}" onclick="expCat='${c}';render(1)">${c}</button>`).join('')}</div></div>` +
    `<div class="g3">${list.map(x => `
      <article class="card">
        <div class="im" style="background-image:url('${E(x.img)}')"></div>
        <span class="badge" style="background:var(--n)">${x.cat}</span>
        <div class="cb">
          <small>${x.l} · ${x.dur}</small>
          <h3>${x.n}</h3>
          <div class="row" style="margin-top:10px">
            <span>★ ${x.r}</span>
            <span><b>${m(x.p)}</b> / person</span>
          </div>
          <button class="btn f sm" onclick="expBooked=EXP[${EXP.indexOf(x)}];render()">Book experience</button>
        </div>
      </article>`).join('')}</div>` +
    `</main>` + foot;
};

/* DEALS PAGE */
const copyDeal = code => {
  copiedCode = code;
  promoCode = code;
  saveState();
  if (navigator.clipboard) navigator.clipboard.writeText(code).catch(() => {});
  render(1);
};

const deals = () => nav('deals') +
  `<section class="subhero"><div class="w"><h1>Seasonal deals &amp; member offers</h1><p>Save up to 25% on handpicked villas, cliffside suites, water bungalows, and extended stays.</p></div></section>` +
  `<main class="w">` +
  `<div class="box" style="margin-top:24px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px">` +
  `<div><h2 style="margin:0 0 4px">Holiday Flash Sale: Extra $50 Off Any Stay</h2><p class="mu" style="margin:0">Use code STAY50 at checkout on any villa or resort booking.</p></div>` +
  `<button class="btn" onclick="copyDeal('STAY50')">${copiedCode === 'STAY50' ? '✓ Copied STAY50' : 'Copy code: STAY50'}</button>` +
  `</div>` +
  `<h2>Limited-time stay deals</h2>` +
  `<div class="g3">${DEALS.map(d => {
    const s = S[d.s];
    return `<article class="card">
      <div class="im" style="${im(s)}" onclick="go(${d.s})"></div>
      <span class="badge">${d.tag}</span>
      <div class="cb">
        <small>${s.l} · ★ ${s.r}</small>
        <h3><a href="#stay" onclick="id=${d.s};saveState()">${s.n}</a></h3>
        <p class="mu" style="font-size:13px;margin:6px 0">${d.desc}</p>
        <div class="row">
          <span><span class="strike">${m(d.oldP)}</span><b>${m(d.newP)}</b> / night</span>
          <a class="lk" href="#stay" onclick="id=${d.s};saveState()">View stay →</a>
        </div>
        <div class="codebox">
          <code>${d.code}</code>
          <button class="btn o sm" onclick="copyDeal('${d.code}')">${copiedCode === d.code ? 'Copied!' : 'Copy code'}</button>
        </div>
      </div>
    </article>`;
  }).join('')}</div>` +
  `</main>` + foot;

/* HELP CENTER PAGE */
const helpSubmit = e => {
  e.preventDefault();
  if (e.target.msg.value.trim().length < 5) return;
  helpSent = true;
  render(1);
};

const help = () => {
  const filteredFaqs = FAQS.filter(f => (f.q + f.a + f.cat).toLowerCase().includes(helpQ.toLowerCase()));
  return nav('help') +
    `<section class="subhero"><div class="w"><h1>How can we help?</h1><p>Search common questions about bookings, cancellations, payments, and villa check-ins.</p></div></section>` +
    `<main class="w">` +
    `<div class="fl"><label style="flex:1;max-width:480px">Search help articles<input type="text" placeholder="Try 'cancellation', 'check-in', or 'promo'..." value="${E(helpQ)}" oninput="helpQ=this.value;render(1)"></label></div>` +
    `<div class="dg">` +
    `<div><h2>Frequently asked questions</h2>` +
    (filteredFaqs.length ? filteredFaqs.map(f => `<details class="faq"><summary>${f.q}</summary><p>${f.a}</p></details>`).join('') : `<p class="mu">No matching articles found. Try a different keyword or send us a message on the right.</p>`) +
    `</div>` +
    `<aside class="bcard"><h3 style="margin-bottom:6px">24/7 Guest Support</h3><p class="mu" style="font-size:13px;margin-top:0">Need urgent help with an active trip? Average response time is under 10 minutes.</p>` +
    (helpSent ? `<div class="okban">✓ Message sent! Our support team will reply to your email shortly.</div>` : '') +
    `<form onsubmit="helpSubmit(event)">` +
    `<label class="fd">Topic<select name="topic"><option>Modify or cancel booking</option><option>Payment &amp; promo codes</option><option>Host &amp; check-in issue</option><option>Other inquiry</option></select></label>` +
    `<label class="fd">Message<textarea name="msg" rows="4" required placeholder="Describe how we can assist you..."></textarea></label>` +
    `<button class="btn f">Send message</button>` +
    `</form></aside>` +
    `</div></main>` + foot;
};

const tots = () => {
  const s = S[id], c = cost(s);
  return `<div class="row"><span>${m(s.p)} × ${nt()} nights</span><span>${m(c.a)}</span></div>` +
    (c.d > 0 ? `<div class="row" style="color:var(--ok)"><span>Promo (${E(promoCode)})</span><span>−${m(c.d)}</span></div>` : '') +
    `<div class="row"><span>Cleaning fee</span><span>${m(c.c)}</span></div>` +
    `<div class="row"><span>Service fee</span><span>${m(c.f)}</span></div>` +
    `<div class="row tt"><b>Total</b><b>${m(c.t)}</b></div>`;
};

const applyPromo = () => {
  const input = $('#promo-in');
  const code = (input ? input.value : promoCode).trim().toUpperCase();
  promoErr = '';
  promoMsg = '';
  if (!code) {
    promoCode = '';
    saveState();
    $('#tot').innerHTML = tots();
    $('#promo-fb').innerHTML = '';
    if ($('#pb')) $('#pb').textContent = `Pay ${m(cost(S[id]).t)} and confirm`;
    return;
  }
  if (!PROMOS[code]) {
    promoCode = '';
    saveState();
    promoErr = 'Invalid promo code. Try OCEAN25, SANTORINI20, CLIFF45, or STAY50.';
    $('#tot').innerHTML = tots();
    $('#promo-fb').innerHTML = `<div class="er" style="margin-top:6px">${E(promoErr)}</div>`;
    if ($('#pb')) $('#pb').textContent = `Pay ${m(cost(S[id]).t)} and confirm`;
    return;
  }
  promoCode = code;
  saveState();
  promoMsg = `Applied ${code} (${PROMOS[code].label}).`;
  $('#tot').innerHTML = tots();
  $('#promo-fb').innerHTML = `<div style="color:var(--ok);font-size:13px;font-weight:600;margin-top:6px">✓ ${E(promoMsg)}</div>`;
  if ($('#pb')) $('#pb').textContent = `Pay ${m(cost(S[id]).t)} and confirm`;
};

const chg = () => {
  ci = $('#ci').value || ci;
  co = $('#co').value || co;
  fix();
  $('#ci').value = ci;
  $('#co').value = co;
  $('#tot').innerHTML = tots();
};

const stay = () => {
  const s = S[id];
  return nav('search') + `<main class="w"><p><a class="lk" href="#search">← Back to results</a></p><div class="gal">${s.gal.map(u => `<div style="background-image:url('${E(u)}')"></div>`).join('')}</div><div class="dg"><div><h1>${s.n}</h1><p class="mu">★ ${s.r} · 132 verified reviews · ${s.l}</p><h2>Amenities</h2><ul class="am">${['Private infinity pool', 'Fully equipped kitchen', 'High-speed Wi-Fi', 'Dedicated workspace', 'Air conditioning', 'Free parking'].map(a => `<li>✓ ${a}</li>`).join('')}</ul><h2>About this stay</h2><p>Perched above the coast, this stay pairs open-air living spaces with a private pool and a dedicated workspace. Daily housekeeping and a local host are included.</p><h2>Good to know</h2><div class="g2"><div class="box"><h3>Cancellation policy</h3><p class="mu">Free cancellation until 5 days before check-in. After that, the first night is non-refundable.</p></div><div class="box"><h3>House rules</h3><p class="mu">Check-in after 2:00 PM, check-out by 11:00 AM. No parties or events. No smoking indoors.</p></div></div><h2>Location</h2><div class="map" style="height:200px"><button class="pin" style="left:50%;top:50%">${s.l}</button></div><h2>Guest reviews</h2><div class="row"><b style="font-size:28px">${s.r}</b><span class="mu">132 reviews</span></div>${[['Cleanliness', 98], ['Communication', 100], ['Location', 96], ['Value', 94]].map(([k, v]) => `<div class="row"><span style="width:120px">${k}</span><div class="bar"><i style="width:${v}%"></i></div><span>${(v / 20).toFixed(1)}</span></div>`).join('')}<div class="box"><b>Maria · November 2026</b><p class="mu">Beautiful villa and a very helpful host. The pool was the highlight of our trip.</p></div></div><aside class="bcard"><div class="row"><h2 style="margin:0">${m(s.p)} <small>/ night</small></h2></div><div class="g2f"><label class="fd">Check-in<input id="ci" type="date" min="2026-12-08" value="${ci}" onchange="chg()"></label><label class="fd">Check-out<input id="co" type="date" value="${co}" onchange="chg()"></label></div><label class="fd">Guests<select onchange="g=+this.value;saveState()">${[1, 2, 3, 4, 5, 6].map(n => `<option${n == g ? ' selected' : ''}>${n}</option>`).join('')}</select></label><div id="tot">${tots()}</div><a class="btn f" href="#checkout">Reserve</a><p class="mu" style="text-align:center;margin:8px 0 0">You won’t be charged yet</p></aside></div></main>` + foot;
};

const chk = () => {
  const s = S[id], c = cost(s);
  return `<header class="hd"><div class="w"><a class="lg" href="#home">◆ StayVista</a><span class="mu" style="margin-left:auto">🔒 Secure checkout</span></div></header><main class="w ck"><div><ol class="steps"><li>✓ Select stay</li><li>✓ Guest details</li><li class="on">3 Payment</li></ol><form novalidate onsubmit="pay(event)"><div id="pe" class="ban" role="alert" hidden></div><section class="box"><h2 style="margin-top:0">Guest details</h2><div class="g2f">${fld('n', 'Full name', 'text', u ? nm : '', 'name')}${fld('e', 'Email', 'email', u ? em : '', 'email')}</div></section><section class="box"><h2 style="margin-top:0">Promo code</h2><div class="row" style="gap:10px"><input id="promo-in" type="text" value="${E(promoCode)}" placeholder="Enter OCEAN25, SANTORINI20, CLIFF45, or STAY50" style="flex:1;padding:10px 12px;border:1px solid var(--b);border-radius:10px;background:var(--s)"><button type="button" class="btn o" onclick="applyPromo()">Apply</button></div><div id="promo-fb">${promoCode && PROMOS[promoCode] ? `<div style="color:var(--ok);font-size:13px;font-weight:600;margin-top:6px">✓ Applied ${E(promoCode)} (${PROMOS[promoCode].label}).</div>` : ''}</div></section><section class="box"><h2 style="margin-top:0">Payment</h2>${fld('c', 'Card number', 'text', '', 'cc-number', '1234 5678 9012 3456')}<div class="g2f">${fld('x', 'Expiry (MM/YY)', 'text', '', 'cc-exp', '08/28')}${fld('v', 'CVC', 'text', '', 'cc-csc', '123')}</div><small>Demo only: a card number ending in 0000 simulates a declined payment.</small></section><button class="btn f" id="pb">Pay ${m(c.t)} and confirm</button><p class="mu">Payments are encrypted. Free cancellation until 5 days before check-in.</p></form></div><aside class="bcard"><div class="im" style="${im(s)};border-radius:10px;height:110px;margin-bottom:12px"></div><h3>${s.n}</h3><p class="mu">${ci} to ${co} · ${g} guests</p><div id="tot">${tots()}</div></aside></main>`;
};

const pay = e => {
  e.preventDefault();
  const f = e.target, v = n => f[n].value.trim(), er = {}, cc = v('c').replace(/\s/g, '');
  if (v('n').length < 2) er.n = 'Enter the guest’s full name.';
  if (!/^\S+@\S+\.\S+$/.test(v('e'))) er.e = 'Enter a valid email address.';
  if (!/^\d{16}$/.test(cc)) er.c = 'Enter the 16 digits on your card.';
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(v('x'))) er.x = 'Use the format MM/YY.';
  if (!/^\d{3,4}$/.test(v('v'))) er.v = 'Enter 3 or 4 digits.';
  ['n', 'e', 'c', 'x', 'v'].forEach(k => $('#er-' + k).textContent = er[k] || '');
  const b = $('#pe');
  b.hidden = true;
  const ks = Object.keys(er);
  if (ks.length) { f[ks[0]].focus(); return; }
  if (cc.endsWith('0000')) {
    b.textContent = 'Your payment was declined. Try another card or contact your bank.';
    b.hidden = false;
    return;
  }
  const pb = $('#pb');
  pb.disabled = true;
  pb.textContent = 'Processing…';
  setTimeout(() => {
    ref = 'SV-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    bk.unshift({ s: id, ref, ci, co, t: cost(S[id]).t });
    saveState();
    location.hash = 'confirmed';
  }, 900);
};

const conf = () => {
  if (!ref) { location.hash = 'home'; return ''; }
  const s = S[id];
  return nav('') + `<main class="w cf"><div class="ok">✓</div><h1>Booking confirmed</h1><p class="mu">We’ve emailed your details. Reference <b>${ref}</b></p><div class="box"><h3>${s.n}</h3><p class="mu">${s.l}</p><div class="row"><span>Check-in</span><b>${bk[0].ci}</b></div><div class="row"><span>Check-out</span><b>${bk[0].co}</b></div><div class="row tt"><b>Total paid</b><b>${m(bk[0].t)}</b></div></div><a class="btn" href="#profile">View my bookings</a> <a class="btn o" href="#home">Back to home</a></main>` + foot;
};

const auth = md => {
  const s = md == 'signup';
  return nav('') + `<main class="w au"><div class="ap"><h2 style="margin-top:0">Unlock member rates</h2><p>Up to 20% off hotels and villas, free cancellation on flexible stays and 2× points on every trip.</p><blockquote>“StayVista unlocked member rates that saved us $2,295 on our Maldives vacation.”<br><small>Sarah &amp; David Miller</small></blockquote><p><b>2M+</b> guests · <b>120+</b> countries · <b>4.9/5</b> rating</p></div><form class="box" novalidate onsubmit="sub(event,${s})"><h1 style="margin-top:0">${s ? 'Create your account' : 'Welcome back'}</h1>${s ? fld('n', 'Full name', 'text', '', 'name') : ''}${fld('e', 'Email address', 'email', '', 'email')}<label class="fd">Password<input name="p" type="password" autocomplete="${s ? 'new-password' : 'current-password'}" aria-describedby="er-p"><span class="er" id="er-p"></span></label>${s ? '<small>Use at least 8 characters.</small>' : ''}<button class="btn f">${s ? 'Create account' : 'Log in'}</button><p class="mu">${s ? 'Already a member? <a class="lk" href="#login">Log in</a>' : 'New here? <a class="lk" href="#signup">Create an account</a>'}</p></form></main>` + foot;
};

const sub = (e, s) => {
  e.preventDefault();
  const f = e.target, er = {};
  if (s && f.n.value.trim().length < 2) er.n = 'Enter your full name.';
  if (!/^\S+@\S+\.\S+$/.test(f.e.value)) er.e = 'Enter a valid email address.';
  if (f.p.value.length < 8) er.p = 'Password must be at least 8 characters.';
  ['n', 'e', 'p'].forEach(k => { const x = $('#er-' + k); if (x) x.textContent = er[k] || ''; });
  const ks = Object.keys(er);
  if (ks.length) { f[ks[0]].focus(); return; }
  u = 1;
  em = f.e.value.trim();
  if (s) nm = f.n.value.trim();
  const dest = (returnTo && returnTo !== 'home') ? returnTo : (q ? 'search' : 'profile');
  returnTo = '';
  saveState();
  location.hash = dest;
};

const prof = () => {
  if (!u) { startAuth('login'); return ''; }
  const all = bk.concat([{ s: 2, ref: 'SV-7K2M9Q', ci: '2026-10-14', co: '2026-10-18', t: 2295 }]);
  return nav('') + `<main class="w"><div class="box ph"><div class="avl">${ini()}</div><div><h1 style="margin:0">${E(nm)}</h1><p class="mu" style="margin:0">Member since Oct 2023 · 24 nights stayed · 12,450 points</p></div><button class="btn o" style="margin-left:auto" onclick="u=0;saveState();location.hash='home'">Log out</button></div><div class="g2"><section><h2>Personal details</h2><form class="box" onsubmit="event.preventDefault();nm=this.n.value.trim()||nm;em=this.e.value.trim()||em;saveState();render(1)">${fld('n', 'Full name', 'text', nm, 'name')}${fld('e', 'Email', 'email', em, 'email')}<button class="btn">Save changes</button></form></section><section><h2>Bookings</h2>${all.map(b => `<div class="box"><div class="row"><b>${S[b.s].n}</b><b>${m(b.t)}</b></div><div class="row mu"><span>${b.ci} to ${b.co}</span><span>${b.co < '2026-12-08' ? 'Completed' : 'Upcoming'} · ${b.ref}</span></div></div>`).join('')}</section></div><h2>Saved stays</h2>${sv.size ? `<div class="g3">${[...sv].map(card).join('')}</div>` : '<p class="mu">No saved stays yet. Tap ♥ on any stay to save it.</p>'}</main>` + foot;
};

const R = {
  home,
  search,
  experiences,
  deals,
  help,
  stay,
  checkout: chk,
  confirmed: conf,
  login: () => auth('login'),
  signup: () => auth('signup'),
  profile: prof
};

const render = k => {
  const h = location.hash.slice(1);
  $('#app').innerHTML = (R[h] || home)();
  if (!k) scrollTo(0, 0);
};

addEventListener('hashchange', () => render());
render();