const Product = require("../models/Product");
const User = require("../models/User");
const AppError = require("../utils/AppError");

/**
 * GET /dashboard
 * Display dashboard with product listing
 */
exports.getDashboard = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 5; // products per page
    const offset = (page - 1) * limit;

    const [products, totalProducts] = await Promise.all([
      Product.getAll(limit, offset),
      Product.getCount(),
    ]);

    const totalPages = Math.ceil(totalProducts / limit);

    const user = await User.findById(req.session.userId);

    if (!user) {
      return next(new AppError("User not found", 404));
    }
    res.render("dashboard", {
      products,
      user: user,
      currentPage: page,   
      totalPages,
      title: "Dashboard - Product Management System",
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /products/add
 * Display add product form
 */
exports.getAddProduct = async (req, res) => {
  const user = await User.findById(req.session.userId);

  if (!user) {
    return next(new AppError("User not found", 404));
  }
  res.render("product-form", {
    product: null,
    action: "Add",
    user: user,
    title: "Add Product - Product Management System",
  });
};

/**
 * GET /products/edit/:id
 * Display edit product form
 */
exports.getEditProduct = async (req, res, next) => {
  try {
    const product = await Product.getById(req.params.id);

    if (!product) {
      return next(new AppError("Product not found", 404));
    }

    const user = await User.findById(req.session.userId);

    if (!user) {
      return next(new AppError("User not found", 404));
    }

    res.render("product-form", {
      product,
      action: "Edit",
      user: user,
      title: "Edit Product - Product Management System",
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /reports
 * Display reports and statistics
 */
exports.getReports = async (req, res, next) => {
  try {
    const totalProducts = await Product.getCount();
    const totalValue = await Product.getTotalValue();
    const categoryStats = await Product.getCategoryStats();
    const lowStockProducts = await Product.getLowStock(10);

    const user = await User.findById(req.session.userId);
    
    if (!user) {
      return next(new AppError("User not found", 404));
    }

    res.render("reports", {
      totalProducts,
      totalValue,
      categoryStats,
      lowStockProducts,
      user: user,
      title: "Reports - Product Management System",
    });
  } catch (error) {
    next(error);
  }
};
