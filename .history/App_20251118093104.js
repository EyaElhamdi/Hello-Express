const express = require("express");
const app = express();

// Route /Hello
app.get("/Hello", (req, res) => {
  res.send("Hello");
});

// Route /
app.get("/", (req, res) => {
  res.send("ISG is good");
});

const PORT = 3000;
app.listen(PORT, () => console.log(`serveur en marche sur ${PORT}`));
