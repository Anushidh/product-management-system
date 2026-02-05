// models/Product.js
// Product model for CRUD operations

const { getPool } = require('../config/database');

class Product {
  /**
   * Get all products with pagination
   * @param {number} limit - Number of records per page
   * @param {number} offset - Starting position
   * @returns {Promise<Array>} Array of products
   */
  static async getAll(limit = 100, offset = 0) {
    try {
      const db = getPool();

      const [rows] = await db.query(
        'SELECT * FROM products ORDER BY created_at DESC LIMIT ? OFFSET ?',
        [limit, offset]
      );
      return rows;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  }

  /**
   * Get product by ID
   * @param {number} id - Product ID
   * @returns {Promise<Object|null>} Product object or null
   */
  static async getById(id) {
    try {
      const db = getPool();

      const [rows] = await db.query(
        'SELECT * FROM products WHERE id = ?',
        [id]
      );
      return rows.length > 0 ? rows[0] : null;
    } catch (error) {
      console.error('Error fetching product by ID:', error);
      throw error;
    }
  }

  /**
   * Create a new product
   * @param {Object} productData - Product data
   * @returns {Promise<Object>} Created product object
   */
  static async create(productData) {
    try {
      const db = getPool();

      const { name, description, price, quantity, category } = productData;
      
      const [result] = await db.query(
        'INSERT INTO products (name, description, price, quantity, category) VALUES (?, ?, ?, ?, ?)',
        [name, description, price, quantity, category]
      );
      
      return {
        id: result.insertId,
        name,
        description,
        price,
        quantity,
        category
      };
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  }

  /**
   * Update a product
   * @param {number} id - Product ID
   * @param {Object} productData - Updated product data
   * @returns {Promise<boolean>} True if updated successfully
   */
  static async update(id, productData) {
    try {
      const db = getPool();

      const { name, description, price, quantity, category } = productData;
      
      const [result] = await db.query(
        'UPDATE products SET name = ?, description = ?, price = ?, quantity = ?, category = ? WHERE id = ?',
        [name, description, price, quantity, category, id]
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  }

  /**
   * Delete a product
   * @param {number} id - Product ID
   * @returns {Promise<boolean>} True if deleted successfully
   */
  static async delete(id) {
    try {
      const db = getPool();

      const [result] = await db.query(
        'DELETE FROM products WHERE id = ?',
        [id]
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  }

  /**
   * Get total count of products
   * @returns {Promise<number>} Total product count
   */
  static async getCount() {
    try {
      const db = getPool();

      const [rows] = await db.query('SELECT COUNT(*) as count FROM products');
      return rows[0].count;
    } catch (error) {
      console.error('Error getting product count:', error);
      throw error;
    }
  }

  /**
   * Get total inventory value
   * @returns {Promise<number>} Total inventory value
   */
  static async getTotalValue() {
    try {
      const db = getPool();

      const [rows] = await db.query(
        'SELECT SUM(price * quantity) as total FROM products'
      );
      return rows[0].total || 0;
    } catch (error) {
      console.error('Error getting total inventory value:', error);
      throw error;
    }
  }

  /**
   * Get products by category with counts
   * @returns {Promise<Array>} Category statistics
   */
  static async getCategoryStats() {
    try {
      const db = getPool();

      const [rows] = await db.query(
        'SELECT category, COUNT(*) as count, SUM(quantity) as total_quantity, SUM(price * quantity) as total_value FROM products GROUP BY category ORDER BY count DESC'
      );
      return rows;
    } catch (error) {
      console.error('Error getting category stats:', error);
      throw error;
    }
  }

  /**
   * Get low stock products
   * @param {number} threshold - Stock threshold
   * @returns {Promise<Array>} Low stock products
   */
  static async getLowStock(threshold = 10) {
    try {
      const db = getPool();

      const [rows] = await db.query(
        'SELECT * FROM products WHERE quantity <= ? ORDER BY quantity ASC',
        [threshold]
      );
      return rows;
    } catch (error) {
      console.error('Error getting low stock products:', error);
      throw error;
    }
  }
}

module.exports = Product;
