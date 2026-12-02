import { db } from "hatchable";
export const access = "public";
export const methods = ["GET", "POST"];
export default async function (req, res) {
  if (req.method === "GET") {
    const code = String(req.query?.code || "").trim().toUpperCase();
    if (!code) return res.status(400).json({ error: "Enter your tracking code." });
    const { rows } = await db.query("SELECT tracking_code, customer_name, items, subtotal, delivery_fee, total, payment_method, status, created_at FROM customer_orders WHERE tracking_code = $1", [code]);
    if (!rows.length) return res.status(404).json({ error: "We couldn't find that order. Check the code and try again." });
    return res.json({ order: rows[0] });
  }
  const body = req.body || {};
  const name = String(body.name || "").trim();
  const phone = String(body.phone || "").trim();
  const email = String(body.email || "").trim();
  const address = String(body.address || "").trim();
  const payment = String(body.payment || "Cash on delivery");
  const notes = String(body.notes || "").trim();
  const requested = Array.isArray(body.items) ? body.items : [];
  if (!name || !phone || !address || !requested.length) return res.status(400).json({ error: "Please complete your contact, delivery and cart details." });
  if (!/^[0-9+() -]{7,18}$/.test(phone)) return res.status(400).json({ error: "Please enter a valid phone number." });
  if (!["Cash on delivery", "Pay at pickup"].includes(payment)) return res.status(400).json({ error: "Choose an available payment method." });
  const ids = [...new Set(requested.map(x => String(x.id || "")))];
  const { rows: menu } = await db.query("SELECT id, name, price FROM menu_items WHERE active = true AND id = ANY($1::text[])", [ids]);
  const lookup = new Map(menu.map(x => [x.id, x]));
  let subtotal = 0;
  const cleanItems = [];
  for (const item of requested) {
    const product = lookup.get(String(item.id || ""));
    const qty = Math.max(0, Math.min(20, Math.floor(Number(item.qty) || 0)));
    if (!product || !qty) return res.status(400).json({ error: "Your cart contains an unavailable item. Please refresh the menu." });
    subtotal += Number(product.price) * qty;
    cleanItems.push({ id: product.id, name: product.name, price: Number(product.price), qty });
  }
  if (subtotal < 1 || subtotal > 100000) return res.status(400).json({ error: "Please check your order total." });
  const fee = subtotal >= 799 ? 0 : 39;
  const total = subtotal + fee;
  const id = crypto.randomUUID();
  const tracking = "TST" + crypto.randomUUID().replace(/-/g, "").slice(0, 7).toUpperCase();
  const { rows } = await db.query("INSERT INTO customer_orders (id, tracking_code, customer_name, phone, email, address, notes, items, subtotal, delivery_fee, total, payment_method) VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9,$10,$11,$12) RETURNING tracking_code, total, status, created_at", [id, tracking, name, phone, email || null, address, notes || null, JSON.stringify(cleanItems), subtotal, fee, total, payment]);
  return res.status(201).json({ order: rows[0] });
}