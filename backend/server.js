const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MySQL Connection Pool (Updated for local MySQL)
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Ijse@1234', // Use your local MySQL root password
  database: 'ecommerce_db',
  port: 3306, // <--- Change this port
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Test DB connection
pool.getConnection((err, connection) => {
  if (err) {
    console.error('Database connection failed:', err.stack);
    return;
  }
  console.log('Successfully connected to MySQL database as ID', connection.threadId);
  connection.release();
});

// Simple API Route to get products
app.get('/api/products', (req, res) => {
  const query = 'SELECT * FROM products';
  pool.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching products:', err);
      return res.status(500).json({ error: 'Failed to fetch products' });
    }
    res.json(results);
  });
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});