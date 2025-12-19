const express = require("express");
const app = express();

app.get("/Hello", (req, res) => {
  res.send("Hello");
});

const PORT = 3000;
app.get("/", (req,res) =>{
    res.send("ISG is good");
}
app.listen(PORT, () => console.log(`serveur en marche sur ${PORT}`));
