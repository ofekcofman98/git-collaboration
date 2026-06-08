const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Host the dist folder — serves index.html, style.css, main.js, etc.
app.use(express.static(path.join(__dirname, "dist")));

// GET route that sends a secret message
app.get("/message", (req, res) => {
    res.send("The owl hoots twice before dawn");
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
