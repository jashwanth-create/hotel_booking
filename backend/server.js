const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const app = express();
const PORT = process.env.PORT || 4000;
const db = new DatabaseSync(path.join(__dirname, 'stayvista.sqlite'));

const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map(s => s.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, cb) {
    if (!origin || !allowedOrigins.length || allowedOrigins.includes(origin)) {
      return cb(null, true);
    }
    return cb(new Error('Not allowed by CORS'));
  },
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-auth-token']
}));

app.use(express.json());

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS stays (
    id INTEGER PRIMARY KEY,
    n TEXT NOT NULL,
    l TEXT NOT NULL,
    p INTEGER NOT NULL,
    r REAL NOT NULL,
    lat REAL NOT NULL,
    lng REAL NOT NULL,
    img TEXT NOT NULL,
    gal_json TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS experiences (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    n TEXT NOT NULL,
    l TEXT NOT NULL,
    cat TEXT NOT NULL,
    dur TEXT NOT NULL,
    p INTEGER NOT NULL,
    r REAL NOT NULL,
    img TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS deals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    stay_id INTEGER NOT NULL,
    tag TEXT NOT NULL,
    code TEXT NOT NULL,
    old_p INTEGER NOT NULL,
    new_p INTEGER NOT NULL,
    desc TEXT NOT NULL,
    FOREIGN KEY (stay_id) REFERENCES stays(id)
  );

  CREATE TABLE IF NOT EXISTS promos (
    code TEXT PRIMARY KEY,
    type TEXT NOT NULL,
    val REAL NOT NULL,
    label TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS faqs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cat TEXT NOT NULL,
    q TEXT NOT NULL,
    a TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    token TEXT UNIQUE NOT NULL
  );

  CREATE TABLE IF NOT EXISTS saved_stays (
    user_id TEXT NOT NULL,
    stay_id INTEGER NOT NULL,
    PRIMARY KEY (user_id, stay_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (stay_id) REFERENCES stays(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS bookings (
    ref TEXT PRIMARY KEY,
    user_id TEXT,
    stay_id INTEGER NOT NULL,
    stay_name TEXT NOT NULL,
    location TEXT NOT NULL,
    guest_name TEXT NOT NULL,
    guest_email TEXT NOT NULL,
    ci TEXT NOT NULL,
    co TEXT NOT NULL,
    guests INTEGER NOT NULL,
    promo_code TEXT,
    discount INTEGER NOT NULL DEFAULT 0,
    total INTEGER NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS experience_bookings (
    ref TEXT PRIMARY KEY,
    user_id TEXT,
    experience_name TEXT NOT NULL,
    location TEXT NOT NULL,
    experience_date TEXT NOT NULL,
    guests INTEGER NOT NULL,
    total INTEGER NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS tickets (
    id TEXT PRIMARY KEY,
    topic TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
`);

// Ensure columns exist if upgrading an existing SQLite file
const expCols = db.prepare("PRAGMA table_info('experience_bookings')").all().map(c => c.name);
if (!expCols.includes('user_id')) {
  db.exec('ALTER TABLE experience_bookings ADD COLUMN user_id TEXT');
}
if (!expCols.includes('experience_date')) {
  db.exec("ALTER TABLE experience_bookings ADD COLUMN experience_date TEXT NOT NULL DEFAULT ''");
}

const HERO_IMG = 'https://images.unsplash.com/photo-1571984405176-5958bd9ac31d?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';
const DEST_IMGS = {
  Bali: 'https://images.pexels.com/photos/32719062/pexels-photo-32719062.jpeg?cs=srgb&dl=pexels-agus-jaya-2153430597-32719062.jpg&fm=jpg',
  Santorini: 'https://images.unsplash.com/photo-1785943013943-d05eb858c964?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  Tokyo: 'https://images.unsplash.com/photo-1782307873132-2c713c11c1a6?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  Maldives: 'https://so-hotels.com/wp-content/uploads/sites/19/2024/03/so-maldives-water-villas-intro-650x800-1.jpg'
};

if (db.prepare('SELECT COUNT(*) AS c FROM stays').get().c === 0) {
  const seedStays = [
    [
      0,
      'Seaside Paradise Villa',
      'Seminyak, Bali',
      145,
      4.8,
      -8.6913,
      115.1686,
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/699658531.jpg?k=a83a308a341159f4038f0f45597b8a8c1011bcbe3878ba290515c0c7a8982b69&o=',
      [
        'https://cf.bstatic.com/xdata/images/hotel/max1024x768/699658531.jpg?k=a83a308a341159f4038f0f45597b8a8c1011bcbe3878ba290515c0c7a8982b69&o=',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80'
      ]
    ],
    [
      1,
      'Jungle Retreat Lodge',
      'Ubud, Bali',
      210,
      4.9,
      -8.5069,
      115.2625,
      'https://images.trvl-media.com/lodging/7000000/6150000/6141600/6141502/961cfd8c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
      [
        'https://images.trvl-media.com/lodging/7000000/6150000/6141600/6141502/961cfd8c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
        'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
      ]
    ],
    [
      2,
      'Oceanfront Villa Seminyak',
      'Seminyak, Bali',
      420,
      4.95,
      -8.6865,
      115.1585,
      'https://media.vrbo.com/lodging/100000000/99630000/99621800/99621724/1128ddce.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
      [
        'https://media.vrbo.com/lodging/100000000/99630000/99621800/99621724/1128ddce.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
        'https://samui-island-realty.com/wp-content/smush-webp/2026/10/Modern-Tropical-Villa-2-1170x689.jpeg.webp',
        'https://images.trvl-media.com/lodging/34000000/33660000/33657300/33657267/a78ad121.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
        'https://www.maisonvalentina.net/blog/wp-content/uploads/2017/08/naples-fl-bathroom-with-a-long-view-over-gulf-of-mexico-7.jpg',
        'https://images.trvl-media.com/lodging/39000000/38110000/38105700/38105627/ee0cfa6c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill'
      ]
    ],
    [
      3,
      'Royal Palm Resort',
      'Nusa Dua, Bali',
      320,
      4.7,
      -8.8005,
      115.2333,
      'https://images.pexels.com/photos/32719062/pexels-photo-32719062.jpeg?cs=srgb&dl=pexels-agus-jaya-2153430597-32719062.jpg&fm=jpg',
      [
        'https://images.pexels.com/photos/32719062/pexels-photo-32719062.jpeg?cs=srgb&dl=pexels-agus-jaya-2153430597-32719062.jpg&fm=jpg',
        'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1561501900-3701fa6a0864?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80'
      ]
    ],
    [
      4,
      'Caldera Cliff Cave Suite',
      'Oia, Santorini',
      290,
      4.9,
      36.4618,
      25.3753,
      'https://santorinidave.com/wp-content/uploads/2025/09/me-at-the-katikies-infinity-pool.jpeg',
      [
        'https://santorinidave.com/wp-content/uploads/2025/09/me-at-the-katikies-infinity-pool.jpeg',
        'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?auto=format&fit=crop&w=1200&q=80'
      ]
    ],
    [
      5,
      'Aegean Sunset Horizon Villa',
      'Fira, Santorini',
      360,
      4.85,
      36.4166,
      25.4324,
      'https://images.unsplash.com/photo-1785943013943-d05eb858c964?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      [
        'https://images.unsplash.com/photo-1785943013943-d05eb858c964?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=80'
      ]
    ],
    [
      6,
      'Shinjuku Sky Tower Hotel',
      'Shinjuku, Tokyo',
      240,
      4.8,
      35.6938,
      139.7034,
      'https://ak-d.tripcdn.com/images/1mi1p224x9ax5vn8bFAA2.jpg?proc=source/trip',
      [
        'https://ak-d.tripcdn.com/images/1mi1p224x9ax5vn8bFAA2.jpg?proc=source/trip',
        'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1590490360182-c33db5773342?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80'
      ]
    ],
    [
      7,
      'Ginza Neon Panorama Suite',
      'Ginza, Tokyo',
      275,
      4.75,
      35.6717,
      139.7649,
      'https://images.unsplash.com/photo-1782307873132-2c713c11c1a6?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      [
        'https://images.unsplash.com/photo-1782307873132-2c713c11c1a6?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80'
      ]
    ],
    [
      8,
      'Emerald Lagoon Water Villa',
      'Baa Atoll, Maldives',
      480,
      4.95,
      5.1456,
      73.0812,
      'https://www.joali.com/media/bxxhqlqe/joali_sunsetluxuryvilla_18_2000.jpg?format=webp&v=1698418377',
      [
        'https://www.joali.com/media/bxxhqlqe/joali_sunsetluxuryvilla_18_2000.jpg?format=webp&v=1698418377',
        'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1573843981894-066e7413cb96?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1505881502353-a1986add3762?auto=format&fit=crop&w=1200&q=80'
      ]
    ],
    [
      9,
      'Coral Reef Overwater Bungalow',
      'North Male, Maldives',
      390,
      4.9,
      4.3519,
      73.5093,
      'https://so-hotels.com/wp-content/uploads/sites/19/2024/03/so-maldives-water-villas-intro-650x800-1.jpg',
      [
        'https://so-hotels.com/wp-content/uploads/sites/19/2024/03/so-maldives-water-villas-intro-650x800-1.jpg',
        'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80'
      ]
    ]
  ];

  const insStay = db.prepare('INSERT INTO stays (id, n, l, p, r, lat, lng, img, gal_json) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
  seedStays.forEach(s => insStay.run(s[0], s[1], s[2], s[3], s[4], s[5], s[6], s[7], JSON.stringify(s[8])));

  const insExp = db.prepare('INSERT INTO experiences (n, l, cat, dur, p, r, img) VALUES (?, ?, ?, ?, ?, ?, ?)');
  [
    ['Mount Batur Sunrise Volcano Trek', 'Kintamani, Bali', 'Adventure', '6 hours', 55, 4.9, 'https://mytravelindonesia.com/Media/mytravel/images/Adventure-content-4.jpg'],
    ['Traditional Balinese Market & Cooking Class', 'Ubud, Bali', 'Culinary', '4 hours', 48, 4.95, 'https://balistarisland.com/wp-content/uploads/2026/10/bali-cooking-class-1.webp'],
    ['Nusa Penida Coral Reef Snorkeling Safari', 'Nusa Penida, Bali', 'Water', '7 hours', 75, 4.85, 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80'],
    ['Jungle Flower Bath & Holistic Spa Ritual', 'Ubud, Bali', 'Wellness', '2.5 hours', 90, 4.9, 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80'],
    ['Uluwatu Sunset Cliff & Kecak Dance Tour', 'Uluwatu, Bali', 'Adventure', '5 hours', 42, 4.75, HERO_IMG],
    ['Private Seminyak Sunset Yacht Cruise', 'Seminyak, Bali', 'Water', '3 hours', 130, 4.88, DEST_IMGS.Bali],
    ['Coorg Coffee Estate & Misty Trail Walk', 'Coorg, India', 'Adventure', '4 hours', 38, 4.85, 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80']
  ].forEach(x => insExp.run(...x));

  const insDeal = db.prepare('INSERT INTO deals (stay_id, tag, code, old_p, new_p, desc) VALUES (?, ?, ?, ?, ?, ?)');
  [
    [2, '25% OFF', 'OCEAN25', 420, 315, 'Complimentary airport pickup & daily floating breakfast included.'],
    [4, '20% OFF', 'SANTORINI20', 290, 232, 'Caldera infinity pool access and private sunset terrace in Oia.'],
    [8, 'SAVE $50', 'STAY50', 480, 430, 'Overwater villa escape with coral reef snorkel gear included.']
  ].forEach(d => insDeal.run(...d));

  const insPromo = db.prepare('INSERT INTO promos (code, type, val, label) VALUES (?, ?, ?, ?)');
  [
    ['OCEAN25', 'pct', 0.25, '25% off stay'],
    ['SANTORINI20', 'pct', 0.20, '20% off stay'],
    ['UBUD20', 'pct', 0.20, '20% off stay'],
    ['CLIFF45', 'flat', 45, '$45 off'],
    ['STAY50', 'flat', 50, '$50 off']
  ].forEach(p => insPromo.run(...p));

  const insFaq = db.prepare('INSERT INTO faqs (cat, q, a) VALUES (?, ?, ?)');
  [
    ['Bookings', 'How do I modify or cancel my reservation?', 'Go to your Profile page under Bookings. Most stays offer free cancellation up to 5 days before check-in with an instant refund to your original payment method.'],
    ['Payments', 'When will my card be charged?', 'Your card is authorized and charged once you click "Pay and confirm" at checkout. You will immediately receive a booking reference code.'],
    ['Payments', 'How do I apply a promo code from the Deals section?', 'Copy any promo code on the Deals page and enter it in the Promo Code box on the Checkout page to discount your total right away.'],
    ['Stays', 'What are standard check-in and check-out times?', 'Standard check-in starts at 2:00 PM and check-out is by 11:00 AM. Early check-in can be requested directly with your host 24 hours prior.'],
    ['Safety', 'Are all villas and hosts verified?', 'Yes. Every StayVista property undergoes an in-person inspection for cleanliness, Wi-Fi reliability, and safety compliance before listing.']
  ].forEach(f => insFaq.run(...f));
}

const hashPass = (pass, salt = crypto.randomBytes(16).toString('hex')) =>
  `${salt}:${crypto.scryptSync(pass, salt, 64).toString('hex')}`;

const verifyPass = (pass, stored) => {
  const [salt, key] = (stored || '').split(':');
  if (!salt || !key) return false;
  return crypto.timingSafeEqual(Buffer.from(key, 'hex'), crypto.scryptSync(pass, salt, 64));
};

const nightsBetween = (ci, co) => {
  const diff = Math.round((new Date(co) - new Date(ci)) / 864e5);
  return Number.isFinite(diff) && diff > 0 ? diff : 1;
};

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

const isStayNearbyExp = (expLoc, stayObj) => {
  const expParts = String(expLoc || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
  const stayParts = String(stayObj?.l || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);

  // Check shared region/country/city parts
  if (expParts.some(ep => stayParts.some(sp => sp.includes(ep) || ep.includes(sp)))) {
    return true;
  }

  const expCoords = resolveCoords(expLoc);
  if (
    expCoords &&
    Number.isFinite(Number(stayObj?.lat)) &&
    Number.isFinite(Number(stayObj?.lng))
  ) {
    return distanceKm(expCoords.lat, expCoords.lng, Number(stayObj.lat), Number(stayObj.lng)) <= 80;
  }

  return false;
};

const isDateInStayRange = (expDate, ci, co) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(expDate || '')) return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ci || '') || !/^\d{4}-\d{2}-\d{2}$/.test(co || '')) return false;
  return expDate >= ci && expDate <= co;
};

const calculateQuote = (stayPrice, ci, co, code) => {
  const nights = nightsBetween(ci, co);
  const accommodation = stayPrice * nights;
  const cleanCode = String(code || '').trim().toUpperCase();
  const promo = cleanCode ? db.prepare('SELECT * FROM promos WHERE code = ?').get(cleanCode) : null;

  let discount = 0;
  if (promo) {
    const raw = promo.type === 'pct' ? Math.round(accommodation * promo.val) : promo.val;
    discount = Math.min(accommodation, raw);
  }

  const subtotal = Math.max(0, accommodation - discount);
  const cleaningFee = 60;
  const serviceFee = Math.round(subtotal * 0.12);
  const total = subtotal + cleaningFee + serviceFee;

  return {
    nights,
    accommodation,
    discount,
    cleaningFee,
    serviceFee,
    total,
    promoCode: promo ? cleanCode : '',
    promoLabel: promo ? promo.label : ''
  };
};

const getUserSavedStays = userId =>
  db.prepare('SELECT stay_id FROM saved_stays WHERE user_id = ? ORDER BY stay_id ASC').all(userId).map(r => r.stay_id);

const formatBookingRow = b => ({
  s: b.stay_id,
  ref: b.ref,
  ci: b.ci,
  co: b.co,
  t: b.total,
  guests: b.guests || 2,
  location: b.location || '',
  stayName: b.stay_name || '',
  guestName: b.guest_name || '',
  guestEmail: b.guest_email || '',
  promoCode: b.promo_code || '',
  discount: b.discount || 0,
  createdAt: b.created_at || ''
});

const formatExpBookingRow = b => ({
  kind: 'experience',
  ref: b.ref,
  experienceName: b.experience_name,
  location: b.location || '',
  experienceDate: b.experience_date || '',
  guests: b.guests || 1,
  t: b.total,
  createdAt: b.created_at || ''
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, engine: 'SQLite', service: 'StayVista API' });
});

app.get('/api/stays', (req, res) => {
  const q = `%${String(req.query.q || '').trim().toLowerCase()}%`;
  const maxPrice = Number(req.query.maxPrice) || 500;
  const minRating = Number(req.query.minRating) || 0;
  const sort = String(req.query.sort || 'rec');

  const orderBy = sort === 'p' ? 'p ASC' : sort === 'r' ? 'r DESC' : 'id ASC';
  const rows = db.prepare(`
    SELECT * FROM stays
    WHERE (LOWER(l) LIKE ? OR LOWER(n) LIKE ?) AND p <= ? AND r >= ?
    ORDER BY ${orderBy}
  `).all(q, q, maxPrice, minRating);

  res.json({ stays: rows.map(r => ({ ...r, gal: JSON.parse(r.gal_json) })) });
});

app.get('/api/experiences', (req, res) => {
  const cat = String(req.query.cat || 'All');
  const rows = cat === 'All'
    ? db.prepare('SELECT * FROM experiences ORDER BY id ASC').all()
    : db.prepare('SELECT * FROM experiences WHERE cat = ? ORDER BY id ASC').all(cat);
  res.json({ experiences: rows });
});

app.post('/api/experiences/book', (req, res) => {
  const { experienceName, guests, experienceDate } = req.body || {};
  const exp = db.prepare('SELECT * FROM experiences WHERE n = ?').get(experienceName);
  if (!exp) return res.status(404).json({ error: 'Experience not found' });

  const chosenDate = String(experienceDate || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(chosenDate)) {
    return res.status(400).json({ error: 'Please select a valid experience date.' });
  }

  const allStays = db.prepare('SELECT * FROM stays').all();
  const nearbyStays = allStays.filter(st => isStayNearbyExp(exp.l, st));
  const recommendedStay = nearbyStays[0] || null;

  const token = req.header('x-auth-token');
  const user = token ? db.prepare('SELECT * FROM users WHERE token = ?').get(token) : null;

  const userStayBookings = user
    ? db.prepare('SELECT * FROM bookings WHERE user_id = ?').all(user.id)
    : [];

  const matchingBooking = userStayBookings.find(b => {
    const stayObj = allStays.find(s => s.id === b.stay_id) || { l: b.location };
    return isStayNearbyExp(exp.l, stayObj) && isDateInStayRange(chosenDate, b.ci, b.co);
  });

  if (!matchingBooking) {
    return res.status(403).json({
      requiresStayBooking: true,
      noNearbyStay: !recommendedStay,
      recommendedStayId: recommendedStay ? recommendedStay.id : null,
      recommendedStay: recommendedStay
        ? { id: recommendedStay.id, n: recommendedStay.n, l: recommendedStay.l }
        : null,
      error: recommendedStay
        ? `Book "${recommendedStay.n}" (${recommendedStay.l}) covering ${chosenDate} before booking this experience.`
        : 'No nearby stays found'
    });
  }

  const gCount = Math.max(1, Number(guests) || 1);
  const booking = {
    ref: 'SV-EXP-' + crypto.randomBytes(3).toString('hex').toUpperCase(),
    userId: user ? user.id : null,
    experienceName: exp.n,
    location: exp.l,
    experienceDate: chosenDate,
    guests: gCount,
    total: exp.p * gCount,
    createdAt: new Date().toISOString()
  };

  db.prepare(`
    INSERT INTO experience_bookings (ref, user_id, experience_name, location, experience_date, guests, total, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    booking.ref, booking.userId, booking.experienceName, booking.location,
    booking.experienceDate, booking.guests, booking.total, booking.createdAt
  );

  res.status(201).json({ booking });
});

app.get('/api/deals', (_req, res) => {
  const deals = db.prepare(`
    SELECT d.*, s.n AS stay_name, s.l AS stay_location, s.r AS stay_rating, s.img AS stay_img
    FROM deals d JOIN stays s ON s.id = d.stay_id
    ORDER BY d.id ASC
  `).all();
  res.json({ deals });
});

app.post('/api/promos/validate', (req, res) => {
  const { code, stayId, ci, co } = req.body || {};
  const cleanCode = String(code || '').trim().toUpperCase();
  const promo = db.prepare('SELECT * FROM promos WHERE code = ?').get(cleanCode);
  if (!promo) return res.status(400).json({ valid: false, error: 'Invalid promo code.' });

  const stay = db.prepare('SELECT * FROM stays WHERE id = ?').get(Number(stayId)) || db.prepare('SELECT * FROM stays LIMIT 1').get();
  const quote = calculateQuote(stay.p, ci || '2026-12-18', co || '2026-12-21', cleanCode);
  res.json({ valid: true, promo, quote });
});

app.get('/api/help', (req, res) => {
  const q = `%${String(req.query.q || '').trim().toLowerCase()}%`;
  const faqs = db.prepare('SELECT * FROM faqs WHERE LOWER(q) LIKE ? OR LOWER(a) LIKE ? OR LOWER(cat) LIKE ?').all(q, q, q);
  res.json({ faqs });
});

app.post('/api/help/ticket', (req, res) => {
  const { topic, message } = req.body || {};
  if (!message || String(message).trim().length < 5) {
    return res.status(400).json({ error: 'Please provide at least 5 characters.' });
  }
  const ticket = {
    id: 'TKT-' + crypto.randomBytes(3).toString('hex').toUpperCase(),
    topic: topic || 'General inquiry',
    message: String(message).trim(),
    createdAt: new Date().toISOString()
  };
  db.prepare('INSERT INTO tickets (id, topic, message, created_at) VALUES (?, ?, ?, ?)').run(
    ticket.id, ticket.topic, ticket.message, ticket.createdAt
  );
  res.status(201).json({ ticket });
});

app.post('/api/auth/signup', (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || String(name).trim().length < 2) return res.status(400).json({ error: 'Full name is required.' });
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: 'Valid email is required.' });
  if (!password || String(password).length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters.' });

  const normEmail = email.trim().toLowerCase();
  if (db.prepare('SELECT id FROM users WHERE email = ?').get(normEmail)) {
    return res.status(409).json({ error: 'An account with this email already exists.' });
  }

  const id = crypto.randomUUID();
  const token = crypto.randomBytes(24).toString('hex');
  const cleanName = name.trim();
  db.prepare('INSERT INTO users (id, name, email, password_hash, token) VALUES (?, ?, ?, ?, ?)').run(
    id, cleanName, normEmail, hashPass(password), token
  );
  res.status(201).json({ token, user: { name: cleanName, email: normEmail, bookings: [], expBookings: [], savedStays: [] } });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: 'Enter a valid email address.' });
  if (!password || String(password).length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters.' });

  const normEmail = email.trim().toLowerCase();
  let user = db.prepare('SELECT * FROM users WHERE email = ?').get(normEmail);
  const newToken = crypto.randomBytes(24).toString('hex');

  if (!user) {
    const id = crypto.randomUUID();
    const derivedName = normEmail.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    db.prepare('INSERT INTO users (id, name, email, password_hash, token) VALUES (?, ?, ?, ?, ?)').run(
      id, derivedName, normEmail, hashPass(password), newToken
    );
    user = { id, name: derivedName, email: normEmail, token: newToken };
  } else {
    if (!verifyPass(password, user.password_hash)) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }
    db.prepare('UPDATE users SET token = ? WHERE id = ?').run(newToken, user.id);
    user.token = newToken;
  }

  const bookings = db.prepare('SELECT * FROM bookings WHERE user_id = ? ORDER BY created_at DESC').all(user.id).map(formatBookingRow);
  const expBookings = db.prepare('SELECT * FROM experience_bookings WHERE user_id = ? ORDER BY created_at DESC').all(user.id).map(formatExpBookingRow);
  const savedStays = getUserSavedStays(user.id);
  res.json({ token: user.token, user: { name: user.name, email: user.email, bookings, expBookings, savedStays } });
});

app.patch('/api/profile', (req, res) => {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).json({ error: 'Not authenticated.' });

  const user = db.prepare('SELECT * FROM users WHERE token = ?').get(token);
  if (!user) return res.status(401).json({ error: 'Invalid session token.' });

  const nextName = String(req.body?.name || '').trim();
  const nextEmail = String(req.body?.email || '').trim().toLowerCase();

  if (nextName.length < 2) return res.status(400).json({ error: 'Full name must be at least 2 characters.' });
  if (!/^\S+@\S+\.\S+$/.test(nextEmail)) return res.status(400).json({ error: 'Enter a valid email address.' });

  const taken = db.prepare('SELECT id FROM users WHERE email = ? AND id != ?').get(nextEmail, user.id);
  if (taken) return res.status(409).json({ error: 'That email is already in use by another account.' });

  db.prepare('UPDATE users SET name = ?, email = ? WHERE id = ?').run(nextName, nextEmail, user.id);
  res.json({ user: { name: nextName, email: nextEmail } });
});

