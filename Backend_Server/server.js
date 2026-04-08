const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());

const filePath = "data/users.txt";

// create folder/file if not exists
if (!fs.existsSync("data")) {
    fs.mkdirSync("data");
}
if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "");
}

// HOME ROUTE
app.get("/", (req, res) => {
    res.send("Server is running ✅");
});

// SAVE USER (NO ENCRYPTION)
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.send("Fill all fields ❌");
    }

    // save plain password (NOT SAFE ⚠️)
    fs.appendFileSync(filePath, JSON.stringify({ username, password }) + "\n");

    res.send("Saved (not secure) ⚠️");
});

// START SERVER
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});