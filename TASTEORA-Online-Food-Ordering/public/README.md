# TASTEORA — The Art of Food Ordering

A responsive luxury-style food ordering mini project.

## Frontend
- `public/index.html` — storefront structure
- `public/styles.css` — responsive luxury styling
- `public/app.js` — menu, search, mood filters, wishlist, cart, checkout and order tracking
- `pages/login.js` — branded Hatchable email-code sign-in and passkey page

## Backend
- `api/menu.js` — reads active menu items
- `api/orders.js` — creates orders and looks up tracking codes
- `migrations/001_tasteora.sql` — menu database table
- `migrations/002_orders.sql` — customer order table
- `seed.sql` — sample menu data
- `hatchable.toml` — passwordless email authentication setting

## Local preview
Open `public/index.html` in a browser to preview the interface. For full ordering and tracking, deploy the project on Hatchable so `/api/menu` and `/api/orders` connect to its PostgreSQL database. The app falls back to a sample menu if the API is unavailable.

## Included features
Menu search and categories, mood-based discovery, wishlist, persistent cart, delivery fee calculation, guest checkout, server-side order total calculation, tracking code lookup, and passwordless sign-in.

## Payment note
The checkout currently supports cash on delivery and pay at pickup. It does not collect online payments; connect a payment provider before using this as a commercial store.