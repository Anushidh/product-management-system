const User = require("../models/User");
const AppError = require("../utils/AppError");

/**
 * GET /login
 */
exports.getLogin = (req, res) => {
  res.render("login", {
    error: null,
    success: null,
    title: "Login - Product Management System",
  });
};

/**
 * POST /login
 */
exports.postLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(
        new AppError("Please provide both email and password", 400),
      );
    }

    const user = await User.findByEmail(email);
    if (!user) {
      return next(new AppError("Invalid email or password", 401));
    }

    const isValidPassword = await User.verifyPassword(password, user.password);

    if (!isValidPassword) {
      return next(new AppError("Invalid email or password", 401));
    }

    req.session.userId = user.id;
    res.redirect("/dashboard");
  } catch (error) {
    next(error);
  }
};

/**
 * GET /register
 */
exports.getRegister = (req, res) => {
  res.render("register", {
    error: null,
    success: null,
    title: "Register - Product Management System",
  });
};

/**
 * POST /register
 */
exports.postRegister = async (req, res, next) => {
  try {
    const { username, email, password, confirmPassword } = req.body;

    if (!username || !email || !password || !confirmPassword) {
      return next(new AppError("All fields are required", 400));
    }

    if (password !== confirmPassword) {
      return next(new AppError("Passwords do not match", 400));
    }

    if (password.length < 6) {
      return next(
        new AppError(
          "Password must be at least 6 characters long",
          400
        ),
      );
    }

    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return next(new AppError("Email already registered", 409, "register"));
    }

    await User.create({ username, email, password });

    res.render("register", {
      error: null,
      success: "Registration successful! Please login.",
      title: "Register - Product Management System",
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /logout
 */
exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error("Logout error:", err);
    }
    res.redirect("/login");
  });
};
