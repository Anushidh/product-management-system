// routes/api.js
// REST API routes for product CRUD operations

const express = require("express");
const router = express.Router();
const { isAuthenticated } = require("../middleware/auth");
const productApiController = require("../controllers/productApiController");

router.get("/products", isAuthenticated, productApiController.getAllProducts);
router.get(
  "/products/:id",
  isAuthenticated,
  productApiController.getProductById,
);

router.post("/products", isAuthenticated, productApiController.createProduct);
router.put(
  "/products/:id",
  isAuthenticated,
  productApiController.updateProduct,
);
router.delete(
  "/products/:id",
  isAuthenticated,
  productApiController.deleteProduct,
);

router.get(
  "/reports/summary",
  isAuthenticated,
  productApiController.getReportSummary,
);

module.exports = router;
