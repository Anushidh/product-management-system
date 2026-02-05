-- Product Management System Database
-- MySQL Database Export
-- Version: 1.0
-- Generated on: 2025

-- Create database
CREATE DATABASE IF NOT EXISTS product_management;
USE product_management;

-- --------------------------------------------------------
-- Table structure for table `users`
-- --------------------------------------------------------

DROP TABLE IF EXISTS `users`;

CREATE TABLE `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------
-- Table structure for table `products`
-- --------------------------------------------------------

DROP TABLE IF EXISTS `products`;

CREATE TABLE `products` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `description` text,
  `price` decimal(10,2) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 0,
  `category` varchar(100) DEFAULT 'Uncategorized',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------
-- Sample data for table `users`
-- Password for demo user: `password123` -- hashed password is used for this, please use the same hashed password for all users in this file, otherwise during login bcrypt will throw error.
-- --------------------------------------------------------

INSERT INTO `users` (`username`, `email`, `password`, `created_at`) VALUES
('test', 'test@example.com', '$2a$10$N/4alvTjW4mdianDmtHbUu4p59xpBMAS9L1Nwy2ne5NMFuEHs51Im', NOW()),
('demo', 'demo@example.com', '$2a$10$N/4alvTjW4mdianDmtHbUu4p59xpBMAS9L1Nwy2ne5NMFuEHs51Im', NOW());

-- --------------------------------------------------------
-- Sample data for table `products`
-- --------------------------------------------------------

INSERT INTO `products` (`name`, `description`, `price`, `quantity`, `category`, `created_at`) VALUES
('Laptop', 'High-performance laptop with 16GB RAM and 512GB SSD', 1299.99, 15, 'Electronics', NOW()),
('Wireless Mouse', 'Ergonomic wireless mouse with USB receiver', 29.99, 50, 'Electronics', NOW()),
('Office Chair', 'Comfortable ergonomic office chair with lumbar support', 249.99, 8, 'Furniture', NOW()),
('Desk Lamp', 'LED desk lamp with adjustable brightness', 39.99, 25, 'Furniture', NOW()),
('Notebook', 'A4 size notebook with 200 pages', 5.99, 100, 'Stationery', NOW()),
('Pen Set', 'Set of 10 ballpoint pens in assorted colors', 12.99, 75, 'Stationery', NOW()),
('Water Bottle', 'Insulated stainless steel water bottle 750ml', 24.99, 30, 'Accessories', NOW()),
('Backpack', 'Durable laptop backpack with multiple compartments', 59.99, 20, 'Accessories', NOW()),
('USB Cable', '6ft USB-C to USB-A charging cable', 9.99, 5, 'Electronics', NOW()),
('Monitor Stand', 'Adjustable monitor stand with storage drawer', 45.99, 12, 'Furniture', NOW());

-- --------------------------------------------------------
-- Indexes for better performance
-- --------------------------------------------------------

CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_price ON products(price);
CREATE INDEX idx_products_quantity ON products(quantity);
CREATE INDEX idx_users_email ON users(email);

-- --------------------------------------------------------
-- Views for reporting
-- --------------------------------------------------------

CREATE OR REPLACE VIEW product_summary AS
SELECT 
  COUNT(*) AS total_products,
  SUM(quantity) AS total_quantity,
  SUM(price * quantity) AS total_value,
  AVG(price) AS avg_price
FROM products;

CREATE OR REPLACE VIEW category_summary AS
SELECT 
  category,
  COUNT(*) AS product_count,
  SUM(quantity) AS total_quantity,
  SUM(price * quantity) AS category_value
FROM products
GROUP BY category
ORDER BY category_value DESC;

-- --------------------------------------------------------
-- End of SQL export
-- --------------------------------------------------------
