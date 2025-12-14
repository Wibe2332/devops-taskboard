const express = require("express");
const db = require("../db");

const router = express.Router();

router.get("/", (_req, res) => {
  db.all("SELECT * FROM tasks ORDER BY id DESC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: "DB error" });
    res.json(rows);
  });
});

router.post("/", (req, res) => {
  const { title } = req.body;
  if (!title || String(title).trim().length < 2) {
    return res.status(400).json({ error: "Title too short" });
  }

  db.run("INSERT INTO tasks(title, done) VALUES(?, 0)", [String(title).trim()], function (err) {
    if (err) return res.status(500).json({ error: "DB error" });
    res.status(201).json({ id: this.lastID, title: String(title).trim(), done: 0 });
  });
});

router.patch("/:id/toggle", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isFinite(id)) return res.status(400).json({ error: "Invalid id" });

  db.get("SELECT done FROM tasks WHERE id = ?", [id], (err, row) => {
    if (err) return res.status(500).json({ error: "DB error" });
    if (!row) return res.status(404).json({ error: "Not found" });

    const newDone = row.done ? 0 : 1;
    db.run("UPDATE tasks SET done = ? WHERE id = ?", [newDone, id], function (err2) {
      if (err2) return res.status(500).json({ error: "DB error" });
      res.json({ id, done: newDone });
    });
  });
});

module.exports = router;
