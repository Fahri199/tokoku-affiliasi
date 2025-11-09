const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "localhost", // Ganti jika MySQL Anda tidak di localhost
  user: "root", // Ganti dengan username MySQL Anda
  password: "Fahri2004_", // Ganti dengan password MySQL Anda
  database: "db2", // Ganti dengan nama database Anda
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

module.exports = pool;
