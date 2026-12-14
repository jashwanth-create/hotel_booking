const API = 'http://localhost:4000/api';
const HERO_IMG = 'https://images.unsplash.com/photo-1571984405176-5958bd9ac31d?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';

const DEST_IMGS = {
  Bali: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
  Santorini: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
  Tokyo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80',
  Maldives: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80'
};

const D = [
  { c: 'Bali', n: 'Indonesia', t: 'Beaches, rice terraces & jungle resorts', p: 145 },
  { c: 'Santorini', n: 'Greece', t: 'Whitewashed cliffs & caldera sunsets', p: 290 },
  { c: 'Tokyo', n: 'Japan', t: 'Neon skyline, shrines & culinary craft', p: 240 },
  { c: 'Maldives', n: 'Indian Ocean', t: 'Overwater villas & turquoise lagoons', p: 390 }
];

const S = [
  {
    n: 'Seaside Paradise Villa',
    l: 'Seminyak, Bali',
    type: 'Villa',
    p: 145,
    r: 4.8,
    lat: -8.6913,
    lng: 115.1686,
    img: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/699658531.jpg?k=a83a308a341159f4038f0f45597b8a8c1011bcbe3878ba290515c0c7a8982b69&o=',
    gal: [
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/699658531.jpg?k=a83a308a341159f4038f0f45597b8a8c1011bcbe3878ba290515c0c7a8982b69&o=',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  {
    n: 'Jungle Retreat Lodge',
    l: 'Ubud, Bali',
    type: 'Lodge',
    p: 210,
    r: 4.9,
    lat: -8.5069,
    lng: 115.2625,
    img: 'https://images.trvl-media.com/lodging/7000000/6150000/6141600/6141502/961cfd8c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
    gal: [
      'https://images.trvl-media.com/lodging/7000000/6150000/6141600/6141502/961cfd8c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  {
    n: 'Oceanfront Villa Seminyak',
    l: 'Seminyak, Bali',
    type: 'Villa',
    p: 420,
    r: 4.95,
    lat: -8.6865,
    lng: 115.1585,
    img: 'https://media.vrbo.com/lodging/100000000/99630000/99621800/99621724/1128ddce.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
    gal: [
      'https://media.vrbo.com/lodging/100000000/99630000/99621800/99621724/1128ddce.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
      'https://samui-island-realty.com/wp-content/smush-webp/2026/10/Modern-Tropical-Villa-2-1170x689.jpeg.webp',
      'https://images.trvl-media.com/lodging/34000000/33660000/33657300/33657267/a78ad121.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
      'https://www.maisonvalentina.net/blog/wp-content/uploads/2017/08/naples-fl-bathroom-with-a-long-view-over-gulf-of-mexico-7.jpg',
      'https://images.trvl-media.com/lodging/39000000/38110000/38105700/38105627/ee0cfa6c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill'
    ]
  },
  {
    n: 'Royal Palm Resort',
    l: 'Nusa Dua, Bali',
    type: 'Resort',
    p: 320,
    r: 4.7,
    lat: -8.8005,
    lng: 115.2333,
    img: 'https://images.pexels.com/photos/32719062/pexels-photo-32719062.jpeg?cs=srgb&dl=pexels-agus-jaya-2153430597-32719062.jpg&fm=jpg',
    gal: [
      'https://images.pexels.com/photos/32719062/pexels-photo-32719062.jpeg?cs=srgb&dl=pexels-agus-jaya-2153430597-32719062.jpg&fm=jpg',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1561501900-3701fa6a0864?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  {
    n: 'Caldera Cliff Cave Suite',
    l: 'Oia, Santorini',
    type: 'Suite',
    p: 290,
    r: 4.9,
    lat: 36.4618,
    lng: 25.3753,
    img: 'https://santorinidave.com/wp-content/uploads/2025/09/me-at-the-katikies-infinity-pool.jpeg',
    gal: [
      'https://santorinidave.com/wp-content/uploads/2025/09/me-at-the-katikies-infinity-pool.jpeg',
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  {
    n: 'Aegean Sunset Horizon Villa',
    l: 'Fira, Santorini',
    type: 'Villa',
    p: 360,
    r: 4.85,
    lat: 36.4166,
    lng: 25.4324,
    img: 'https://images.unsplash.com/photo-1785943013943-d05eb858c964?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    gal: [
      'https://images.unsplash.com/photo-1785943013943-d05eb858c964?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  {
    n: 'Shinjuku Sky Tower Hotel',
    l: 'Shinjuku, Tokyo',
    type: 'Hotel',
    p: 240,
    r: 4.8,
    lat: 35.6938,
    lng: 139.7034,
    img: 'https://ak-d.tripcdn.com/images/1mi1p224x9ax5vn8bFAA2.jpg?proc=source/trip',
    gal: [
      'https://ak-d.tripcdn.com/images/1mi1p224x9ax5vn8bFAA2.jpg?proc=source/trip',
      'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33db5773342?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  {
    n: 'Ginza Neon Panorama Suite',
    l: 'Ginza, Tokyo',
    type: 'Suite',
    p: 275,
    r: 4.75,
    lat: 35.6717,
    lng: 139.7649,
    img: 'https://images.unsplash.com/photo-1782307873132-2c713c11c1a6?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    gal: [
      'https://images.unsplash.com/photo-1782307873132-2c713c11c1a6?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  {
    n: 'Emerald Lagoon Water Villa',
    l: 'Baa Atoll, Maldives',
    type: 'Resort',
    p: 480,
    r: 4.95,
    lat: 5.1456,
    lng: 73.0812,
    img: 'https://www.joali.com/media/bxxhqlqe/joali_sunsetluxuryvilla_18_2000.jpg?format=webp&v=1698418377',
    gal: [
      'https://www.joali.com/media/bxxhqlqe/joali_sunsetluxuryvilla_18_2000.jpg?format=webp&v=1698418377',
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1573843981894-066e7413cb96?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  {
    n: 'Coral Reef Overwater Bungalow',
    l: 'North Male, Maldives',
    type: 'Resort',
    p: 390,
    r: 4.9,
    lat: 4.3519,
    lng: 73.5093,
    img: 'https://so-hotels.com/wp-content/uploads/sites/19/2024/03/so-maldives-water-villas-intro-650x800-1.jpg',
    gal: [
      'https://so-hotels.com/wp-content/uploads/sites/19/2024/03/so-maldives-water-villas-intro-650x800-1.jpg',
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505881502353-a1986add3762?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=80'
    ]
  }
];

const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[m]));

const fmt = (n) => '$' + Math.round(+n || 0).toLocaleString();
const nights = (a, b) => Math.max(1, Math.round((new Date(b) - new Date(a)) / 864e5) || 1);
const today = (d = 0) => new Date(Date.now() + d * 864e5).toISOString().slice(0, 10);

function km(aLat, aLng, bLat, bLng) {
  const R = 6371;
  const toRad = (v) => (v * Math.PI) / 180;
  const dLat = toRad(bLat - aLat);
  const dLng = toRad(bLng - aLng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

const state = {
  route: 'home',
  q: '',
  in: today(1),
  out: today(4),
  g: 2,
  dest: '',
  near: false,
  userLoc: null,
  stayIdx: null,
  bookings: [],
  user: null,
  theme: localStorage.getItem('theme') || 'dark'
};

let token = localStorage.getItem('token') || '';
let map = null;
let markers = [];

document.documentElement.dataset.theme = state.theme;

async function api(path, opts = {}) {
  const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
  if (token) headers.Authorization = 'Bearer ' + token;
  const res = await fetch(API + path, { ...opts, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

function setUser(u) {
  state.user = u || null;
  if (!state.user) state.bookings = [];
  const pill = $('#user-pill');
  const navLogin = $('#nav-login');
  const navAccount = $('#nav-account');
  if (pill) {
    pill.textContent = state.user ? state.user.name || state.user.email : 'Guest';
    pill.hidden = !state.user;
  }
  if (navLogin) navLogin.hidden = !!state.user;
  if (navAccount) navAccount.hidden = !state.user;
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = state.theme;
  localStorage.setItem('theme', state.theme);
}

function setRoute(route, opts = {}) {
  state.route = route;
  if (opts.dest !== undefined) state.dest = opts.dest;
  if (opts.stayIdx !== undefined) state.stayIdx = opts.stayIdx;
  $$('[data-route]').forEach((el) => {
    if (el.tagName === 'A' || el.tagName === 'BUTTON') {
      el.classList.toggle('is-active', el.dataset.route === route);
    }
  });
  render();
}

function heroCard() {
  return `
    <section class="hero" style="background-image: linear-gradient(180deg, rgba(7, 11, 24, 0.16) 0%, rgba(7, 11, 24, 0.45) 58%, rgba(7, 11, 24, 0.88) 100%), url('${esc(HERO_IMG)}')">
      <div class="wrap">
        <span class="eyebrow">Curated Stays &amp; Escapes</span>
        <h1>Find places that stay with you</h1>
        <p class="lead">Handpicked villas, cliff suites, city towers, and overwater sanctuaries—search by destination or near you.</p>
        <form class="sb" id="hero-search">
          <label class="field">
            <span>Destination</span>
            <input type="text" name="q" value="${esc(state.q)}" placeholder="Bali, Santorini, Tokyo, Maldives...">
          </label>
          <label class="field">
            <span>Check-in</span>
            <input type="date" name="in" value="${esc(state.in)}">
          </label>
          <label class="field">
            <span>Check-out</span>
            <input type="date" name="out" value="${esc(state.out)}">
          </label>
          <label class="field">
            <span>Guests</span>
            <input type="number" name="g" min="1" max="12" value="${esc(state.g)}">
          </label>
          <button type="submit" class="btn btn-primary">Search</button>
        </form>
      </div>
    </section>
  `;
}

function destSection() {
  return `
    <section class="sec">
      <div class="wrap">
        <div class="sec-hd">
          <h2>Popular Destinations</h2>
          <button type="button" class="link-btn" data-go="stays">View all stays</button>
        </div>
        <div class="dest-grid">
          ${D.map((d) => {
            const bg = DEST_IMGS[d.c] || HERO_IMG;
            return `
              <button type="button" class="dest" data-pick-dest="${esc(d.c)}" style="background-image: url('${esc(bg)}')">
                <div class="dest-copy">
                  <strong>${esc(d.c)}</strong>
                  <span>${esc(d.n)} · ${esc(d.t)}</span>
                  <em>From ${fmt(d.p)}/night</em>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;
}

function filteredStays() {
  const term = state.q.trim().toLowerCase();
  const destTerm = state.dest.trim().toLowerCase();

  let list = S.map((s, idx) => {
    const dist =
      state.userLoc
        ? km(state.userLoc.lat, state.userLoc.lng, s.lat, s.lng)
        : null;
    return { ...s, idx, dist };
  });

  if (destTerm) {
    list = list.filter((s) => s.l.toLowerCase().includes(destTerm));
  }
  if (term) {
    list = list.filter(
      (s) =>
        s.n.toLowerCase().includes(term) ||
        s.l.toLowerCase().includes(term) ||
        s.type.toLowerCase().includes(term)
    );
  }
  if (state.near && state.userLoc) {
    list = list.filter((s) => s.dist !== null && s.dist <= 25);
    list.sort((a, b) => (a.dist ?? 999999) - (b.dist ?? 999999));
  }

  return list;
}

function stayCard(s) {
  const distBadge =
    s.dist !== null && Number.isFinite(s.dist)
      ? `<span class="badge">${s.dist.toFixed(1)} km away</span>`
      : '';
  return `
    <article class="card" data-open-stay="${s.idx}">
      <div class="card-media">
        <img src="${esc(s.img)}" alt="${esc(s.n)}" loading="lazy">
        ${distBadge}
      </div>
      <div class="card-body">
        <div class="card-top">
          <span class="type">${esc(s.type)}</span>
          <span class="rating">★ ${esc(s.r)}</span>
        </div>
        <h3>${esc(s.n)}</h3>
        <p class="loc">${esc(s.l)}</p>
        <div class="card-ft">
          <strong>${fmt(s.p)} <span>/ night</span></strong>
          <span class="more">View gallery →</span>
        </div>
      </div>
    </article>
  `;
}

function staysSection(limit = null) {
  const list = filteredStays();
  const shown = limit ? list.slice(0, limit) : list;

  return `
    <section class="sec">
      <div class="wrap">
        <div class="sec-hd">
          <div>
            <h2>${state.near ? 'Stays Near You (25 km)' : state.dest ? `Stays in ${esc(state.dest)}` : 'Featured Stays'}</h2>
            <p class="muted">${list.length} propert${list.length === 1 ? 'y' : 'ies'} available</p>
          </div>
          <div class="toolbar">
            <button type="button" class="btn ${state.near ? 'btn-primary' : 'btn-ghost'}" id="btn-near">
              ${state.near ? 'Near me: ON' : 'Near me (25 km)'}
            </button>
            ${
              state.dest || state.q || state.near
                ? `<button type="button" class="btn btn-ghost" id="btn-clear-filters">Reset</button>`
                : ''
            }
          </div>
        </div>

        <div id="map-box" class="map-box"></div>

        ${
          shown.length
            ? `<div class="grid">${shown.map(stayCard).join('')}</div>`
            : `<div class="empty"><p>No stays match your current filter.</p></div>`
        }
      </div>
    </section>
  `;
}

function renderMap(list) {
  const el = $('#map-box');
  if (!el || typeof L === 'undefined') return;

  if (map) {
    map.remove();
    map = null;
    markers = [];
  }

  const center = state.userLoc
    ? [state.userLoc.lat, state.userLoc.lng]
    : list.length
      ? [list[0].lat, list[0].lng]
      : [-8.6913, 115.1686];

  map = L.map(el).setView(center, list.length === 1 ? 12 : 4);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  if (state.userLoc) {
    const uMarker = L.circleMarker([state.userLoc.lat, state.userLoc.lng], {
      radius: 8,
      color: '#38bdf8',
      fillColor: '#38bdf8',
      fillOpacity: 0.85
    })
      .addTo(map)
      .bindPopup('Your location');
    markers.push(uMarker);
  }

  list.forEach((s) => {
    if (typeof s.lat !== 'number' || typeof s.lng !== 'number') return;
    const m = L.marker([s.lat, s.lng])
      .addTo(map)
      .bindPopup(`<strong>${esc(s.n)}</strong><br>${esc(s.l)} · ${fmt(s.p)}/night`);
    m.on('click', () => setRoute('stay', { stayIdx: s.idx }));
    markers.push(m);
  });

  if (markers.length > 1) {
    const group = L.featureGroup(markers);
    map.fitBounds(group.getBounds().pad(0.15));
  }
}

function stayDetail() {
  const s = S[state.stayIdx] || S[0];
  const gallery = Array.isArray(s.gal) && s.gal.length ? s.gal : [s.img];
  const n = nights(state.in, state.out);
  const total = n * s.p;

  return `
    <section class="sec">
      <div class="wrap">
        <button type="button" class="link-btn back-link" data-go="stays">← Back to stays</button>
        <div class="detail-hd">
          <div>
            <span class="type">${esc(s.type)} · ★ ${esc(s.r)}</span>
            <h1>${esc(s.n)}</h1>
            <p class="loc">${esc(s.l)}</p>
          </div>
          <div class="price-box">
            <strong>${fmt(s.p)}</strong> <span>/ night</span>
          </div>
        </div>

        <div class="gal-grid">
          ${gallery
            .map(
              (url, i) => `
            <figure class="gal-item ${i === 0 ? 'is-hero' : ''}">
              <img src="${esc(url)}" alt="${esc(s.n)} photo ${i + 1}" loading="lazy">
            </figure>
          `
            )
            .join('')}
        </div>

        <form class="book-bar" id="book-form">
          <label class="field">
            <span>Check-in</span>
            <input type="date" name="in" value="${esc(state.in)}" required>
          </label>
          <label class="field">
            <span>Check-out</span>
            <input type="date" name="out" value="${esc(state.out)}" required>
          </label>
          <label class="field">
            <span>Guests</span>
            <input type="number" name="g" min="1" max="12" value="${esc(state.g)}" required>
          </label>
          <div class="book-summary">
            <span>${n} night${n > 1 ? 's' : ''}</span>
            <strong>${fmt(total)}</strong>
          </div>
          <button type="submit" class="btn btn-primary">Reserve Stay</button>
        </form>
        <p id="book-msg" class="msg" aria-live="polite"></p>
      </div>
    </section>
  `;
}

function authView(mode = 'login') {
  const isSignup = mode === 'signup';
  return `
    <section class="sec">
      <div class="wrap narrow">
        <div class="auth-card">
          <h1>${isSignup ? 'Create Account' : 'Welcome Back'}</h1>
          <p class="muted">${isSignup ? 'Sign up to save bookings and preferences.' : 'Log in to manage your stays.'}</p>
          <form id="auth-form" data-mode="${mode}">
            ${
              isSignup
                ? `<label class="field">
                    <span>Full Name</span>
                    <input type="text" name="name" placeholder="Your name" required>
                   </label>`
                : ''
            }
            <label class="field">
              <span>Email</span>
              <input type="email" name="email" placeholder="you@example.com" required>
            </label>
            <label class="field">
              <span>Password</span>
              <input type="password" name="password" placeholder="••••••••" required>
            </label>
            <p id="er-e" class="err"></p>
            <p id="er-p" class="err"></p>
            <button type="submit" class="btn btn-primary full">${isSignup ? 'Sign Up' : 'Log In'}</button>
          </form>
          <p class="switch-auth">
            ${
              isSignup
                ? `Already have an account? <button type="button" class="link-btn" data-go="login">Log in</button>`
                : `New here? <button type="button" class="link-btn" data-go="signup">Create an account</button>`
            }
          </p>
        </div>
      </div>
    </section>
  `;
}

function accountView() {
  if (!state.user) return authView('login');
  return `
    <section class="sec">
      <div class="wrap narrow">
        <div class="sec-hd">
          <div>
            <h1>Account</h1>
            <p class="muted">${esc(state.user.name || 'Guest')} · ${esc(state.user.email || '')}</p>
          </div>
          <button type="button" class="btn btn-ghost" id="btn-logout">Log out</button>
        </div>
        <h2>Your Bookings</h2>
        ${
          state.bookings.length
            ? `<div class="booking-list">
                ${state.bookings
                  .map(
                    (b) => `
                  <div class="booking-item">
                    <strong>${esc(b.stayName)}</strong>
                    <span>${esc(b.checkIn)} → ${esc(b.checkOut)} · ${esc(b.guests)} guests</span>
                    <strong>${fmt(b.total)}</strong>
                  </div>
                `
                  )
                  .join('')}
              </div>`
            : `<p class="muted">No bookings yet.</p>`
        }
      </div>
    </section>
  `;
}

function render() {
  const app = $('#app');
  if (!app) return;

  if (state.route === 'home') {
    app.innerHTML = heroCard() + destSection() + staysSection(6);
    renderMap(filteredStays().slice(0, 6));
  } else if (state.route === 'stays') {
    app.innerHTML = staysSection();
    renderMap(filteredStays());
  } else if (state.route === 'stay') {
    app.innerHTML = stayDetail();
  } else if (state.route === 'login') {
    app.innerHTML = authView('login');
  } else if (state.route === 'signup') {
    app.innerHTML = authView('signup');
  } else if (state.route === 'account') {
    app.innerHTML = accountView();
  }
}

async function handleAuthSubmit(form) {
  const mode = form.dataset.mode;
  const s = mode === 'signup';
  const nameVal = (form.elements.name?.value || '').trim();
  const emailVal = (form.elements.email?.value || '').trim();
  const passwordVal = form.elements.password?.value || '';

  if ($('#er-e')) $('#er-e').textContent = '';
  if ($('#er-p')) $('#er-p').textContent = '';

  const payload = s
    ? { name: nameVal, email: emailVal, password: passwordVal }
    : { email: emailVal, password: passwordVal };

  try {
    const res = await api(s ? '/auth/signup' : '/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    if (res.token) {
      token = res.token;
      localStorage.setItem('token', token);
    }
    setUser(res.user || { name: nameVal || emailVal.split('@')[0], email: emailVal });
    setRoute('account');
  } catch (err) {
    const isNetworkErr = /failed to fetch|networkerror|load failed/i.test(err?.message || '');
    if (!isNetworkErr) {
      const target = s && /exists/i.test(err.message) ? '#er-e' : '#er-p';
      if ($(target)) $(target).textContent = err.message || 'Authentication failed.';
      return;
    }
    token = '';
    setUser({
      name: nameVal || (emailVal ? emailVal.split('@')[0] : 'Guest'),
      email: emailVal
    });
    setRoute('account');
  }
}

document.addEventListener('click', (e) => {
  const goBtn = e.target.closest('[data-go]');
  if (goBtn) {
    e.preventDefault();
    setRoute(goBtn.dataset.go);
    return;
  }

  const routeLink = e.target.closest('[data-route]');
  if (routeLink && (routeLink.tagName === 'A' || routeLink.tagName === 'BUTTON')) {
    e.preventDefault();
    setRoute(routeLink.dataset.route);
    return;
  }

  const destCard = e.target.closest('[data-pick-dest]');
  if (destCard) {
    setRoute('stays', { dest: destCard.dataset.pickDest });
    return;
  }

  const stayCardEl = e.target.closest('[data-open-stay]');
  if (stayCardEl) {
    setRoute('stay', { stayIdx: +stayCardEl.dataset.openStay });
    return;
  }

  if (e.target.closest('#btn-near')) {
    if (state.near) {
      state.near = false;
      render();
      return;
    }
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        state.userLoc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        state.near = true;
        render();
      },
      () => {
        alert('Location permission denied or unavailable.');
      }
    );
    return;
  }

  if (e.target.closest('#btn-clear-filters')) {
    state.q = '';
    state.dest = '';
    state.near = false;
    render();
    return;
  }

  if (e.target.closest('#theme-toggle')) {
    toggleTheme();
    return;
  }

  if (e.target.closest('#btn-logout')) {
    token = '';
    localStorage.removeItem('token');
    setUser(null);
    setRoute('home');
  }
});

document.addEventListener('submit', async (e) => {
  const form = e.target;

  if (form.id === 'hero-search') {
    e.preventDefault();
    state.q = (form.elements.q?.value || '').trim();
    state.in = form.elements.in?.value || state.in;
    state.out = form.elements.out?.value || state.out;
    state.g = +(form.elements.g?.value || 2);
    state.dest = '';
    setRoute('stays');
    return;
  }

  if (form.id === 'auth-form') {
    e.preventDefault();
    await handleAuthSubmit(form);
    return;
  }

  if (form.id === 'book-form') {
    e.preventDefault();
    const s = S[state.stayIdx] || S[0];
    const checkIn = form.elements.in?.value || state.in;
    const checkOut = form.elements.out?.value || state.out;
    const guests = +(form.elements.g?.value || state.g);
    const total = nights(checkIn, checkOut) * s.p;

    const booking = {
      id: Date.now(),
      stayName: s.n,
      checkIn,
      checkOut,
      guests,
      total
    };

    try {
      await api('/bookings', {
        method: 'POST',
        body: JSON.stringify(booking)
      });
    } catch (_) {
      // Fallback to local session list when offline or static-hosted
    }

    state.bookings.unshift(booking);
    const msg = $('#book-msg');
    if (msg) msg.textContent = `Reserved ${s.n} (${checkIn} to ${checkOut}) for ${fmt(total)}.`;
  }
});

(async function init() {
  setUser(null);
  if (token) {
    try {
      const me = await api('/auth/me');
      if (me?.user) setUser(me.user);
    } catch (_) {
      // Keep guest state if token is invalid or backend isn't reachable
    }
  }
  render();
})();