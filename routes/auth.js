const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { readData, writeData } = require("../db");
const { JWT_SECRET } = require("../middleware/auth");

router.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username dan password wajib diisi" });
  }

  const data = readData();
  const existing = data.users.find((u) => u.username === username);
  if (existing) {
    return res.status(400).json({ message: "Username sudah terdaftar" });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);
  const newUser = {
    id: Date.now().toString(),
    username,
    password: hashedPassword,
    role: "user",
    createdAt: new Date().toISOString(),
  };

  data.users.push(newUser);
  writeData(data);

  res.status(201).json({ message: "Registrasi berhasil", user: { id: newUser.id, username: newUser.username, role: newUser.role } });
});

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username dan password wajib diisi" });
  }

  const data = readData();
  const user = data.users.find((u) => u.username === username);
  if (!user) {
    return res.status(401).json({ message: "Username atau password salah" });
  }

  const valid = bcrypt.compareSync(password, user.password);
  if (!valid) {
    return res.status(401).json({ message: "Username atau password salah" });
  }

  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    JWT_SECRET,
    { expiresIn: "2h" }
  );

  res.json({
    message: "Login berhasil",
    token,
    user: { id: user.id, username: user.username, role: user.role },
  });
});

module.exports = router;