app.get('/api/saved-stays', (req, res) => {
  const token = req.header('x-auth-token');
  if (!token) return res.json({ savedStays: [] });
  const user = db.prepare('SELECT id FROM users WHERE token = ?').get(token);
  if (!user) return res.json({ savedStays: [] });
  res.json({ savedStays: getUserSavedStays(user.id) });
});

app.post('/api/saved-stays/toggle', (req, res) => {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).json({ error: 'Not authenticated.' });
  const user = db.prepare('SELECT id FROM users WHERE token = ?').get(token);
  if (!user) return res.status(401).json({ error: 'Invalid session token.' });

  const stayId = Number(req.body?.stayId);
  if (!Number.isInteger(stayId)) return res.status(400).json({ error: 'Invalid stayId.' });

  const exists = db.prepare('SELECT 1 FROM saved_stays WHERE user_id = ? AND stay_id = ?').get(user.id, stayId);
  if (exists) {
    db.prepare('DELETE FROM saved_stays WHERE user_id = ? AND stay_id = ?').run(user.id, stayId);
  } else {
    db.prepare('INSERT OR IGNORE INTO saved_stays (user_id, stay_id) VALUES (?, ?)').run(user.id, stayId);
  }

  res.json({ savedStays: getUserSavedStays(user.id) });
});

