const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MySQL
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "voting_system"
});

// Get all candidates
app.get("/candidates", (req, res) => {
    db.query("SELECT * FROM candidates", (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

// Vote for candidate
app.post("/vote/:id", (req, res) => {
    const candidateId = req.params.id;
    db.query("UPDATE candidates SET votes = votes + 1 WHERE id = ?", [candidateId], (err) => {
        if (err) return res.status(500).send(err);
        res.json({ message: "Vote recorded!" });
    });
});

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));