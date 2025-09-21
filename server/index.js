const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to SQLite database
const db = new sqlite3.Database("./database.db", (err) => {
  if (err) console.error(err.message);
  console.log("Connected to SQLite database.");
});

// Create tables if not exist
db.run(`CREATE TABLE IF NOT EXISTS customers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL
)`);

db.run(`CREATE TABLE IF NOT EXISTS addresses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_id INTEGER,
  street TEXT,
  city TEXT,
  state TEXT,
  zip TEXT,
  FOREIGN KEY(customer_id) REFERENCES customers(id)
)`);

// ----------------- CRUD APIs -----------------

// Get all customers
app.get("/api/customers", (req, res) => {
  db.all("SELECT * FROM customers", [], (err, rows) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ data: rows });
  });
});

// Create customer
app.post("/api/customers", (req, res) => {
  const { first_name, last_name } = req.body;
  db.run(
    `INSERT INTO customers (first_name, last_name) VALUES (?, ?)`,
    [first_name, last_name],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

// Update customer
app.put("/api/customers/:id", (req, res) => {
  const { first_name, last_name } = req.body;
  db.run(
    `UPDATE customers SET first_name=?, last_name=? WHERE id=?`,
    [first_name, last_name, req.params.id],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ updated: this.changes });
    }
  );
});

// Delete customer
app.delete("/api/customers/:id", (req, res) => {
  db.run(`DELETE FROM customers WHERE id=?`, [req.params.id], function (err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

// Get addresses for customer
app.get("/api/customers/:id/addresses", (req, res) => {
  db.all(
    `SELECT * FROM addresses WHERE customer_id=?`,
    [req.params.id],
    (err, rows) => {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ data: rows });
    }
  );
});

// Add address
app.post("/api/customers/:id/addresses", (req, res) => {
  const { street, city, state, zip } = req.body;
  db.run(
    `INSERT INTO addresses (customer_id, street, city, state, zip) VALUES (?, ?, ?, ?, ?)`,
    [req.params.id, street, city, state, zip],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));