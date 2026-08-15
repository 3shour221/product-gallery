-- Run this once to create the database, table, and sample data.

CREATE DATABASE IF NOT EXISTS product_gallery
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE product_gallery;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(60) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  description VARCHAR(255) NOT NULL,
  emoji VARCHAR(8) NOT NULL DEFAULT '📦'
);

INSERT INTO products (name, category, price, description, emoji) VALUES
  ('Wireless Mouse', 'Accessories', 12.99, 'Compact 2.4GHz wireless mouse with silent clicks.', '🖱️'),
  ('Mechanical Keyboard', 'Accessories', 49.99, 'Hot-swappable mechanical keyboard, tactile switches.', '⌨️'),
  ('27" Monitor', 'Displays', 189.00, 'QHD IPS monitor, 75Hz refresh rate.', '🖥️'),
  ('USB-C Hub', 'Accessories', 24.50, '7-in-1 hub with HDMI, USB-A, and SD card reader.', '🔌'),
  ('Noise-Cancelling Headphones', 'Audio', 89.99, 'Over-ear headphones with 30-hour battery life.', '🎧'),
  ('Portable SSD 1TB', 'Storage', 74.00, 'USB-C portable SSD, up to 1050MB/s read speed.', '💾'),
  ('Webcam 1080p', 'Accessories', 34.99, 'Full HD webcam with built-in privacy shutter.', '📷'),
  ('Laptop Stand', 'Accessories', 19.99, 'Adjustable aluminum stand, folds flat for travel.', '💻'),
  ('Desk Lamp (LED)', 'Home Office', 22.00, 'Dimmable LED desk lamp with USB charging port.', '💡');
