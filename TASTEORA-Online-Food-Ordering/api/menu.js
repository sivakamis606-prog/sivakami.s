import { db } from "hatchable";
export const access = "public";
export const methods = ["GET"];
export default async function (req, res) {
  const { rows } = await db.query("SELECT id, name, category, description, price, image_url, badge, is_veg, popular FROM menu_items WHERE active = true ORDER BY popular DESC, name ASC");
  res.json({ items: rows });
}