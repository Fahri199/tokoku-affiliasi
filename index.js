const express = require("express");
const app = express();
const port = 3000;
const morgan = require("morgan");
const apiKeyAuth = require("./middleware/akseskhusus");

// Import koneksi database dari file db.js
const pool = require("./db.js");

app.use(morgan("dev"));
app.use(express.json()); // Middleware untuk mem-parsing body JSON
app.use(apiKeyAuth);

app.get("/users", async (req, res) => {
  try {
    // Query untuk mengambil semua data
    const [rows] = await pool.query("SELECT * FROM users");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
