const express = require("express");
const router = express.Router();
const User = require("../models/User");

// GET tous les utilisateurs
router.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// POST créer un utilisateur
router.post("/", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.status(201).json(user);
});

module.exports = router;