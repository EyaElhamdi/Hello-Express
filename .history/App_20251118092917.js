const express = require("express");
const app = express();

app.get("/Hello", (req, res) => {
  res.send("Hello");
});

const PORT = 3000;
app.get("/")
app.listen(PORT, () => console.log(`serveur en marche sur ${PORT}`));
