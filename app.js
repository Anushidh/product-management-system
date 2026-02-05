// app.js
// Main application file - Product Management System
// Entry point for the Node.js application

const express = require("express");
const session = require("express-session");
const path = require("path");
require("dotenv").config();
require("./config/database");

// Import routes
const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/products");
const apiRoutes = require("./routes/api");

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Session configuration
app.use(
  session({
    secret: process.env.SESSION_SECRET || "your-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    },
  }),
);

// Routes
app.use("/", authRoutes); // Authentication routes (login, register, logout)
app.use("/", productRoutes); // Product page routes (dashboard, forms, reports)
app.use("/api", apiRoutes); // REST API routes

// Root route - redirect to login or dashboard
app.get("/", (req, res) => {
  if (req.session && req.session.userId) {
    res.redirect("/dashboard");
  } else {
    res.redirect("/login");
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).send("<h1>404 - Page Not Found</h1>");
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);

  const status = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  const success = err.success || false;
  const title = err.title

  // If it's a view-related error
  if (err.view) {
    return res.status(status).render(err.view, {
      error: message,
      title: title,
      success: success,
    });
  }

  // API error
  if (req.originalUrl.startsWith("/api")) {
    return res.status(status).json({ success: false, message });
  }

  // Fallback
  res.status(500).send("<h1>500 - Internal Server Error</h1>");
});

// Start server
app.listen(PORT, () => {
  console.clear();
  console.log("=".repeat(50));
  console.log("Product Management System");
  console.log("=".repeat(50));
  console.log(`✓ Server running on http://localhost:${PORT}`);
  console.log(`✓ Environment: ${process.env.NODE_ENV || "development"}`);
  console.log("=".repeat(50));
  console.log("\nAvailable Routes:");
  console.log("  Login:      http://localhost:" + PORT + "/login");
  console.log("  Register:   http://localhost:" + PORT + "/register");
  console.log("  Dashboard:  http://localhost:" + PORT + "/dashboard");
  console.log("  Reports:    http://localhost:" + PORT + "/reports");
  console.log("  API Docs:   http://localhost:" + PORT + "/api/products");
  console.log("=".repeat(50));
});

module.exports = app;
