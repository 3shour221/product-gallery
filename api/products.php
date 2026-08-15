<?php
require_once __DIR__ . "/../config.php";

header("Content-Type: application/json");

$search = trim($_GET["search"] ?? "");
$category = trim($_GET["category"] ?? "");

// Build query dynamically but safely, using prepared statement placeholders
$sql = "SELECT id, name, category, price, description, emoji FROM products WHERE 1=1";
$params = [];

if ($search !== "") {
    $sql .= " AND name LIKE ?";
    $params[] = "%{$search}%";
}

if ($category !== "" && $category !== "All") {
    $sql .= " AND category = ?";
    $params[] = $category;
}

$sql .= " ORDER BY name ASC";

$stmt = $pdo->prepare($sql);
$stmt->execute($params);
$products = $stmt->fetchAll();

echo json_encode($products);
