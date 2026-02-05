// config/database.js
// Database configuration and connection pool setup

const mysql = require("mysql2/promise");
require("dotenv").config();

const { DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, DB_PORT } = process.env;

let pool;

async function initDB() {
  try {
    // 1️⃣ Connect WITHOUT database
    const connection = await mysql.createConnection({
      host: DB_HOST || "localhost",
      user: DB_USER || "root",
      password: DB_PASSWORD || "",
      port: DB_PORT || 3306,
    });

    // 2️⃣ Create database if it doesn't exist
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${DB_NAME || "product_management"}\``,
    );

    console.log(`✓ Database ensured: ${DB_NAME || "product_management"}`);

    await connection.end();

    // 3️⃣ Create pool WITH database
    pool = mysql.createPool({
      host: DB_HOST || "localhost",
      user: DB_USER || "root",
      password: DB_PASSWORD || "",
      database: DB_NAME || "product_management",
      port: DB_PORT || 3306,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });

    // 4️⃣ Create tables (NO DATA)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        category VARCHAR(100),
        price DECIMAL(10,2) NOT NULL,
        quantity INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    console.log("✓ Tables ensured (users, products)");
    console.log("✓ Database pool created");
  } catch (error) {
    console.error("✗ Database initialization failed:", error.message);
    process.exit(1);
  }
}

// Initialize immediately
initDB();

// Export promise-based pool
module.exports = {
  getPool: () => pool,
};
