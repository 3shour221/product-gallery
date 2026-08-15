<?php
require_once "config.php";

// Initial server-side render: all products, plus the distinct category list
$products = $pdo->query("SELECT id, name, category, price, description, emoji FROM products ORDER BY name ASC")->fetchAll();
$categories = $pdo->query("SELECT DISTINCT category FROM products ORDER BY category ASC")->fetchAll(PDO::FETCH_COLUMN);
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>TechNest — Product Gallery</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css" />
</head>
<body>
  <header class="site-header">
    <p class="eyebrow">TechNest</p>
    <h1>Desk &amp; office gadgets</h1>
    <p class="subtitle">A small catalog, searchable and filterable in real time.</p>
  </header>

  <div class="controls">
    <input
      type="text"
      id="search-input"
      class="search-input"
      placeholder="Search products…"
    />
    <div class="category-filters" id="category-filters">
      <button class="chip active" data-category="All">All</button>
      <?php foreach ($categories as $cat): ?>
        <button class="chip" data-category="<?= htmlspecialchars($cat) ?>"><?= htmlspecialchars($cat) ?></button>
      <?php endforeach; ?>
    </div>
  </div>

  <p id="result-count" class="result-count"></p>

  <div id="product-grid" class="product-grid">
    <?php foreach ($products as $product): ?>
      <article class="product-card">
        <div class="product-emoji"><?= htmlspecialchars($product["emoji"]) ?></div>
        <p class="product-category"><?= htmlspecialchars($product["category"]) ?></p>
        <h2 class="product-name"><?= htmlspecialchars($product["name"]) ?></h2>
        <p class="product-desc"><?= htmlspecialchars($product["description"]) ?></p>
        <p class="product-price">$<?= number_format($product["price"], 2) ?></p>
      </article>
    <?php endforeach; ?>
  </div>

  <p id="empty-state" class="empty-state" hidden>No products match your search.</p>

  <script src="script.js"></script>
</body>
</html>
