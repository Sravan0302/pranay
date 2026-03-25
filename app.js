const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// Temporary database (array)
let users = [];

// Route: Handle form submission
app.post("/register", (req, res) => {
    const { name, email, password } = req.body;

    // Basic validation
    if (!name || !email || !password) {
        return res.send("All fields are required!");
    }

    if (password.length < 6) {
        return res.send("Password must be at least 6 characters!");
    }

    // Save user
    users.push({ name, email, password });

    console.log(users);

    res.send("Registration successful!");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
