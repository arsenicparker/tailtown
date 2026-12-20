// ============================================================
//  Tail Town — Node.js / Express Backend
//  File: server.js
// ============================================================

const express  = require('express');
const mysql    = require('mysql2/promise');
const cors     = require('cors');

const app  = express();
const PORT = Number(process.env.PORT || 3000);

// ── Middleware ────────────────────────────────────────────────
app.use(cors());          // allow requests from your HTML file
app.use(express.json());  // parse JSON bodies

// ── Database connection pool ──────────────────────────────────
const pool = mysql.createPool({
  host:     process.env.DB_HOST || 'localhost',
  user:     process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'tail_town',
  waitForConnections: true,
  connectionLimit: 10,
});

// Helper: run a query and return rows
async function query(sql, params = []) {
  const [rows] = await pool.execute(sql, params);
  return rows;
}

// ============================================================
//  ROUTES
// ============================================================

// ── Health check ─────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ message: '🐾 Tail Town API is running!' });
});

// ── GET /api/products ─────────────────────────────────────────
// Optional query params: ?category=dogfood  &  ?search=whiskas
app.get('/api/products', async (req, res) => {
  try {
    const { category, search } = req.query;

    let sql    = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (category && category !== 'all') {
      sql += ' AND category = ?';
      params.push(category);
    }
    if (search) {
      sql += ' AND name LIKE ?';
      params.push(`%${search}%`);
    }
    sql += ' ORDER BY id';

    const products = await query(sql, params);
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// ── POST /api/orders  ─────────────────────────────────────────
// Body:
// {
//   "name":    "Ravi Kumar",
//   "phone":   "9876543210",
//   "address": "12 MG Road, Bangalore",
//   "payment_method": "cod",          // "cod" | "upi"
//   "upi_id":  "ravi@upi",            // required only for UPI
//   "cart": [
//     { "product_id": 1, "qty": 2, "unit_price": 494 },
//     { "product_id": 9, "qty": 1, "unit_price": 385 }
//   ]
// }
app.post('/api/orders', async (req, res) => {
  const { name, phone, address, payment_method, upi_id, cart } = req.body || {};

  // Validate before opening a database transaction.
  if (!name || !phone || !address || !payment_method || !Array.isArray(cart) || cart.length === 0) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  if (!['upi', 'cod'].includes(payment_method)) {
    return res.status(400).json({ error: 'Unsupported payment method' });
  }
  if (payment_method === 'upi' && !upi_id) {
    return res.status(400).json({ error: 'UPI ID is required for UPI payments' });
  }
  const invalidCartItem = cart.some((item) =>
    !Number.isInteger(Number(item.product_id)) || Number(item.product_id) <= 0 ||
    !Number.isInteger(Number(item.qty)) || Number(item.qty) <= 0 ||
    !Number.isFinite(Number(item.unit_price)) || Number(item.unit_price) < 0
  );
  if (invalidCartItem) {
    return res.status(400).json({ error: 'Cart contains an invalid item' });
  }

  let conn;
  try {
    conn = await pool.getConnection();
    await conn.beginTransaction();

    // 1. Insert or find customer
    const [custResult] = await conn.execute(
      'INSERT INTO customers (name, phone, address) VALUES (?, ?, ?)',
      [name, phone, address]
    );
    const customerId = custResult.insertId;

    // 2. Calculate totals
    const subtotal      = cart.reduce((s, i) => s + i.unit_price * i.qty, 0);
    const deliveryCharge = subtotal > 0 ? 40 : 0;
    const total         = subtotal + deliveryCharge;

    // 3. Insert order
    const [orderResult] = await conn.execute(
      `INSERT INTO orders
         (customer_id, subtotal, delivery_charge, total, payment_method, upi_id)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [customerId, subtotal, deliveryCharge, total, payment_method, upi_id || null]
    );
    const orderId = orderResult.insertId;

    // 4. Insert order items
    for (const item of cart) {
      await conn.execute(
        'INSERT INTO order_items (order_id, product_id, qty, unit_price) VALUES (?, ?, ?, ?)',
        [orderId, item.product_id, item.qty, item.unit_price]
      );
    }

    await conn.commit();
    res.status(201).json({
      success: true,
      order_id: orderId,
      message: `✅ Order #${orderId} placed! Arriving in 15 minutes.`,
      total,
    });
  } catch (err) {
    if (conn) {
      try { await conn.rollback(); } catch (rollbackError) { console.error(rollbackError); }
    }
    console.error(err);
    res.status(500).json({ error: 'Failed to place order' });
  } finally {
    if (conn) conn.release();
  }
});

// ── GET /api/orders/:id ───────────────────────────────────────
app.get('/api/orders/:id', async (req, res) => {
  try {
    const [order] = await query(
      `SELECT o.*, c.name, c.phone, c.address
       FROM orders o JOIN customers c ON o.customer_id = c.id
       WHERE o.id = ?`,
      [req.params.id]
    );
    if (!order) return res.status(404).json({ error: 'Order not found' });

    const items = await query(
      `SELECT oi.*, p.name AS product_name
       FROM order_items oi JOIN products p ON oi.product_id = p.id
       WHERE oi.order_id = ?`,
      [req.params.id]
    );
    res.json({ ...order, items });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

// ── POST /api/contact ─────────────────────────────────────────
// Body: { "name": "...", "email": "...", "message": "..." }
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    await query(
      'INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)',
      [name, email, message]
    );
    res.status(201).json({ success: true, message: 'Message received!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save message' });
  }
});

// ── GET /api/orders  (admin — all orders) ────────────────────
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await query(
      `SELECT o.id, o.total, o.payment_method, o.status, o.created_at,
              c.name, c.phone
       FROM orders o JOIN customers c ON o.customer_id = c.id
       ORDER BY o.created_at DESC`
    );
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// ── Start server ─────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🐾 Tail Town backend running → http://localhost:${PORT}`);
});