app.get('/api/bookings', (req, res) => {
  const token = req.header('x-auth-token');
  if (!token) return res.json({ bookings: [], expBookings: [] });

  const user = db.prepare('SELECT * FROM users WHERE token = ?').get(token);
  if (!user) return res.json({ bookings: [], expBookings: [] });

  const rows = db.prepare('SELECT * FROM bookings WHERE user_id = ? ORDER BY created_at DESC').all(user.id);
  const expRows = db.prepare('SELECT * FROM experience_bookings WHERE user_id = ? ORDER BY created_at DESC').all(user.id);
  res.json({
    bookings: rows.map(formatBookingRow),
    expBookings: expRows.map(formatExpBookingRow)
  });
});

app.post('/api/bookings', (req, res) => {
  const { stayId, guestName, guestEmail, cardNumber, ci, co, guests, promoCode } = req.body || {};
  const digits = String(cardNumber || '').replace(/\s/g, '');
  if (!guestName || String(guestName).trim().length < 2) return res.status(400).json({ error: 'Enter the guest’s full name.' });
  if (!/^\d{16}$/.test(digits)) return res.status(400).json({ error: 'Enter a valid 16-digit card number.' });
  if (digits.endsWith('0000')) return res.status(402).json({ error: 'Your payment was declined. Try another card or contact your bank.' });

  const stay = db.prepare('SELECT * FROM stays WHERE id = ?').get(Number(stayId)) || db.prepare('SELECT * FROM stays LIMIT 1').get();
  const quote = calculateQuote(stay.p, ci || '2026-12-18', co || '2026-12-21', promoCode);

  const token = req.header('x-auth-token');
  let user = token ? db.prepare('SELECT * FROM users WHERE token = ?').get(token) : null;
  if (!user && guestEmail) {
    user = db.prepare('SELECT * FROM users WHERE email = ?').get(String(guestEmail).trim().toLowerCase());
  }

  const booking = {
    ref: 'SV-' + crypto.randomBytes(3).toString('hex').toUpperCase(),
    userId: user ? user.id : null,
    stayId: stay.id,
    stayName: stay.n,
    location: stay.l,
    guestName: guestName.trim(),
    guestEmail: (guestEmail || '').trim(),
    ci: ci || '2026-12-18',
    co: co || '2026-12-21',
    guests: Number(guests) || 2,
    promoCode: quote.promoCode,
    discount: quote.discount,
    total: quote.total,
    createdAt: new Date().toISOString()
  };

  db.exec('BEGIN');
  try {
    db.prepare(`
      INSERT INTO bookings (ref, user_id, stay_id, stay_name, location, guest_name, guest_email, ci, co, guests, promo_code, discount, total, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      booking.ref, booking.userId, booking.stayId, booking.stayName, booking.location,
      booking.guestName, booking.guestEmail, booking.ci, booking.co, booking.guests,
      booking.promoCode, booking.discount, booking.total, booking.createdAt
    );
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    return res.status(500).json({ error: 'Failed to save booking.' });
  }

  res.status(201).json({
    booking: formatBookingRow({
      stay_id: booking.stayId,
      ref: booking.ref,
      ci: booking.ci,
      co: booking.co,
      total: booking.total,
      guests: booking.guests,
      location: booking.location,
      stay_name: booking.stayName,
      guest_name: booking.guestName,
      guest_email: booking.guestEmail,
      promo_code: booking.promoCode,
      discount: booking.discount,
      created_at: booking.createdAt
    }),
    quote
  });
});

app.delete('/api/bookings/:ref', (req, res) => {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).json({ error: 'Not authenticated.' });

  const user = db.prepare('SELECT id FROM users WHERE token = ?').get(token);
  if (!user) return res.status(401).json({ error: 'Invalid session token.' });

  const bookingRef = String(req.params.ref || '').trim();
  const existing = db.prepare('SELECT ref, user_id FROM bookings WHERE ref = ?').get(bookingRef);
  if (!existing) return res.status(404).json({ error: 'Booking not found.' });
  if (existing.user_id !== user.id) return res.status(403).json({ error: 'Not allowed to cancel this booking.' });

  db.prepare('DELETE FROM bookings WHERE ref = ? AND user_id = ?').run(bookingRef, user.id);
  const rows = db.prepare('SELECT * FROM bookings WHERE user_id = ? ORDER BY created_at DESC').all(user.id);

  res.json({
    cancelledRef: bookingRef,
    bookings: rows.map(formatBookingRow)
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`StayVista SQLite API running at http://localhost:${PORT}`);
});