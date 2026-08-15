<?php
// Database connection settings.
// Edit these to match your local MySQL setup (e.g. XAMPP defaults shown below).

$DB_HOST = "localhost";
$DB_NAME = "product_gallery";
$DB_USER = "root";
$DB_PASS = "";

try {
    $pdo = new PDO(
        "mysql:host={$DB_HOST};dbname={$DB_NAME};charset=utf8mb4",
        $DB_USER,
        $DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]
    );
} catch (PDOException $e) {
    die("Database connection failed. Please make sure MySQL is running and schema.sql has been imported.");
}
