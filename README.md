# TechNest — Product Gallery

A small product catalog with live search and category filtering, built with
PHP, MySQL, and vanilla JavaScript (no page reloads).

## Features

- Product grid rendered server-side on first load (fast, works without JS)
- Live search-as-you-type (debounced, hits a JSON API)
- Category filter chips
- Combined search + category filtering handled entirely server-side in SQL

## Tech

- PHP 8+ (PDO)
- MySQL / MariaDB
- Vanilla JavaScript using `fetch()` to call a small JSON API
- No frameworks, no build step

## How it works

1. `index.php` renders the initial product grid directly from the database
   (so the page works even before JavaScript loads).
2. When you type in the search box or click a category chip, `script.js`
   calls `api/products.php?search=...&category=...`.
3. `api/products.php` runs a parameterized SQL query (via PDO prepared
   statements) and returns matching products as JSON.
4. `script.js` re-renders the grid from that JSON — no full page reload.

## Setup (using XAMPP / MAMP / any local PHP+MySQL stack)

1. Start Apache and MySQL.
2. Import the schema and sample data:
   ```
   mysql -u root -p < schema.sql
   ```
   (or run `schema.sql` in phpMyAdmin)
3. Open `config.php` and update `$DB_USER` / `$DB_PASS` if needed.
4. Copy this folder into your server's web root (e.g. `htdocs/product-gallery`).
5. Visit `http://localhost/product-gallery/index.php`.

## File overview

| File | Purpose |
|---|---|
| `config.php` | Database connection (PDO) |
| `schema.sql` | Creates the database, `products` table, and sample data |
| `index.php` | Main page — server-rendered initial product grid |
| `api/products.php` | JSON endpoint used for live search/filter |
| `style.css` | Styling |
| `script.js` | Fetch-based search/filter logic |

## What this project demonstrates

- Combining server-rendered HTML with a small AJAX/JSON API
- Writing safe, dynamic SQL queries with PDO prepared statements
- Debouncing user input for performance
- Separating data (PHP/MySQL) from presentation (JS/CSS)

## Possible next steps

- Add pagination for larger catalogs
- Add sort-by-price
- Add an admin page to add/edit products (reusing the auth pattern from the login-register-system project)
