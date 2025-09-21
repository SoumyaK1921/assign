const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ Create customer
router.post("/customers", (req, res) => {
  const { first_name, last_name, phone_number } = req.body;

  // --- Validation ---
  if (!first_name || !last_name || !phone_number) {
    return res.status(400).json({ error: "All fields are required" });
  }
  if (!/^\d{10}$/.test(phone_number)) {
    return res.status(400).json({ error: "Phone number must be 10 digits" });
  }

  db.run(
    "INSERT INTO customers (first_name, last_name, phone_number) VALUES (?, ?, ?)",
    [first_name, last_name, phone_number],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, first_name, last_name, phone_number });
    }
  );
});

// ✅ Update customer
router.put("/customers/:id", (req, res) => {
  const { id } = req.params;
  const { first_name, last_name, phone_number } = req.body;

  // --- Validation ---
  if (!first_name || !last_name || !phone_number) {
    return res.status(400).json({ error: "All fields are required" });
  }
  if (!/^\d{10}$/.test(phone_number)) {
    return res.status(400).json({ error: "Phone number must be 10 digits" });
  }

  db.run(
    "UPDATE customers SET first_name = ?, last_name = ?, phone_number = ? WHERE id = ?",
    [first_name, last_name, phone_number, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0) return res.status(404).json({ error: "Customer not found" });
      res.json({ updated: true });
    }
  );
});