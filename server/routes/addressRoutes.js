const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ Add new address
router.post("/customers/:customerId/addresses", (req, res) => {
  const { customerId } = req.params;
  const { address_details, city, state, pin_code } = req.body;

  // --- Validation ---
  if (!address_details || !city || !state || !pin_code) {
    return res.status(400).json({ error: "All fields are required" });
  }
  if (!/^\d{6}$/.test(pin_code)) {
    return res.status(400).json({ error: "PIN code must be 6 digits" });
  }

  db.run(
    "INSERT INTO addresses (customer_id, address_details, city, state, pin_code) VALUES (?, ?, ?, ?, ?)",
    [customerId, address_details, city, state, pin_code],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, customer_id: customerId });
    }
  );
});

// ✅ Update address
router.put("/addresses/:id", (req, res) => {
  const { id } = req.params;
  const { address_details, city, state, pin_code } = req.body;

  // --- Validation ---
  if (!address_details || !city || !state || !pin_code) {
    return res.status(400).json({ error: "All fields are required" });
  }
  if (!/^\d{6}$/.test(pin_code)) {
    return res.status(400).json({ error: "PIN code must be 6 digits" });
  }

  db.run(
    "UPDATE addresses SET address_details = ?, city = ?, state = ?, pin_code = ? WHERE id = ?",
    [address_details, city, state, pin_code, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0) return res.status(404).json({ error: "Address not found" });
      res.json({ updated: true });
    }
  );
});