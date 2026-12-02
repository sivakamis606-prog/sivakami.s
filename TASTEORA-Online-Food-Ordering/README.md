# TASTEORA — The Art of Food Ordering

A responsive luxury-style online food ordering mini project built with HTML, CSS, JavaScript and Hatchable APIs.

## Project structure
- `public/index.html` — storefront structure
- `public/styles.css` — responsive luxury styling
- `public/app.js` — menu, search, mood filters, wishlist, cart, checkout and order tracking
- `pages/login.js` — passwordless email-code sign-in and passkey page
- `api/menu.js` — reads active menu items from PostgreSQL
- `api/orders.js` — creates orders and looks up tracking codes
- `migrations/` — database table definitions
- `seed.sql` — sample menu data
- `hatchable.toml` — email authentication configuration

## Features
Menu search and categories, mood-based discovery, wishlist, persistent cart, delivery fee calculation, guest checkout, server-side order total calculation and order tracking.

## Run locally
Open `public/index.html` to preview the storefront. Full ordering and tracking require the Hatchable backend endpoints and PostgreSQL database.

## Payment note
Checkout supports cash on delivery and pay at pickup. It does not collect online payments.
