// Import modul
const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());

// Base URL JSONPlaceholder
const BASE_URL = "https://jsonplaceholder.typicode.com/users";

/**
 * ✅ CREATE USER (POST)
 * URL: /api/users
 * Method: POST
 * Body: { name, username, email }
 */
app.post("/api/users", async (req, res) => {
  try {
    const { name, username, email } = req.body;

    const response = await axios.post(BASE_URL, {
      name,
      username,
      email,
    });

    res.status(201).json({
      message: "User created successfully (simulasi JSONPlaceholder)",
      data: response.data,
    });
  } catch (error) {
    res.status(500).json({ message: "Error creating user", error: error.message });
  }
});

/**
 * ❌ DELETE USER
 * URL: /api/users/:id
 * Method: DELETE
 */
app.delete("/api/users/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const response = await axios.delete(`${BASE_URL}/${id}`);

    res.status(200).json({
      message: `User with ID ${id} deleted successfully (simulasi JSONPlaceholder)`,
      status: response.status,
    });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user", error: error.message });
  }
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});