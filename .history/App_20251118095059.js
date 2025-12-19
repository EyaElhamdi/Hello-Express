const express = require("express");
const app = express();

// Déclaration du tableau users
const users = [
  { id: 1, name: "Eya" },
  { id: 2, name: "Hamdi" },
];

app.get("/Hello", (req, res) => {
  res.send("Hello");
});

app.get("/", (req, res) => {
  res.send("ISG is good");
});

app.get("/users", (req, res) => {
  if (users.length === 0) return res.status(404).send("No users found");
  res.status(200).send(users);
});

const PORT = 3000;
app.listen(PORT, () => console.log(`serveur en marche sur ${PORT}`));
