const express = require("express");
const passport = require("passport");
const { UserModel } = require("../model/UserModel");

const router = express.Router();

function sanitizeUser(user) {
  return {
    id: user._id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
  };
}

router.post("/register", (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  if (!firstName?.trim() || !lastName?.trim() || !email?.trim() || !password) {
    return res.status(400).json({ error: "All fields are required." });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters." });
  }

  const user = new UserModel({
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    email: email.trim().toLowerCase(),
  });

  UserModel.register(user, password, (err, registeredUser) => {
    if (err) {
      const message =
        err.name === "UserExistsError"
          ? "An account with this email already exists."
          : err.message || "Signup failed.";
      return res.status(400).json({ error: message });
    }

    req.login(registeredUser, (loginErr) => {
      if (loginErr) {
        return res.status(500).json({ error: "Account created but login failed." });
      }
      return res.status(201).json({
        message: "Signup successful!",
        user: sanitizeUser(registeredUser),
      });
    });
  });
});

router.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) {
      return res.status(500).json({ error: "Login failed." });
    }
    if (!user) {
      return res.status(401).json({ error: info?.message || "Invalid email or password." });
    }
    req.login(user, (loginErr) => {
      if (loginErr) {
        return res.status(500).json({ error: "Login failed." });
      }
      return res.json({ message: "Login successful!", user: sanitizeUser(user) });
    });
  })(req, res, next);
});

router.post("/logout", (req, res) => {
  req.logout((err) => {
    if (err) {
      return res.status(500).json({ error: "Logout failed." });
    }
    res.json({ message: "Logged out successfully." });
  });
});

router.get("/me", (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: "Not logged in." });
  }
  res.json({ user: sanitizeUser(req.user) });
});

module.exports = router;
