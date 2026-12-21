const $ = s => document.querySelector(s);
const m = n => '$' + n.toLocaleString('en-US');
const E = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const API = '/api';
const NEARBY_KM = 25;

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
      'https://images.unsplash.com/photo-1505881502353-a1986add3762?auto=format&fit=crop&w=1200&q=80'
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
      'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80'
    ]
  }
];

const EXP = [
  { n: 'Mount Batur Sunrise Volcano Trek', l: 'Kintamani, Bali', cat: 'Adventure', dur: '6 hours', p: 55, r: 4.9, img: 'https://mytravelindonesia.com/Media/mytravel/images/Adventure-content-4.jpg' },
  { n: 'Traditional Balinese Market & Cooking Class', l: 'Ubud, Bali', cat: 'Culinary', dur: '4 hours', p: 48, r: 4.95, img: 'https://balistarisland.com/wp-content/uploads/2026/10/bali-cooking-class-1.webp' },
  { n: 'Nusa Penida Coral Reef Snorkeling Safari', l: 'Nusa Penida, Bali', cat: 'Water', dur: '7 hours', p: 75, r: 4.85, img: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80' },
  { n: 'Jungle Flower Bath & Holistic Spa Ritual', l: 'Ubud, Bali', cat: 'Wellness', dur: '2.5 hours', p: 90, r: 4.9, img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80' },
  { n: 'Uluwatu Sunset Cliff & Kecak Dance Tour', l: 'Uluwatu, Bali', cat: 'Adventure', dur: '5 hours', p: 42, r: 4.75, img: HERO_IMG },
  { n: 'Private Seminyak Sunset Yacht Cruise', l: 'Seminyak, Bali', cat: 'Water', dur: '3 hours', p: 130, r: 4.88, img: DEST_IMGS.Bali },
  { n: 'Coorg Coffee Estate & Misty Trail Walk', l: 'Coorg, India', cat: 'Adventure', dur: '4 hours', p: 38, r: 4.85, img: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80' }
];

const DEALS = [
  { s: 2, tag: '25% OFF', code: 'OCEAN25', oldP: 420, newP: 315, desc: 'Complimentary airport pickup & daily floating breakfast included.' },
  { s: 4, tag: '20% OFF', code: 'SANTORINI20', oldP: 290, newP: 232, desc: 'Caldera infinity pool access and private sunset terrace in Oia.' },
  { s: 8, tag: 'SAVE $50', code: 'STAY50', oldP: 480, newP: 430, desc: 'Overwater villa escape with coral reef snorkel gear included.' }
];

const PROMOS = {
  OCEAN25: { type: 'pct', val: 0.25, label: '25% off stay' },
  SANTORINI20: { type: 'pct', val: 0.20, label: '20% off stay' },
  UBUD20: { type: 'pct', val: 0.20, label: '20% off stay' },
  CLIFF45: { type: 'flat', val: 45, label: '$45 off' },
  STAY50: { type: 'flat', val: 50, label: '$50 off' }
};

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
    token = saved.token || '',
    nm = saved.nm || 'Alex Johnson',
    em = saved.em || 'alex.johnson@example.com',
    id = saved.id ?? 2,
    sv = new Set(saved.sv || []),
    bk = saved.bk || [],
    expBk = saved.expBk || [],
    q = saved.q || '',
    mx = saved.mx || 500,
    rt = saved.rt || 0,
    so = saved.so || 'rec',
    ci = saved.ci || '2026-12-18',
    co = saved.co || '2026-12-21',
    g = saved.g || 2,
    ref = saved.ref || '',
    returnTo = saved.returnTo || '',
    userLoc = saved.userLoc || null,
    nearMeOnly = Boolean(saved.nearMeOnly);

let expCat = 'All', expBooked = null, expErrMsg = '', expNoNearbyMsg = '';
let expDates = {};
let helpQ = '', helpSent = false, copiedCode = '';
let promoCode = saved.promoCode || '', promoMsg = '', promoErr = '';
let profSaved = false, profErr = '';
let cancelMsg = '', cancelErr = '', cancellingRef = '', expandedRef = '';
let placeOrigin = null, locStatus = '', authNotice = '';
let searchMap = null, detailMap = null, searchMarkersLayer = null;

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

const saveState = () => {
  try {
    sessionStorage.setItem('sv_state', JSON.stringify({
      u, token, nm, em, id, sv: [...sv], bk, expBk, q, mx, rt, so, ci, co, g, ref, returnTo, promoCode, userLoc, nearMeOnly
    }));
  } catch {}
};

const api = async (path, opts = {}) => {
  const res = await fetch(`${API}${path}`, {
    ...opts,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { 'x-auth-token': token } : {}),
      ...(opts.headers || {})
    }
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || 'Request failed');
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
};

/* Sync current user's bookings, experience bookings & saved stays from SQLite on page load */
(async () => {
  if (!token) {
    bk = [];
    expBk = [];
    sv = new Set();
    saveState();
    return;
  }
  try {
    const [bData, sData] = await Promise.all([api('/bookings'), api('/saved-stays')]);
    bk = Array.isArray(bData.bookings) ? bData.bookings : [];
    expBk = Array.isArray(bData.expBookings) ? bData.expBookings : [];
    if (Array.isArray(sData.savedStays)) sv = new Set(sData.savedStays);
    saveState();
    render(1);
  } catch {}
})();

const distanceKm = (lat1, lng1, lat2, lng2) => {
  const toRad = d => (d * Math.PI) / 180;
  const earthR = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return earthR * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const PLACE_COORDS = {
  kintamani: { lat: -8.2456, lng: 115.3578 },
  ubud: { lat: -8.5069, lng: 115.2625 },
  'nusa penida': { lat: -8.7278, lng: 115.5444 },
  uluwatu: { lat: -8.8291, lng: 115.0849 },
  seminyak: { lat: -8.6913, lng: 115.1686 },
  'nusa dua': { lat: -8.8005, lng: 115.2333 },
  bali: { lat: -8.4095, lng: 115.1889 },
  oia: { lat: 36.4618, lng: 25.3753 },
  fira: { lat: 36.4166, lng: 25.4324 },
  santorini: { lat: 36.3932, lng: 25.4615 },
  shinjuku: { lat: 35.6938, lng: 139.7034 },
  ginza: { lat: 35.6717, lng: 139.7649 },
  tokyo: { lat: 35.6762, lng: 139.6503 },
  'baa atoll': { lat: 5.1456, lng: 73.0812 },
  'north male': { lat: 4.3519, lng: 73.5093 },
  maldives: { lat: 3.2028, lng: 73.2207 },
  coorg: { lat: 12.3375, lng: 75.8069 },
  india: { lat: 20.5937, lng: 78.9629 }
};

const resolveCoords = locText => {
  const low = String(locText || '').toLowerCase();
  for (const [key, coords] of Object.entries(PLACE_COORDS)) {
    if (low.includes(key)) return coords;
  }
  return null;
};

const findNearbyStayIndex = expLoc => {
  const expParts = String(expLoc || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
  const expCoords = resolveCoords(expLoc);

  const idx = S.findIndex(st => {
    const stayParts = String(st.l || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
    if (expParts.some(ep => stayParts.some(sp => sp.includes(ep) || ep.includes(sp)))) {
      return true;
    }
    if (expCoords && Number.isFinite(st.lat) && Number.isFinite(st.lng)) {
      return distanceKm(expCoords.lat, expCoords.lng, st.lat, st.lng) <= 80;
    }
    return false;
  });

  return idx >= 0 ? idx : -1;
};

const hasQualifyingStayBooking = (expLoc, expDate) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(expDate || '')) return false;
  return bk.some(b => {
    const stayObj = S[b.s] || { l: b.location || '' };
    const expParts = String(expLoc || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
    const stayParts = String(stayObj.l || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
    const samePlace = expParts.some(ep => stayParts.some(sp => sp.includes(ep) || ep.includes(sp)));
    const expCoords = resolveCoords(expLoc);
    const nearByGeo =
      expCoords && Number.isFinite(stayObj.lat) && Number.isFinite(stayObj.lng)
        ? distanceKm(expCoords.lat, expCoords.lng, stayObj.lat, stayObj.lng) <= 80
        : false;
    const withinDates = b.ci && b.co && expDate >= b.ci && expDate <= b.co;
    return (samePlace || nearByGeo) && withinDates;
  });
};

const stayDistanceKm = stayObj => {
  if (nearMeOnly && userLoc && Number.isFinite(stayObj.lat) && Number.isFinite(stayObj.lng)) {
    return distanceKm(userLoc.lat, userLoc.lng, stayObj.lat, stayObj.lng);
  }
  if (placeOrigin && Number.isFinite(stayObj.lat) && Number.isFinite(stayObj.lng)) {
    return distanceKm(placeOrigin.lat, placeOrigin.lng, stayObj.lat, stayObj.lng);
  }
  return null;
};

const geocodePlace = async queryText => {
  const clean = queryText.trim().toLowerCase();
  if (!clean) {
    placeOrigin = null;
    return;
  }

  const localMatch = S.find(
    s => s.l.toLowerCase().includes(clean) || s.n.toLowerCase().includes(clean)
  );
  if (localMatch && Number.isFinite(localMatch.lat) && Number.isFinite(localMatch.lng)) {
    placeOrigin = { lat: localMatch.lat, lng: localMatch.lng, label: localMatch.l };
    return;
  }

  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(queryText.trim())}`;
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    const rows = await res.json();
    if (Array.isArray(rows) && rows.length) {
      placeOrigin = {
        lat: parseFloat(rows[0].lat),
        lng: parseFloat(rows[0].lon),
        label: rows[0].display_name.split(',')[0] || queryText.trim()
      };
    } else {
      placeOrigin = null;
    }
  } catch {
    placeOrigin = null;
  }
};

const requestNearMe = () => {
  if (nearMeOnly) {
    nearMeOnly = false;
    locStatus = '';
    saveState();
    render(1);
    return;
  }

  if (!navigator.geolocation) {
    locStatus = 'Geolocation is not supported in this browser.';
    render(1);
    return;
  }

  locStatus = 'Detecting your location…';
  render(1);

  navigator.geolocation.getCurrentPosition(
    pos => {
      userLoc = {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
        label: 'Your current location'
      };
      nearMeOnly = true;
      locStatus = `Showing stays & resorts within ${NEARBY_KM} km of you.`;
      saveState();
      render(1);
    },
    () => {
      locStatus = 'Location access denied or unavailable. Type any place in search to find stays within 25 km.';
      nearMeOnly = false;
      saveState();
      render(1);
    },
    { enableHighAccuracy: true, timeout: 8000 }
  );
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

let saveNotice = '', saveNoticeTimer = null;

const showSaveNotice = msg => {
  saveNotice = msg || 'Please log in first to save stays.';
  if (saveNoticeTimer) clearTimeout(saveNoticeTimer);
  const existing = document.getElementById('sv-save-notice');
  if (existing) existing.remove();

  const bar = document.createElement('div');
  bar.id = 'sv-save-notice';
  bar.setAttribute('role', 'status');
  bar.setAttribute('aria-live', 'polite');
  bar.style.cssText = 'position:fixed;top:76px;left:50%;transform:translateX(-50%);z-index:9999;max-width:min(92vw,540px);margin:0;padding:12px 16px;border-radius:12px;background:#0f172a;color:#f8fafc;border:1px solid rgba(255,255,255,.16);font-size:14px;font-weight:500;line-height:1.4;box-shadow:0 14px 34px rgba(15,23,42,.32);display:flex;align-items:center;gap:10px';

  const dot = document.createElement('span');
  dot.textContent = '♥';
  dot.style.cssText = 'color:#f59e0b;font-size:15px;flex-shrink:0';

  const text = document.createElement('span');
  text.textContent = saveNotice;

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.textContent = '×';
  closeBtn.setAttribute('aria-label', 'Dismiss notification');
  closeBtn.style.cssText = 'margin-left:auto;background:none;border:none;color:inherit;font-size:18px;line-height:1;cursor:pointer;padding:0 2px;opacity:.8';
  closeBtn.onclick = () => {
    saveNotice = '';
    if (saveNoticeTimer) clearTimeout(saveNoticeTimer);
    bar.remove();
  };

  bar.append(dot, text, closeBtn);
  document.body.appendChild(bar);

  saveNoticeTimer = setTimeout(() => {
    saveNotice = '';
    const el = document.getElementById('sv-save-notice');
    if (el) el.remove();
  }, 4000);
};

const hrt = async (i, b, ev) => {
  const e = ev || window.event;
  if (e) e.stopPropagation();
  if (!u || !token) {
    showSaveNotice('Please log in first to save stays.');
    return;
  }
  if (sv.has(i)) {
    sv.delete(i);
    b.classList.remove('on');
  } else {
    sv.add(i);
    b.classList.add('on');
  }
  saveState();
  try {
    const data = await api('/saved-stays/toggle', {
      method: 'POST',
      body: JSON.stringify({ stayId: i })
    });
    if (Array.isArray(data.savedStays)) {
      sv = new Set(data.savedStays);
      saveState();
    }
  } catch (err) {
    if (err && (err.status === 401 || err.data?.requiresAuth)) {
      u = 0;
      token = '';
      sv = new Set();
      saveState();
      render(1);
      showSaveNotice('Please log in first to save stays.');
      return;
    }
    if (sv.has(i)) {
      sv.delete(i);
      if (b) b.classList.remove('on');
    } else {
      sv.add(i);
      if (b) b.classList.add('on');
    }
    saveState();
  }
};

const requireAuthForBooking = msg => {
  if (u && token) return true;
  authNotice = msg || 'Please log in or sign up before booking a stay.';
  const cur = location.hash.slice(1) || 'home';
  if (cur !== 'login' && cur !== 'signup') returnTo = cur;
  saveState();
  location.hash = 'login';
  return false;
};

const reserveStay = () => {
  if (!requireAuthForBooking('Please log in or sign up before booking a stay.')) return;
  location.hash = 'checkout';
};

const startAuth = mode => {
  const cur = location.hash.slice(1) || 'home';
  if (cur !== 'login' && cur !== 'signup') returnTo = cur;
  saveState();
  location.hash = mode;
};

const submitHomeSearch = form => {
  q = form.q.value.trim();
  ci = form.a.value || ci;
  co = form.b.value || co;
  g = +form.g.value || 2;
  fix();
  saveState();
  if (location.hash === '#search') render();
  else location.hash = 'search';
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
  const dist = stayDistanceKm(s);
  const distLabel = dist !== null ? ` · ${dist.toFixed(1)} km away` : '';
  return `<article class="card" onclick="go(${i})"><div class="im" style="${im(s)}"></div><button class="hr${sv.has(i) ? ' on' : ''}" aria-label="Save ${s.n}" onclick="hrt(${i},this,event)">♥</button><div class="cb"><small>${E(s.l)}${E(distLabel)}</small><h3><a href="#stay" onclick="id=${i};saveState()">${E(s.n)}</a></h3><div class="row"><span>★ ${s.r}</span><span><b>${m(s.p)}</b> / night</span></div></div></article>`;
};

const fld = (n, l, t, v, ac, ph) => `<label class="fd">${l}<input name="${n}" type="${t}" value="${E(v)}" autocomplete="${ac}" placeholder="${ph || ''}" aria-describedby="er-${n}"><span class="er" id="er-${n}"></span></label>`;

const sbar = () => `<form class="sb" onsubmit="event.preventDefault();submitHomeSearch(this)">
  <label>Where<input name="q" placeholder="Bali, Santorini, Tokyo, Maldives" value="${E(q)}"></label>
  <label>Check-in<input type="date" name="a" min="2026-12-14" value="${ci}"></label>
  <label>Check-out<input type="date" name="b" value="${co}"></label>
  <label>Guests<select name="g">${[1, 2, 3, 4, 5, 6].map(n => `<option${n == g ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
  <button class="btn">Search stays</button>
</form>`;

const home = () => nav('home') + `<section class="hero"><div class="w"><h1>Find your perfect vacation stay</h1><p>Discover handpicked hotels, villas and unique stays at the best prices.</p>${sbar()}</div></section><main class="w"><h2>Popular destinations</h2><div class="g4">${['Bali', 'Santorini', 'Tokyo', 'Maldives'].map(d => `<a class="dest" href="#search" onclick="q='${d}';nearMeOnly=false;saveState()" style="background-image:url('${DEST_IMGS[d]}')"><b>${d}</b></a>`).join('')}</div><h2>Trending stays</h2><div class="g3">${[2, 4, 8].map(card).join('')}</div></main>` + foot;

const flt = () => {
  const term = q.trim().toLowerCase();
  return S.map((s, i) => i)
    .filter(i => {
      const st = S[i];
      if (nearMeOnly && userLoc) {
        const d = distanceKm(userLoc.lat, userLoc.lng, st.lat, st.lng);
        if (d > NEARBY_KM) return false;
      } else if (term) {
        const textMatch = st.l.toLowerCase().includes(term) || st.n.toLowerCase().includes(term);
        const geoMatch =
          placeOrigin && Number.isFinite(st.lat) && Number.isFinite(st.lng)
            ? distanceKm(placeOrigin.lat, placeOrigin.lng, st.lat, st.lng) <= NEARBY_KM
            : false;
        if (!textMatch && !geoMatch) return false;
      }
      return st.p <= mx && st.r >= rt;
    })
    .sort((a, b) => {
      if (nearMeOnly && userLoc) {
        return distanceKm(userLoc.lat, userLoc.lng, S[a].lat, S[a].lng) -
               distanceKm(userLoc.lat, userLoc.lng, S[b].lat, S[b].lng);
      }
      if (placeOrigin) {
        return distanceKm(placeOrigin.lat, placeOrigin.lng, S[a].lat, S[a].lng) -
               distanceKm(placeOrigin.lat, placeOrigin.lng, S[b].lat, S[b].lng);
      }
      return so == 'p' ? S[a].p - S[b].p : so == 'r' ? S[b].r - S[a].r : a - b;
    });
};

const res = () => {
  const f = flt();
  const scope = nearMeOnly && userLoc
    ? ` within <b>${NEARBY_KM} km</b> of your location`
    : q.trim()
      ? ` matching or within <b>${NEARBY_KM} km</b> of <b>${E(q.trim())}</b>`
      : '';

  return (
    (locStatus ? `<div class="ban" style="margin-bottom:10px">${E(locStatus)}</div>` : '') +
    `<div class="row" style="margin-bottom:4px;gap:8px;flex-wrap:wrap"><p aria-live="polite" style="margin:0"><b>${f.length}</b> stays${scope} · ${ci} to ${co} (${nt()} nights) · ${g} guests</p>${(q.trim() || nearMeOnly) ? `<button type="button" class="btn o sm" onclick="q='';nearMeOnly=false;placeOrigin=null;locStatus='';saveState();render(1)">Reset area</button>` : ''}</div>` +
    (f.length
      ? `<div class="g2">${f.map(card).join('')}</div>`
      : `<div class="empty"><h3>No stays found nearby</h3><p class="mu">Try another place name, toggle off the 25 km filter, or adjust price/rating filters.</p><button class="btn" onclick="q='';nearMeOnly=false;placeOrigin=null;mx=500;rt=0;saveState();render(1)">Show all stays</button></div>`)
  );
};

const initSearchMap = () => {
  const el = $('#map');
  if (!el || typeof L === 'undefined') return;
  if (searchMap) {
    searchMap.remove();
    searchMap = null;
  }
  searchMap = L.map(el, { scrollWheelZoom: true }).setView([-8.65, 115.2], 10);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
  }).addTo(searchMap);
  searchMarkersLayer = L.layerGroup().addTo(searchMap);
  syncSearchMapMarkers();
};

const syncSearchMapMarkers = () => {
  if (!searchMap || !searchMarkersLayer || typeof L === 'undefined') return;
  searchMarkersLayer.clearLayers();

  const list = flt();
  const bounds = [];

  const focusCenter = nearMeOnly && userLoc ? userLoc : placeOrigin;
  if (focusCenter && Number.isFinite(focusCenter.lat) && Number.isFinite(focusCenter.lng)) {
    L.circle([focusCenter.lat, focusCenter.lng], {
      radius: NEARBY_KM * 1000,
      color: '#2563eb',
      fillColor: '#3b82f6',
      fillOpacity: 0.1
    }).addTo(searchMarkersLayer);
    L.circleMarker([focusCenter.lat, focusCenter.lng], {
      radius: 6,
      color: '#1d4ed8',
      fillColor: '#2563eb',
      fillOpacity: 1
    }).bindPopup(E(focusCenter.label || 'Search center')).addTo(searchMarkersLayer);
    bounds.push([focusCenter.lat, focusCenter.lng]);
  }

  list.forEach(i => {
    const s = S[i];
    if (!Number.isFinite(s.lat) || !Number.isFinite(s.lng)) return;
    const dist = stayDistanceKm(s);
    const icon = L.divIcon({
      className: 'sv-leaflet-pin-wrap',
      html: `<span class="sv-leaflet-pin">${m(s.p)}</span>`,
      iconSize: null
    });
    const marker = L.marker([s.lat, s.lng], { icon }).addTo(searchMarkersLayer);
    marker.bindPopup(`
      <div style="min-width:175px;font-family:inherit">
        <b>${E(s.n)}</b><br>
        <span style="color:#666;font-size:12px">${E(s.l)} · ★ ${s.r}${dist !== null ? ` (${dist.toFixed(1)} km)` : ''}</span><br>
        <div style="margin-top:6px;display:flex;align-items:center;justify-content:space-between;gap:8px">
          <b>${m(s.p)} / night</b>
          <button type="button" class="btn o sm" onclick="go(${i})">View stay</button>
        </div>
      </div>
    `);
    bounds.push([s.lat, s.lng]);
  });

  if (bounds.length === 1) {
    searchMap.setView(bounds[0], 12);
  } else if (bounds.length > 1) {
    searchMap.fitBounds(bounds, { padding: [36, 36], maxZoom: 13 });
  }
};

const initDetailMap = stayObj => {
  const el = $('#detail-map');
  if (!el || typeof L === 'undefined') return;
  if (detailMap) {
    detailMap.remove();
    detailMap = null;
  }
  const lat = Number.isFinite(stayObj.lat) ? stayObj.lat : -8.6913;
  const lng = Number.isFinite(stayObj.lng) ? stayObj.lng : 115.1686;
  detailMap = L.map(el, { scrollWheelZoom: false }).setView([lat, lng], 14);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
  }).addTo(detailMap);
  L.marker([lat, lng]).addTo(detailMap).bindPopup(`<b>${E(stayObj.n)}</b><br>${E(stayObj.l)}`);
};

const upd = async () => {
  saveState();
  await geocodePlace(q);
  try {
    const params = new URLSearchParams({ q: q.trim(), maxPrice: mx, minRating: rt, sort: so });
    await api(`/stays?${params.toString()}`);
  } catch {}
  $('#res').innerHTML = res();
  syncSearchMapMarkers();
};

const search = () => nav('search') + `<main class="w"><div class="fl">
  <label>Destination<input id="fl-q" type="text" placeholder="Any place or stay..." value="${E(q)}" oninput="q=this.value;upd()"></label>
  <button type="button" class="btn ${nearMeOnly ? '' : 'o'} sm" onclick="requestNearMe()">${nearMeOnly ? '✓ Within 25 km of me' : 'Near me (25 km)'}</button>
  <label>Check-in<input type="date" min="2026-12-14" value="${ci}" onchange="ci=this.value||ci;fix();render(1)"></label>
  <label>Check-out<input type="date" value="${co}" onchange="co=this.value||co;fix();render(1)"></label>
  <label>Guests<select onchange="g=+this.value;upd()">${[1, 2, 3, 4, 5, 6].map(n => `<option${n == g ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
  <label>Max price <b id="pv">${m(mx)}</b><input type="range" min="100" max="500" step="5" value="${mx}" oninput="mx=+this.value;$('#pv').textContent=m(mx);upd()"></label>
  <div><div class="mu" style="font-size:14px;font-weight:500">Rating</div><div class="ch">${[[0, 'Any'], [4.5, '4.5+'], [4.8, '4.8+']].map(([v, t]) => `<button class="chip${rt == v ? ' on' : ''}" aria-pressed="${rt == v}" onclick="rt=${v};saveState();render(1)">${t}</button>`).join('')}</div></div>
  <label>Sort by<select onchange="so=this.value;upd()">${[['rec', 'Recommended'], ['p', 'Price: low to high'], ['r', 'Top rated']].map(([v, t]) => `<option value="${v}"${so == v ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
</div><div class="sl"><div id="res">${res()}</div><div class="mapw"><div class="map" id="map" style="height:460px;border-radius:12px;overflow:hidden"></div></div></div></main>` + foot;

const bookExperience = async idx => {
  const item = EXP[idx];
  expBooked = null;
  expErrMsg = '';
  expNoNearbyMsg = '';

  const dateInput = $(`#exp-date-${idx}`);
  const experienceDate = (dateInput ? dateInput.value : expDates[item.n]) || ci;
  expDates[item.n] = experienceDate;

  if (!u || !token) {
    expErrMsg = 'Please log in first so we can check your stay bookings and save this experience.';
    render(1);
    return;
  }

  if (!hasQualifyingStayBooking(item.l, experienceDate)) {
    const nearbyIdx = findNearbyStayIndex(item.l);
    if (nearbyIdx === -1) {
      expNoNearbyMsg = 'No nearby stays found';
      render(1);
      return;
    }
    id = nearbyIdx;
    saveState();
    location.hash = 'stay';
    return;
  }

  try {
    const data = await api('/experiences/book', {
      method: 'POST',
      body: JSON.stringify({
        experienceName: item.n,
        guests: g,
        experienceDate
      })
    });
    const bookedRow = data.booking || {
      kind: 'experience',
      ref: 'SV-EXP-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
      experienceName: item.n,
      location: item.l,
      experienceDate,
      guests: g,
      t: item.p * g,
      createdAt: new Date().toISOString()
    };
    expBooked = bookedRow;
    expBk.unshift(bookedRow);
    saveState();
  } catch (err) {
    const errData = err.data || {};
    if (err.status === 403 && errData.requiresStayBooking) {
      if (errData.noNearbyStay || errData.recommendedStayId === null || errData.recommendedStayId === undefined) {
        expNoNearbyMsg = 'No nearby stays found';
      } else {
        id = errData.recommendedStayId;
        saveState();
        location.hash = 'stay';
        return;
      }
    } else {
      expErrMsg = err.message || 'Could not book experience.';
    }
  }

  render(1);
};

const experiences = () => {
  const list = EXP.filter(x => expCat === 'All' || x.cat === expCat);
  return nav('experiences') +
    `<section class="subhero"><div class="w"><h1>Unforgettable local experiences</h1><p>Book guided volcano treks, cooking classes, reef dives, and spa rituals led by trusted locals.</p></div></section>` +
    `<main class="w">` +
    (expBooked ? `<div class="okban" style="margin-top:20px">✓ Spot reserved for <b>${E(expBooked.experienceName || expBooked.n)}</b> on <b>${E(expBooked.experienceDate || '')}</b> (${expBooked.guests} guests · ${m(expBooked.t || expBooked.total || 0)} · Ref: <code>${E(expBooked.ref)}</code>). Added to your Bookings section.</div>` : '') +
    (expNoNearbyMsg ? `<div class="ban" style="margin-top:20px">${E(expNoNearbyMsg)}</div>` : '') +
    (expErrMsg ? `<div class="ban" style="margin-top:20px">${E(expErrMsg)}</div>` : '') +
    `<div class="fl"><div class="ch">${['All', 'Adventure', 'Culinary', 'Water', 'Wellness'].map(c => `<button class="chip${expCat === c ? ' on' : ''}" onclick="expCat='${c}';expNoNearbyMsg='';expErrMsg='';render(1)">${c}</button>`).join('')}</div></div>` +
    `<div class="g3">${list.map(x => {
      const globalIdx = EXP.indexOf(x);
      const chosenDate = expDates[x.n] || ci;
      return `
      <article class="card">
        <div class="im" style="background-image:url('${E(x.img)}')"></div>
        <span class="badge" style="background:var(--n)">${x.cat}</span>
        <div class="cb">
          <small>${E(x.l)} · ${E(x.dur)}</small>
          <h3>${E(x.n)}</h3>
          <label class="fd" style="margin:8px 0">Experience date<input id="exp-date-${globalIdx}" type="date" value="${E(chosenDate)}" onchange="expDates['${E(x.n)}']=this.value"></label>
          <div class="row" style="margin-top:10px">
            <span>★ ${x.r}</span>
            <span><b>${m(x.p)}</b> / person</span>
          </div>
          <button class="btn f sm" onclick="bookExperience(${globalIdx})">Book experience</button>
        </div>
      </article>`;
    }).join('')}</div>` +
    `</main>` + foot;
};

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

const helpSubmit = async e => {
  e.preventDefault();
  const topic = e.target.topic.value;
  const message = e.target.msg.value.trim();
  if (message.length < 5) return;
  try {
    await api('/help/ticket', { method: 'POST', body: JSON.stringify({ topic, message }) });
  } catch {}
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

const applyPromo = async () => {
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
  try {
    const data = await api('/promos/validate', {
      method: 'POST',
      body: JSON.stringify({ code, stayId: id, ci, co })
    });
    promoCode = code;
    promoMsg = `Applied ${code} (${data.promo.label}).`;
    saveState();
    $('#tot').innerHTML = tots();
    $('#promo-fb').innerHTML = `<div style="color:var(--ok);font-size:13px;font-weight:600;margin-top:6px">✓ ${E(promoMsg)}</div>`;
    if ($('#pb')) $('#pb').textContent = `Pay ${m(cost(S[id]).t)} and confirm`;
    return;
  } catch {}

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
  return nav('search') + `<main class="w"><p><a class="lk" href="#search">← Back to results</a></p><div class="gal">${s.gal.map(u => `<div style="background-image:url('${E(u)}')"></div>`).join('')}</div><div class="dg"><div><h1>${s.n}</h1><p class="mu">★ ${s.r} · 132 verified reviews · ${s.l}</p><h2>Amenities</h2><ul class="am">${['Private infinity pool', 'Fully equipped kitchen', 'High-speed Wi-Fi', 'Dedicated workspace', 'Air conditioning', 'Free parking'].map(a => `<li>✓ ${a}</li>`).join('')}</ul><h2>About this stay</h2><p>Perched above the coast, this stay pairs open-air living spaces with a private pool and a dedicated workspace. Daily housekeeping and a local host are included.</p><h2>Good to know</h2><div class="g2"><div class="box"><h3>Cancellation policy</h3><p class="mu">Free cancellation until 5 days before check-in. After that, the first night is non-refundable.</p></div><div class="box"><h3>House rules</h3><p class="mu">Check-in after 2:00 PM, check-out by 11:00 AM. No parties or events. No smoking indoors.</p></div></div><h2>Location</h2><div id="detail-map" class="map" style="height:260px;border-radius:12px;overflow:hidden"></div><h2>Guest reviews</h2><div class="row"><b style="font-size:28px">${s.r}</b><span class="mu">132 reviews</span></div>${[['Cleanliness', 98], ['Communication', 100], ['Location', 96], ['Value', 94]].map(([k, v]) => `<div class="row"><span style="width:120px">${k}</span><div class="bar"><i style="width:${v}%"></i></div><span>${(v / 20).toFixed(1)}</span></div>`).join('')}<div class="box"><b>Maria · November 2026</b><p class="mu">Beautiful villa and a very helpful host. The pool was the highlight of our trip.</p></div></div><aside class="bcard"><div class="row"><h2 style="margin:0">${m(s.p)} <small>/ night</small></h2></div><div class="g2f"><label class="fd">Check-in<input id="ci" type="date" min="2026-12-14" value="${ci}" onchange="chg()"></label><label class="fd">Check-out<input id="co" type="date" value="${co}" onchange="chg()"></label></div><label class="fd">Guests<select onchange="g=+this.value;saveState()">${[1, 2, 3, 4, 5, 6].map(n => `<option${n == g ? ' selected' : ''}>${n}</option>`).join('')}</select></label><div id="tot">${tots()}</div><button type="button" class="btn f" onclick="reserveStay()">Reserve</button><p class="mu" style="text-align:center;margin:8px 0 0">You won’t be charged yet</p></aside></div></main>` + foot;
};

const chk = () => {
  if (!requireAuthForBooking('Please log in or sign up before booking a stay.')) return '';
  const s = S[id], c = cost(s);
  return `<header class="hd"><div class="w"><a class="lg" href="#home">◆ StayVista</a><span class="mu" style="margin-left:auto">🔒 Secure checkout</span></div></header><main class="w ck"><div><ol class="steps"><li>✓ Select stay</li><li>✓ Guest details</li><li class="on">3 Payment</li></ol><form novalidate onsubmit="pay(event)"><div id="pe" class="ban" role="alert" hidden></div><section class="box"><h2 style="margin-top:0">Guest details</h2><div class="g2f">${fld('n', 'Full name', 'text', u ? nm : '', 'name')}${fld('e', 'Email', 'email', u ? em : '', 'email')}</div></section><section class="box"><h2 style="margin-top:0">Promo code</h2><div class="row" style="gap:10px"><input id="promo-in" type="text" value="${E(promoCode)}" placeholder="Enter OCEAN25, SANTORINI20, CLIFF45, or STAY50" style="flex:1;padding:10px 12px;border:1px solid var(--b);border-radius:10px;background:var(--s)"><button type="button" class="btn o" onclick="applyPromo()">Apply</button></div><div id="promo-fb">${promoCode && PROMOS[promoCode] ? `<div style="color:var(--ok);font-size:13px;font-weight:600;margin-top:6px">✓ Applied ${E(promoCode)} (${PROMOS[promoCode].label}).</div>` : ''}</div></section><section class="box"><h2 style="margin-top:0">Payment</h2>${fld('c', 'Card number', 'text', '', 'cc-number', '1234 5678 9012 3456')}<div class="g2f">${fld('x', 'Expiry (MM/YY)', 'text', '', 'cc-exp', '08/28')}${fld('v', 'CVC', 'text', '', 'cc-csc', '123')}</div><small>Demo only: a card number ending in 0000 simulates a declined payment.</small></section><button class="btn f" id="pb">Pay ${m(c.t)} and confirm</button><p class="mu">Payments are encrypted. Free cancellation until 5 days before check-in.</p></form></div><aside class="bcard"><div class="im" style="${im(s)};border-radius:10px;height:110px;margin-bottom:12px"></div><h3>${s.n}</h3><p class="mu">${ci} to ${co} · ${g} guests</p><div id="tot">${tots()}</div></aside></main>`;
};

const pay = async e => {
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

  try {
    const data = await api('/bookings', {
      method: 'POST',
      body: JSON.stringify({
        stayId: id,
        guestName: v('n'),
        guestEmail: v('e'),
        cardNumber: cc,
        ci,
        co,
        guests: g,
        promoCode
      })
    });
    const bkItem = data.booking || {};
    ref = bkItem.ref;
    bk.unshift({
      s: bkItem.s ?? id,
      ref: bkItem.ref,
      ci: bkItem.ci || ci,
      co: bkItem.co || co,
      t: bkItem.t ?? cost(S[id]).t,
      guests: bkItem.guests ?? g,
      location: bkItem.location || S[id]?.l || '',
      stayName: bkItem.stayName || S[id]?.n || '',
      guestName: bkItem.guestName || v('n'),
      guestEmail: bkItem.guestEmail || v('e'),
      promoCode: bkItem.promoCode || promoCode || '',
      discount: bkItem.discount || 0,
      createdAt: bkItem.createdAt || new Date().toISOString()
    });
  } catch (err) {
    if (err && (err.status === 401 || err.data?.requiresAuth)) {
      pb.disabled = false;
      pb.textContent = `Pay ${m(cost(S[id]).t)} and confirm`;
      authNotice = err.message || 'Please log in or sign up before booking a stay.';
      returnTo = 'checkout';
      saveState();
      location.hash = 'login';
      return;
    }
    ref = 'SV-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    const c = cost(S[id]);
    bk.unshift({
      s: id,
      ref,
      ci,
      co,
      t: c.t,
      guests: g,
      location: S[id]?.l || '',
      stayName: S[id]?.n || '',
      guestName: v('n'),
      guestEmail: v('e'),
      promoCode,
      discount: c.d,
      createdAt: new Date().toISOString()
    });
  }

  saveState();
  location.hash = 'confirmed';
};

const conf = () => {
  if (!ref) { location.hash = 'home'; return ''; }
  const s = S[id];
  return nav('') + `<main class="w cf"><div class="ok">✓</div><h1>Booking confirmed</h1><p class="mu">We’ve emailed your details. Reference <b>${ref}</b></p><div class="box"><h3>${s.n}</h3><p class="mu">${s.l}</p><div class="row"><span>Check-in</span><b>${bk[0].ci}</b></div><div class="row"><span>Check-out</span><b>${bk[0].co}</b></div><div class="row tt"><b>Total paid</b><b>${m(bk[0].t)}</b></div></div><a class="btn" href="#profile">View my bookings</a> <a class="btn o" href="#home">Back to home</a></main>` + foot;
};

const auth = md => {
  const s = md == 'signup';
  return nav('') + `<main class="w au"><div class="ap"><h2 style="margin-top:0">Unlock member rates</h2><p>Up to 20% off hotels and villas, free cancellation on flexible stays and 2× points on every trip.</p><blockquote>“StayVista unlocked member rates that saved us $2,295 on our Maldives vacation.”<br><small>Sarah &amp; David Miller</small></blockquote><p><b>2M+</b> guests · <b>120+</b> countries · <b>4.9/5</b> rating</p></div><form class="box" novalidate onsubmit="sub(event,${s})">${authNotice ? `<div class="ban" style="margin-bottom:12px">${E(authNotice)}</div>` : ''}<h1 style="margin-top:0">${s ? 'Create your account' : 'Welcome back'}</h1>${s ? fld('n', 'Full name', 'text', '', 'name') : ''}${fld('e', 'Email address', 'email', '', 'email')}<label class="fd">Password<input name="p" type="password" autocomplete="${s ? 'new-password' : 'current-password'}" aria-describedby="er-p"><span class="er" id="er-p"></span></label>${s ? '<small>Use at least 8 characters.</small>' : ''}<button class="btn f">${s ? 'Create account' : 'Log in'}</button><p class="mu">${s ? 'Already a member? <a class="lk" href="#login">Log in</a>' : 'New here? <a class="lk" href="#signup">Create an account</a>'}</p></form></main>` + foot;
};

const sub = async (e, s) => {
  e.preventDefault();
  const f = e.target, er = {};
  if (s && f.n.value.trim().length < 2) er.n = 'Enter your full name.';
  if (!/^\S+@\S+\.\S+$/.test(f.e.value)) er.e = 'Enter a valid email address.';
  if (f.p.value.length < 8) er.p = 'Password must be at least 8 characters.';
  ['n', 'e', 'p'].forEach(k => { const x = $('#er-' + k); if (x) x.textContent = er[k] || ''; });
  const ks = Object.keys(er);
  if (ks.length) { f[ks[0]].focus(); return; }

  const emailVal = f.e.value.trim().toLowerCase();
  const fallbackName = emailVal.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  const nameVal = s ? f.n.value.trim() : fallbackName;

  try {
    const endpoint = s ? '/auth/signup' : '/auth/login';
    const payload = s ? { name: nameVal, email: emailVal, password: f.p.value } : { email: emailVal, password: f.p.value };
    const data = await api(endpoint, { method: 'POST', body: JSON.stringify(payload) });
    token = data.token || '';
    nm = data.user?.name || nameVal;
    em = data.user?.email || emailVal;
    bk = Array.isArray(data.user?.bookings)
      ? data.user.bookings.map(b => ({
          s: b.stay_id ?? b.s ?? 0,
          ref: b.ref,
          ci: b.ci,
          co: b.co,
          t: b.total ?? b.t,
          guests: b.guests || 2,
          location: b.location || S[b.stay_id ?? b.s ?? 0]?.l || '',
          stayName: b.stayName || b.stay_name || S[b.stay_id ?? b.s ?? 0]?.n || '',
          guestName: b.guestName || b.guest_name || '',
          guestEmail: b.guestEmail || b.guest_email || '',
          promoCode: b.promoCode || b.promo_code || '',
          discount: b.discount || 0,
          createdAt: b.createdAt || b.created_at || ''
        }))
      : [];
    expBk = Array.isArray(data.user?.expBookings) ? data.user.expBookings : [];
    sv = new Set(Array.isArray(data.user?.savedStays) ? data.user.savedStays : []);
  } catch (err) {
    const target = s && /exists/i.test(err.message) ? '#er-e' : '#er-p';
    if ($(target)) $(target).textContent = err.message || 'Authentication failed.';
    return;
  }

  authNotice = '';
  u = 1;
  profSaved = false;
  profErr = '';
  cancelMsg = '';
  cancelErr = '';
  cancellingRef = '';
  expandedRef = '';
  const dest = (returnTo && returnTo !== 'home') ? returnTo : (q ? 'search' : 'profile');
  returnTo = '';
  saveState();
  location.hash = dest;
};

const saveProfile = async e => {
  e.preventDefault();
  profSaved = false;
  profErr = '';
  const nextName = e.target.n.value.trim() || nm;
  const nextEmail = e.target.e.value.trim().toLowerCase() || em;

  try {
    if (token) {
      const data = await api('/profile', {
        method: 'PATCH',
        body: JSON.stringify({ name: nextName, email: nextEmail })
      });
      nm = data.user?.name || nextName;
      em = data.user?.email || nextEmail;
    } else {
      nm = nextName;
      em = nextEmail;
    }
    profSaved = true;
  } catch (err) {
    profErr = err.message || 'Could not update profile.';
  }

  saveState();
  render(1);
};

const toggleBookingDetails = bookingRef => {
  expandedRef = expandedRef === bookingRef ? '' : bookingRef;
  render(1);
};

const stayNights = b => {
  const diff = Math.round((new Date(b.co) - new Date(b.ci)) / 864e5);
  return Number.isFinite(diff) && diff > 0 ? diff : 1;
};

const cancelBooking = async bookingRef => {
  if (cancellingRef) return;
  cancelMsg = '';
  cancelErr = '';
  cancellingRef = bookingRef;
  render(1);

  try {
    await wait(900);
    if (token) {
      const data = await api(`/bookings/${encodeURIComponent(bookingRef)}`, { method: 'DELETE' });
      bk = Array.isArray(data.bookings) ? data.bookings : bk.filter(item => item.ref !== bookingRef);
    } else {
      bk = bk.filter(item => item.ref !== bookingRef);
    }
    if (expandedRef === bookingRef) expandedRef = '';
    cancelMsg = `Booking ${bookingRef} cancelled and refund initiated.`;
    saveState();
  } catch (err) {
    cancelErr = err.message || 'Could not cancel booking.';
  } finally {
    cancellingRef = '';
    render(1);
  }
};

const prof = () => {
  if (!u) { startAuth('login'); return ''; }
  const hasAnyBooking = bk.length > 0 || expBk.length > 0;
  return nav('') + `<main class="w"><div class="box ph"><div class="avl">${ini()}</div><div><h1 style="margin:0">${E(nm)}</h1><p class="mu" style="margin:0">${E(em)}</p></div><button class="btn o" style="margin-left:auto" onclick="u=0;token='';bk=[];expBk=[];sv=new Set();profSaved=false;profErr='';cancelMsg='';cancelErr='';cancellingRef='';expandedRef='';saveState();location.hash='home'">Log out</button></div><div class="g2"><section><h2>Personal details</h2><form class="box" onsubmit="saveProfile(event)">${profSaved ? '<div class="okban" style="margin-bottom:12px">✓ Profile updated.</div>' : ''}${profErr ? `<div class="ban" style="margin-bottom:12px">${E(profErr)}</div>` : ''}${fld('n', 'Full name', 'text', nm, 'name')}${fld('e', 'Email', 'email', em, 'email')}<button class="btn">Save changes</button></form></section><section><h2>Bookings</h2>${cancelMsg ? `<div class="okban" style="margin-bottom:12px">✓ ${E(cancelMsg)}</div>` : ''}${cancelErr ? `<div class="ban" style="margin-bottom:12px">${E(cancelErr)}</div>` : ''}${hasAnyBooking ? `
    ${bk.map(b => {
      const stayObj = S[b.s] || {};
      const title = b.stayName || stayObj.n || 'Stay';
      const loc = b.location || stayObj.l || 'Destination';
      const guestsCount = b.guests || 2;
      const isOpen = expandedRef === b.ref;
      const bookedDate = b.createdAt ? new Date(b.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recently';
      return `<div class="box">
        <div class="row"><b>${E(title)} · Stay</b><b>${m(b.t)}</b></div>
        <div class="row mu"><span>${E(loc)} · ${guestsCount} ${guestsCount === 1 ? 'guest' : 'guests'}</span><span>${b.co < '2026-12-14' ? 'Completed' : 'Upcoming'} · ${E(b.ref)}</span></div>
        <div class="row" style="margin-top:10px;gap:8px;justify-content:flex-start;flex-wrap:wrap">
          <button type="button" class="btn o sm" onclick="toggleBookingDetails('${E(b.ref)}')">${isOpen ? 'Hide details' : 'View details'}</button>
          ${b.co >= '2026-12-14' ? `<button type="button" class="btn o sm" ${cancellingRef === b.ref ? 'disabled' : ''} onclick="cancelBooking('${E(b.ref)}')">${cancellingRef === b.ref ? 'Cancelling…' : 'Cancel booking'}</button>` : ''}
        </div>
        ${isOpen ? `<div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--b);font-size:14px">
          <div class="row"><span>Location</span><b>${E(loc)}</b></div>
          <div class="row"><span>Check-in – Check-out</span><b>${E(b.ci)} → ${E(b.co)} (${stayNights(b)} nights)</b></div>
          <div class="row"><span>Guests</span><b>${guestsCount} ${guestsCount === 1 ? 'person' : 'people'}</b></div>
          ${b.guestName ? `<div class="row"><span>Guest name</span><span>${E(b.guestName)}</span></div>` : ''}
          ${b.guestEmail ? `<div class="row"><span>Guest email</span><span>${E(b.guestEmail)}</span></div>` : ''}
          ${b.promoCode ? `<div class="row"><span>Promo applied</span><span>${E(b.promoCode)}${b.discount ? ` (−${m(b.discount)})` : ''}</span></div>` : ''}
          <div class="row"><span>Booked on</span><span>${E(bookedDate)}</span></div>
          <div class="row"><span>Reference</span><code>${E(b.ref)}</code></div>
        </div>` : ''}
      </div>`;
    }).join('')}
    ${expBk.map(eb => {
      const expTitle = eb.experienceName || eb.n || 'Experience';
      const expGuests = eb.guests || 1;
      const expTotal = eb.t ?? eb.total ?? 0;
      return `<div class="box">
        <div class="row"><b>${E(expTitle)} · Experience</b><b>${m(expTotal)}</b></div>
        <div class="row mu"><span>${E(eb.location || '')}${eb.experienceDate ? ` · ${E(eb.experienceDate)}` : ''} · ${expGuests} ${expGuests === 1 ? 'guest' : 'guests'}</span><span>Confirmed · ${E(eb.ref)}</span></div>
      </div>`;
    }).join('')}
  ` : '<p class="mu">No bookings yet.</p>'}</section></div><h2>Saved stays</h2>${sv.size ? `<div class="g3">${[...sv].map(card).join('')}</div>` : '<p class="mu">No saved stays yet. Tap ♥ on any stay to save it.</p>'}</main>` + foot;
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

const render = async k => {
  const h = location.hash.slice(1);
  if (h !== 'login' && h !== 'signup') authNotice = '';
  if (h === 'search' && q.trim()) await geocodePlace(q);
  $('#app').innerHTML = (R[h] || home)();
  if (!k) scrollTo(0, 0);
  if (h === 'search') initSearchMap();
  else if (h === 'stay') initDetailMap(S[id]);
};

addEventListener('hashchange', () => render());
render();