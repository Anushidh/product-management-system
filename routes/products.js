// routes/products.js
// Product management routes

const express = require("express");
const router = express.Router();
const { isAuthenticated } = require("../middleware/auth");
const productController = require("../controllers/productController");

router.get("/dashboard", isAuthenticated, productController.getDashboard);

router.get("/products/add", isAuthenticated, productController.getAddProduct);

router.get(
  "/products/edit/:id",
  isAuthenticated,
  productController.getEditProduct,
);

router.get("/reports", isAuthenticated, productController.getReports);

module.exports = router;
