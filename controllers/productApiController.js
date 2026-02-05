const Product = require("../models/Product");
const AppError = require("../utils/AppError");

/**
 * GET /api/products
 */
exports.getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.getAll();

    res.json({
      success: true,
      data: products,
      count: products.length,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/products/:id
 */
exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.getById(req.params.id);

    if (!product) {
      return next(new AppError("Product not found", 404));
    }

    res.json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/products
 */
exports.createProduct = async (req, res, next) => {
  try {
    const { name, description, price, quantity, category } = req.body;

    if (!name || !description || !price || !quantity || !category) {
      return next(
        new AppError(
          "Name, description, price, category and quantity are required",
          400,
        ),
      );
    }

    if (isNaN(price) || isNaN(quantity)) {
      return next(
        new AppError("Price and quantity must be valid numbers", 400),
      );
    }

    if (price < 0 || quantity < 0) {
      return next(
        new AppError("Price and quantity must be positive numbers", 400),
      );
    }

    const product = await Product.create({
      name,
      description: description,
      price: parseFloat(price),
      quantity: parseInt(quantity),
      category: category,
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/products/:id
 */
exports.updateProduct = async (req, res, next) => {
  try {
    const { name, description, price, quantity, category } = req.body;

    const existingProduct = await Product.getById(req.params.id);
    if (!existingProduct) {
      return next(new AppError("Product not found", 404));
    }

    if (!name || !description || !price || !quantity || !category) {
      return next(
        new AppError(
          "Name, description, price, category and quantity are required",
          400,
        ),
      );
    }

    if (isNaN(price) || isNaN(quantity)) {
      return next(
        new AppError("Price and quantity must be valid numbers", 400),
      );
    }

    if (price < 0 || quantity < 0) {
      return next(
        new AppError("Price and quantity must be positive numbers", 400),
      );
    }

    await Product.update(req.params.id, {
      name,
      description: description ,
      price: parseFloat(price),
      quantity: parseInt(quantity),
      category: category,
    });

    res.json({
      success: true,
      message: "Product updated successfully",
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/products/:id
 */
exports.deleteProduct = async (req, res, next) => {
  try {
    const existingProduct = await Product.getById(req.params.id);
    if (!existingProduct) {
      return next(new AppError("Product not found", 404));
    }

    await Product.delete(req.params.id);

    res.json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/reports/summary
 */
exports.getReportSummary = async (req, res, next) => {
  try {
    const totalProducts = await Product.getCount();
    const totalValue = await Product.getTotalValue();
    const categoryStats = await Product.getCategoryStats();
    const lowStockProducts = await Product.getLowStock(10);

    res.json({
      success: true,
      data: {
        totalProducts,
        totalValue,
        categoryStats,
        lowStockCount: lowStockProducts.length,
        lowStockProducts,
      },
    });
  } catch (error) {
    next(error);
  }
};
