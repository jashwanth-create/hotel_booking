const { pool } = require('./db');

const HERO_IMG = 'https://images.unsplash.com/photo-1571984405176-5958bd9ac31d?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';
const DEST_IMGS = {
  Bali: 'https://images.pexels.com/photos/32719062/pexels-photo-32719062.jpeg?cs=srgb&dl=pexels-agus-jaya-2153430597-32719062.jpg&fm=jpg',
  Santorini: 'https://images.unsplash.com/photo-1785943013943-d05eb858c964?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  Tokyo: 'https://images.unsplash.com/photo-1782307873132-2c713c11c1a6?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  Maldives: 'https://so-hotels.com/wp-content/uploads/sites/19/2024/03/so-maldives-water-villas-intro-650x800-1.jpg'
};

const SEED_STAYS = [
  [0, 'Seaside Paradise Villa', 'Seminyak, Bali', 145, 4.8, -8.6913, 115.1686, 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/699658531.jpg?k=a83a308a341159f4038f0f45597b8a8c1011bcbe3878ba290515c0c7a8982b69&o=', ['https://cf.bstatic.com/xdata/images/hotel/max1024x768/699658531.jpg?k=a83a308a341159f4038f0f45597b8a8c1011bcbe3878ba290515c0c7a8982b69&o=', 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80']],
  [1, 'Jungle Retreat Lodge', 'Ubud, Bali', 210, 4.9, -8.5069, 115.2625, 'https://images.trvl-media.com/lodging/7000000/6150000/6141600/6141502/961cfd8c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill', ['https://images.trvl-media.com/lodging/7000000/6150000/6141600/6141502/961cfd8c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill', 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80']],
  [2, 'Oceanfront Villa Seminyak', 'Seminyak, Bali', 420, 4.95, -8.6865, 115.1585, 'https://media.vrbo.com/lodging/100000000/99630000/99621800/99621724/1128ddce.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill', ['https://media.vrbo.com/lodging/100000000/99630000/99621800/99621724/1128ddce.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill', 'https://samui-island-realty.com/wp-content/smush-webp/2026/10/Modern-Tropical-Villa-2-1170x689.jpeg.webp', 'https://images.trvl-media.com/lodging/34000000/33660000/33657300/33657267/a78ad121.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill', 'https://www.maisonvalentina.net/blog/wp-content/uploads/2017/08/naples-fl-bathroom-with-a-long-view-over-gulf-of-mexico-7.jpg', 'https://images.trvl-media.com/lodging/39000000/38110000/38105700/38105627/ee0cfa6c.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill']],
  [3, 'Royal Palm Resort', 'Nusa Dua, Bali', 320, 4.7, -8.8005, 115.2333, 'https://images.pexels.com/photos/32719062/pexels-photo-32719062.jpeg?cs=srgb&dl=pexels-agus-jaya-2153430597-32719062.jpg&fm=jpg', ['https://images.pexels.com/photos/32719062/pexels-photo-32719062.jpeg?cs=srgb&dl=pexels-agus-jaya-2153430597-32719062.jpg&fm=jpg', 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1561501900-3701fa6a0864?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80']],
  [4, 'Caldera Cliff Cave Suite', 'Oia, Santorini', 290, 4.9, 36.4618, 25.3753, 'https://santorinidave.com/wp-content/uploads/2025/09/me-at-the-katikies-infinity-pool.jpeg', ['https://santorinidave.com/wp-content/uploads/2025/09/me-at-the-katikies-infinity-pool.jpeg', 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?auto=format&fit=crop&w=1200&q=80']],
  [5, 'Aegean Sunset Horizon Villa', 'Fira, Santorini', 360, 4.85, 36.4166, 25.4324, 'https://images.unsplash.com/photo-1785943013943-d05eb858c964?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', ['https://images.unsplash.com/photo-1785943013943-d05eb858c964?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=80']],
  [6, 'Shinjuku Sky Tower Hotel', 'Shinjuku, Tokyo', 240, 4.8, 35.6938, 139.7034, 'https://ak-d.tripcdn.com/images/1mi1p224x9ax5vn8bFAA2.jpg?proc=source/trip', ['https://ak-d.tripcdn.com/images/1mi1p224x9ax5vn8bFAA2.jpg?proc=source/trip', 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1590490360182-c33db5773342?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80']],
  [7, 'Ginza Neon Panorama Suite', 'Ginza, Tokyo', 275, 4.75, 35.6717, 139.7649, 'https://images.unsplash.com/photo-1782307873132-2c713c11c1a6?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', ['https://images.unsplash.com/photo-1782307873132-2c713c11c1a6?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80']],
  [8, 'Emerald Lagoon Water Villa', 'Baa Atoll, Maldives', 480, 4.95, 5.1456, 73.0812, 'https://www.joali.com/media/bxxhqlqe/joali_sunsetluxuryvilla_18_2000.jpg?format=webp&v=1698418377', ['https://www.joali.com/media/bxxhqlqe/joali_sunsetluxuryvilla_18_2000.jpg?format=webp&v=1698418377', 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1573843981894-066e7413cb96?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1505881502353-a1986add3762?auto=format&fit=crop&w=1200&q=80']],
  [9, 'Coral Reef Overwater Bungalow', 'North Male, Maldives', 390, 4.9, 4.3519, 73.5093, 'https://so-hotels.com/wp-content/uploads/sites/19/2024/03/so-maldives-water-villas-intro-650x800-1.jpg', ['https://so-hotels.com/wp-content/uploads/sites/19/2024/03/so-maldives-water-villas-intro-650x800-1.jpg', 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80']]
];

const SEED_EXPERIENCES = [
  ['Mount Batur Sunrise Volcano Trek', 'Kintamani, Bali', 'Adventure', '6 hours', 55, 4.9, 'https://mytravelindonesia.com/Media/mytravel/images/Adventure-content-4.jpg'],
  ['Traditional Balinese Market & Cooking Class', 'Ubud, Bali', 'Culinary', '4 hours', 48, 4.95, 'https://balistarisland.com/wp-content/uploads/2026/10/bali-cooking-class-1.webp'],
  ['Nusa Penida Coral Reef Snorkeling Safari', 'Nusa Penida, Bali', 'Water', '7 hours', 75, 4.85, 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80'],
  ['Jungle Flower Bath & Holistic Spa Ritual', 'Ubud, Bali', 'Wellness', '2.5 hours', 90, 4.9, 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80'],
  ['Uluwatu Sunset Cliff & Kecak Dance Tour', 'Uluwatu, Bali', 'Adventure', '5 hours', 42, 4.75, HERO_IMG],
  ['Private Seminyak Sunset Yacht Cruise', 'Seminyak, Bali', 'Water', '3 hours', 130, 4.88, DEST_IMGS.Bali],
  ['Coorg Coffee Estate & Misty Trail Walk', 'Coorg, India', 'Adventure', '4 hours', 38, 4.85, 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80']
];

const SEED_DEALS = [
  [2, '25% OFF', 'OCEAN25', 420, 315, 'Complimentary airport pickup & daily floating breakfast included.'],
  [4, '20% OFF', 'SANTORINI20', 290, 232, 'Caldera infinity pool access and private sunset terrace in Oia.'],
  [8, 'SAVE $50', 'STAY50', 480, 430, 'Overwater villa escape with coral reef snorkel gear included.']
];

const SEED_PROMOS = [
  ['OCEAN25', 'pct', 0.25, '25% off stay'],
  ['SANTORINI20', 'pct', 0.20, '20% off stay'],
  ['UBUD20', 'pct', 0.20, '20% off stay'],
  ['CLIFF45', 'flat', 45, '$45 off'],
  ['STAY50', 'flat', 50, '$50 off']
];

const SEED_FAQS = [
  ['Bookings', 'How do I modify or cancel my reservation?', 'Go to your Profile page under Bookings. Most stays offer free cancellation up to 5 days before check-in with an instant refund to your original payment method.'],
  ['Payments', 'When will my card be charged?', 'Your card is authorized and charged once you click "Pay and confirm" at checkout. You will immediately receive a booking reference code.'],
  ['Payments', 'How do I apply a promo code from the Deals section?', 'Copy any promo code on the Deals page and enter it in the Promo Code box on the Checkout page to discount your total right away.'],
  ['Stays', 'What are standard check-in and check-out times?', 'Standard check-in starts at 2:00 PM and check-out is by 11:00 AM. Early check-in can be requested directly with your host 24 hours prior.'],
  ['Safety', 'Are all villas and hosts verified?', 'Yes. Every StayVista property undergoes an in-person inspection for cleanliness, Wi-Fi reliability, and safety compliance before listing.']
];

async function seedDatabase() {
  const staysRes = await pool.query('SELECT COUNT(*)::int AS c FROM stays');
  if (staysRes.rows[0].c === 0) {
    for (const s of SEED_STAYS) {
      await pool.query(
        `INSERT INTO stays (id, n, l, p, r, lat, lng, img, gal_json)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
         ON CONFLICT (id) DO NOTHING`,
        [s[0], s[1], s[2], s[3], s[4], s[5], s[6], s[7], JSON.stringify(s[8])]
      );
    }
  }

  const expRes = await pool.query('SELECT COUNT(*)::int AS c FROM experiences');
  if (expRes.rows[0].c === 0) {
    for (const x of SEED_EXPERIENCES) {
      await pool.query(
        `INSERT INTO experiences (n, l, cat, dur, p, r, img)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        x
      );
    }
  }

  const dealsRes = await pool.query('SELECT COUNT(*)::int AS c FROM deals');
  if (dealsRes.rows[0].c === 0) {
    for (const d of SEED_DEALS) {
      await pool.query(
        `INSERT INTO deals (stay_id, tag, code, old_p, new_p, description)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        d
      );
    }
  }

  const promosRes = await pool.query('SELECT COUNT(*)::int AS c FROM promos');
  if (promosRes.rows[0].c === 0) {
    for (const p of SEED_PROMOS) {
      await pool.query(
        `INSERT INTO promos (code, type, val, label)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (code) DO NOTHING`,
        p
      );
    }
  }

  const faqsRes = await pool.query('SELECT COUNT(*)::int AS c FROM faqs');
  if (faqsRes.rows[0].c === 0) {
    for (const f of SEED_FAQS) {
      await pool.query(
        `INSERT INTO faqs (cat, q, a)
         VALUES ($1, $2, $3)`,
        f
      );
    }
  }
}

module.exports = { seedDatabase };