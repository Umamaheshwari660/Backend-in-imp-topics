// server.js
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Home route
app.get('/', (req, res) => {
  res.send('Welcome to My Backend Server!');
});

// Example: Simple API route
app.get('/api/greet', (req, res) => {
  res.json({ message: 'Hello, Uma! 👋' });
});

// POST route example
app.post('/api/user', (req, res) => {
  const { name } = req.body;
  res.json({ message: `User ${name} added successfully!` });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
