const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ MYSQL (IMPORTANT FIX: use pool for stability)
const db = mysql.createPool({
    host: "localhost",
    user: "your_username",
    password: "your_password",  // 🔴 CHANGE THIS
    database: "portfolio_db",
    waitForConnections: true,
    connectionLimit: 10
});

// ✅ TEST ROUTE
app.get("/", (req, res) => {
    res.send("Backend is running 🚀");
});

// ✅ PROJECTS ROUTE (SAFE)
app.get("/projects", (req, res) => {
    console.log("GET /projects hit");

    db.query("SELECT * FROM projects", (err, result) => {
        if (err) {
            console.log("DB ERROR:", err.message);
            return res.status(500).json({ error: err.message });
        }

        res.json(result);
    });
});

// ✅ CONTACT ROUTE
app.post("/contact", (req, res) => {
    const { name, email, message } = req.body;

    db.query(
        "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)",
        [name, email, message],
        (err) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json({ message: "Message saved successfully" });
        }
    );
});

// ✅ START SERVER
app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});