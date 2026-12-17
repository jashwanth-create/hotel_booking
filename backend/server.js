require('dotenv').config();
const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const path = require('path');
const { pool, testConnection } = require('./db');
const { seedDatabase } = require('./seed');

const app = express();
const PORT = process.env.PORT || 4000;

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
app.use(express.static(path.join(__dirname, '..')));

const hashPass = (pass, salt = crypto.randomBytes(16).toString('hex')) =>
  `${salt}:${crypto.scryptSync(pass, salt, 64).toString('hex')}`;

const verifyPass = (pass, stored) => {
  const [salt, key] = (stored || '').split(':');
  if (!salt || !key) return false;
  return crypto.timingSafeEqual(Buffer.from(key, 'hex'), crypto.scryptSync(pass, salt, 64));
};

const toUtcDayMs = isoDate => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(isoDate || ''))) return NaN;
  const [y, m, d] = isoDate.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
};

const nightsBetween = (ci, co) => {
  const start = toUtcDayMs(ci);
  const end = toUtcDayMs(co);
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return 0;
  return Math.round((end - start) / 864e5);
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

const calculateQuote = async (stayPrice, ci, co, code) => {
  const nights = Math.max(1, nightsBetween(ci, co));
  const accommodation = Number(stayPrice) * nights;
  const cleanCode = String(code || '').trim().toUpperCase();
  let promo = null;

  if (cleanCode) {
    const res = await pool.query('SELECT * FROM promos WHERE code = $1', [cleanCode]);
    promo = res.rows[0] || null;
  }

  let discount = 0;
  if (promo) {
    const raw = promo.type === 'pct' ? Math.round(accommodation * Number(promo.val)) : Number(promo.val);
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

const getUserSavedStays = async userId => {
  const res = await pool.query(
    'SELECT stay_id FROM saved_stays WHERE user_id = $1 ORDER BY stay_id ASC',
    [userId]
  );
  return res.rows.map(r => r.stay_id);
};

const getUserByToken = async token => {
  if (!token) return null;
  const res = await pool.query('SELECT * FROM users WHERE token = $1 LIMIT 1', [token]);
  return res.rows[0] || null;
};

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

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true, engine: 'PostgreSQL (Supabase)', service: 'StayVista API' });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get('/api/stays', async (req, res) => {
  try {
    const q = `%${String(req.query.q || '').trim().toLowerCase()}%`;
    const maxPrice = Number(req.query.maxPrice) || 500;
    const minRating = Number(req.query.minRating) || 0;
    const sort = String(req.query.sort || 'rec');

    const orderBy = sort === 'p' ? 'p ASC' : sort === 'r' ? 'r DESC' : 'id ASC';
    const result = await pool.query(
      `SELECT * FROM stays
       WHERE (LOWER(l) LIKE $1 OR LOWER(n) LIKE $2) AND p <= $3 AND r >= $4
       ORDER BY ${orderBy}`,
      [q, q, maxPrice, minRating]
    );

    res.json({
      stays: result.rows.map(r => ({
        ...r,
        gal: Array.isArray(r.gal) ? r.gal : JSON.parse(r.gal_json || '[]')
      }))
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/experiences', async (req, res) => {
  try {
    const cat = String(req.query.cat || 'All');
    const result = cat === 'All'
      ? await pool.query('SELECT * FROM experiences ORDER BY id ASC')
      : await pool.query('SELECT * FROM experiences WHERE cat = $1 ORDER BY id ASC', [cat]);
    res.json({ experiences: result.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/experiences/book', async (req, res) => {
  try {
    const { experienceName, guests, experienceDate } = req.body || {};
    const expRes = await pool.query('SELECT * FROM experiences WHERE n = $1 LIMIT 1', [experienceName]);
    const exp = expRes.rows[0];
    if (!exp) return res.status(404).json({ error: 'Experience not found' });

    const chosenDate = String(experienceDate || '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(chosenDate)) {
      return res.status(400).json({ error: 'Please select a valid experience date.' });
    }

    const staysRes = await pool.query('SELECT * FROM stays');
    const allStays = staysRes.rows;
    const nearbyStays = allStays.filter(st => isStayNearbyExp(exp.l, st));
    const recommendedStay = nearbyStays[0] || null;

    const token = req.header('x-auth-token');
    const user = await getUserByToken(token);

    const bookingsRes = user
      ? await pool.query('SELECT * FROM bookings WHERE user_id = $1', [user.id])
      : { rows: [] };

    const matchingBooking = bookingsRes.rows.find(b => {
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
      total: Number(exp.p) * gCount,
      createdAt: new Date().toISOString()
    };

    await pool.query(
      `INSERT INTO experience_bookings (ref, user_id, experience_name, location, experience_date, guests, total, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [
        booking.ref, booking.userId, booking.experienceName, booking.location,
        booking.experienceDate, booking.guests, booking.total, booking.createdAt
      ]
    );

    res.status(201).json({ booking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/deals', async (_req, res) => {
  try {
    const result = await pool.query(
      `SELECT d.id, d.stay_id, d.tag, d.code, d.old_p, d.new_p, d.description AS desc,
              s.n AS stay_name, s.l AS stay_location, s.r AS stay_rating, s.img AS stay_img
       FROM deals d JOIN stays s ON s.id = d.stay_id
       ORDER BY d.id ASC`
    );
    res.json({ deals: result.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/promos/validate', async (req, res) => {
  try {
    const { code, stayId, ci, co } = req.body || {};
    const cleanCode = String(code || '').trim().toUpperCase();
    const promoRes = await pool.query('SELECT * FROM promos WHERE code = $1 LIMIT 1', [cleanCode]);
    const promo = promoRes.rows[0];
    if (!promo) return res.status(400).json({ valid: false, error: 'Invalid promo code.' });

    let stayRes = await pool.query('SELECT * FROM stays WHERE id = $1 LIMIT 1', [Number(stayId)]);
    if (stayRes.rows.length === 0) {
      stayRes = await pool.query('SELECT * FROM stays ORDER BY id ASC LIMIT 1');
    }
    const stay = stayRes.rows[0];
    const quote = await calculateQuote(stay.p, ci || '2026-12-18', co || '2026-12-21', cleanCode);
    res.json({ valid: true, promo, quote });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/help', async (req, res) => {
  try {
    const q = `%${String(req.query.q || '').trim().toLowerCase()}%`;
    const result = await pool.query(
      'SELECT * FROM faqs WHERE LOWER(q) LIKE $1 OR LOWER(a) LIKE $2 OR LOWER(cat) LIKE $3 ORDER BY id ASC',
      [q, q, q]
    );
    res.json({ faqs: result.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/help/ticket', async (req, res) => {
  try {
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
    await pool.query(
      'INSERT INTO tickets (id, topic, message, created_at) VALUES ($1, $2, $3, $4)',
      [ticket.id, ticket.topic, ticket.message, ticket.createdAt]
    );
    res.status(201).json({ ticket });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body || {};
    if (!name || String(name).trim().length < 2) return res.status(400).json({ error: 'Full name is required.' });
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: 'Valid email is required.' });
    if (!password || String(password).length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters.' });

    const normEmail = email.trim().toLowerCase();
    const existing = await pool.query('SELECT id FROM users WHERE email = $1 LIMIT 1', [normEmail]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const id = crypto.randomUUID();
    const token = crypto.randomBytes(24).toString('hex');
    const cleanName = name.trim();
    await pool.query(
      'INSERT INTO users (id, name, email, password_hash, token) VALUES ($1, $2, $3, $4, $5)',
      [id, cleanName, normEmail, hashPass(password), token]
    );
    res.status(201).json({ token, user: { name: cleanName, email: normEmail, bookings: [], expBookings: [], savedStays: [] } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: 'Enter a valid email address.' });
    if (!password || String(password).length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters.' });

    const normEmail = email.trim().toLowerCase();
    const userRes = await pool.query('SELECT * FROM users WHERE email = $1 LIMIT 1', [normEmail]);
    let user = userRes.rows[0];
    const newToken = crypto.randomBytes(24).toString('hex');

    if (!user) {
      const id = crypto.randomUUID();
      const derivedName = normEmail.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      await pool.query(
        'INSERT INTO users (id, name, email, password_hash, token) VALUES ($1, $2, $3, $4, $5)',
        [id, derivedName, normEmail, hashPass(password), newToken]
      );
      user = { id, name: derivedName, email: normEmail, token: newToken };
    } else {
      if (!verifyPass(password, user.password_hash)) {
        return res.status(401).json({ error: 'Invalid email or password.' });
      }
      await pool.query('UPDATE users SET token = $1 WHERE id = $2', [newToken, user.id]);
      user.token = newToken;
    }

    const [bookingsRes, expBookingsRes, savedStays] = await Promise.all([
      pool.query('SELECT * FROM bookings WHERE user_id = $1 ORDER BY created_at DESC', [user.id]),
      pool.query('SELECT * FROM experience_bookings WHERE user_id = $1 ORDER BY created_at DESC', [user.id]),
      getUserSavedStays(user.id)
    ]);

    res.json({
      token: user.token,
      user: {
        name: user.name,
        email: user.email,
        bookings: bookingsRes.rows.map(formatBookingRow),
        expBookings: expBookingsRes.rows.map(formatExpBookingRow),
        savedStays
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/profile', async (req, res) => {
  try {
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).json({ error: 'Not authenticated.' });

    const user = await getUserByToken(token);
    if (!user) return res.status(401).json({ error: 'Invalid session token.' });

    const nextName = String(req.body?.name || '').trim();
    const nextEmail = String(req.body?.email || '').trim().toLowerCase();

    if (nextName.length < 2) return res.status(400).json({ error: 'Full name must be at least 2 characters.' });
    if (!/^\S+@\S+\.\S+$/.test(nextEmail)) return res.status(400).json({ error: 'Enter a valid email address.' });

    const taken = await pool.query('SELECT id FROM users WHERE email = $1 AND id <> $2 LIMIT 1', [nextEmail, user.id]);
    if (taken.rows.length > 0) return res.status(409).json({ error: 'That email is already in use by another account.' });

    await pool.query('UPDATE users SET name = $1, email = $2 WHERE id = $3', [nextName, nextEmail, user.id]);
    res.json({ user: { name: nextName, email: nextEmail } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/saved-stays', async (req, res) => {
  try {
    const token = req.header('x-auth-token');
    if (!token) return res.json({ savedStays: [] });
    const user = await getUserByToken(token);
    if (!user) return res.json({ savedStays: [] });
    res.json({ savedStays: await getUserSavedStays(user.id) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/saved-stays/toggle', async (req, res) => {
  try {
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).json({ error: 'Not authenticated.' });
    const user = await getUserByToken(token);
    if (!user) return res.status(401).json({ error: 'Invalid session token.' });

    const stayId = Number(req.body?.stayId);
    if (!Number.isInteger(stayId)) return res.status(400).json({ error: 'Invalid stayId.' });

    const exists = await pool.query(
      'SELECT 1 FROM saved_stays WHERE user_id = $1 AND stay_id = $2',
      [user.id, stayId]
    );
    if (exists.rows.length > 0) {
      await pool.query('DELETE FROM saved_stays WHERE user_id = $1 AND stay_id = $2', [user.id, stayId]);
    } else {
      await pool.query(
        'INSERT INTO saved_stays (user_id, stay_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
        [user.id, stayId]
      );
    }

    res.json({ savedStays: await getUserSavedStays(user.id) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/bookings', async (req, res) => {
  try {
    const token = req.header('x-auth-token');
    if (!token) return res.json({ bookings: [], expBookings: [] });

    const user = await getUserByToken(token);
    if (!user) return res.json({ bookings: [], expBookings: [] });

    const [rowsRes, expRowsRes] = await Promise.all([
      pool.query('SELECT * FROM bookings WHERE user_id = $1 ORDER BY created_at DESC', [user.id]),
      pool.query('SELECT * FROM experience_bookings WHERE user_id = $1 ORDER BY created_at DESC', [user.id])
    ]);

    res.json({
      bookings: rowsRes.rows.map(formatBookingRow),
      expBookings: expRowsRes.rows.map(formatExpBookingRow)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/bookings', async (req, res) => {
  try {
    const { stayId, guestName, guestEmail, cardNumber, ci, co, guests, promoCode } = req.body || {};
    const digits = String(cardNumber || '').replace(/\s/g, '');
    if (!guestName || String(guestName).trim().length < 2) return res.status(400).json({ error: 'Enter the guest’s full name.' });
    if (!/^\d{16}$/.test(digits)) return res.status(400).json({ error: 'Enter a valid 16-digit card number.' });
    if (digits.endsWith('0000')) return res.status(402).json({ error: 'Your payment was declined. Try another card or contact your bank.' });

    const checkIn = String(ci || '2026-12-18').trim();
    const checkOut = String(co || '2026-12-21').trim();
    if (nightsBetween(checkIn, checkOut) < 1) {
      return res.status(400).json({ error: 'Check-out date must be after check-in date.' });
    }

    let stayRes = await pool.query('SELECT * FROM stays WHERE id = $1 LIMIT 1', [Number(stayId)]);
    if (stayRes.rows.length === 0) {
      stayRes = await pool.query('SELECT * FROM stays ORDER BY id ASC LIMIT 1');
    }
    const stay = stayRes.rows[0];

    const overlap = await pool.query(
      `SELECT ref FROM bookings
       WHERE stay_id = $1 AND NOT (co <= $2 OR ci >= $3)
       LIMIT 1`,
      [stay.id, checkIn, checkOut]
    );
    if (overlap.rows.length > 0) {
      return res.status(409).json({ error: 'This stay is already booked for overlapping dates.' });
    }

    const quote = await calculateQuote(stay.p, checkIn, checkOut, promoCode);

    const token = req.header('x-auth-token');
    let user = await getUserByToken(token);
    if (!user && guestEmail) {
      const emailRes = await pool.query('SELECT * FROM users WHERE email = $1 LIMIT 1', [String(guestEmail).trim().toLowerCase()]);
      user = emailRes.rows[0] || null;
    }

    const booking = {
      ref: 'SV-' + crypto.randomBytes(3).toString('hex').toUpperCase(),
      userId: user ? user.id : null,
      stayId: stay.id,
      stayName: stay.n,
      location: stay.l,
      guestName: guestName.trim(),
      guestEmail: (guestEmail || '').trim(),
      ci: checkIn,
      co: checkOut,
      guests: Math.max(1, Number(guests) || 2),
      promoCode: quote.promoCode,
      discount: quote.discount,
      total: quote.total,
      createdAt: new Date().toISOString()
    };

    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query(
        `INSERT INTO bookings (ref, user_id, stay_id, stay_name, location, guest_name, guest_email, ci, co, guests, promo_code, discount, total, created_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)`,
        [
          booking.ref, booking.userId, booking.stayId, booking.stayName, booking.location,
          booking.guestName, booking.guestEmail, booking.ci, booking.co, booking.guests,
          booking.promoCode, booking.discount, booking.total, booking.createdAt
        ]
      );
      await client.query('COMMIT');
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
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
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/bookings/:ref', async (req, res) => {
  try {
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).json({ error: 'Not authenticated.' });

    const user = await getUserByToken(token);
    if (!user) return res.status(401).json({ error: 'Invalid session token.' });

    const bookingRef = String(req.params.ref || '').trim();
    const existingRes = await pool.query('SELECT ref, user_id FROM bookings WHERE ref = $1 LIMIT 1', [bookingRef]);
    const existing = existingRes.rows[0];
    if (!existing) return res.status(404).json({ error: 'Booking not found.' });
    if (existing.user_id !== user.id) return res.status(403).json({ error: 'Not allowed to cancel this booking.' });

    await pool.query('DELETE FROM bookings WHERE ref = $1 AND user_id = $2', [bookingRef, user.id]);
    const rowsRes = await pool.query('SELECT * FROM bookings WHERE user_id = $1 ORDER BY created_at DESC', [user.id]);

    res.json({
      cancelledRef: bookingRef,
      bookings: rowsRes.rows.map(formatBookingRow)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

async function startServer() {
  await testConnection();
  await seedDatabase();
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`StayVista PostgreSQL API running at http://localhost:${PORT}`);
  });
}

async function startServer() {
  try {
    console.log('1. Testing database connection...');
    await testConnection();
    console.log('2. Seeding database...');
    await seedDatabase();
    console.log('3. Starting Express server...');
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`StayVista PostgreSQL API running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('FAILED DURING STARTUP:', err);
  }
}

startServer();