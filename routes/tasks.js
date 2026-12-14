const express = require("express");
const router = express.Router();
const { readData, writeData } = require("../db");
const { authenticateToken } = require("../middleware/auth");

router.get("/", authenticateToken, (req, res) => {
  const data = readData();
  let tasks = data.tasks;

  if (req.user.role !== "admin") {
    tasks = tasks.filter((t) => t.userId === req.user.id);
  }

  res.json(tasks);
});

router.post("/", authenticateToken, (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Judul tugas wajib diisi" });
  }

  const data = readData();
  const newTask = {
    id: Date.now().toString(),
    title,
    description: description || "",
    status: "pending",
    userId: req.user.id,
    createdAt: new Date().toISOString(),
  };

  data.tasks.push(newTask);
  writeData(data);

  res.status(201).json({ message: "Tugas berhasil dibuat", task: newTask });
});

router.get("/:id", authenticateToken, (req, res) => {
  const data = readData();
  const task = data.tasks.find((t) => t.id === req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Tugas tidak ditemukan" });
  }

  if (req.user.role !== "admin" && task.userId !== req.user.id) {
    return res.status(403).json({ message: "Akses ditolak ke tugas ini" });
  }

  res.json(task);
});

router.put("/:id", authenticateToken, (req, res) => {
  const { title, description, status } = req.body;

  const data = readData();
  const taskIndex = data.tasks.findIndex((t) => t.id === req.params.id);

  if (taskIndex === -1) {
    return res.status(404).json({ message: "Tugas tidak ditemukan" });
  }

  const task = data.tasks[taskIndex];

  if (req.user.role !== "admin" && task.userId !== req.user.id) {
    return res.status(403).json({ message: "Akses ditolak ke tugas ini" });
  }

  data.tasks[taskIndex] = {
    ...task,
    title: title !== undefined ? title : task.title,
    description: description !== undefined ? description : task.description,
    status: status !== undefined ? status : task.status,
    updatedAt: new Date().toISOString(),
  };

  writeData(data);

  res.json({ message: "Tugas berhasil diperbarui", task: data.tasks[taskIndex] });
});

router.delete("/:id", authenticateToken, (req, res) => {
  const data = readData();
  const taskIndex = data.tasks.findIndex((t) => t.id === req.params.id);

  if (taskIndex === -1) {
    return res.status(404).json({ message: "Tugas tidak ditemukan" });
  }

  const task = data.tasks[taskIndex];

  if (task.userId !== req.user.id) {
    return res.status(403).json({ message: "Akses ditolak ke tugas ini" });
  }

  data.tasks.splice(taskIndex, 1);
  writeData(data);

  res.json({ message: "Tugas berhasil dihapus" });
});

module.exports = router;
