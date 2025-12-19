const express = require("express");
const app = express();
app.use(express.json()); // pour lire le body JSON

const users = [];
let nextUserId = 0;

// GET /
app.get("/", (req, res) => {
  res.send("ISG is good");
});

// GET /Hello
app.get("/Hello", (req, res) => {
  res.send("Hello");
});

// GET /users
app.get("/users", (req, res) => {
  if (users.length === 0) {
    return res.status(404).send("No users found");
  }
  res.status(200).send(users);
});

// POST /addUsers
let nextUserId = 0;

app.post("/addUsers", (req, res) => {
  const newUser = {
    id: nextUserId++, // id automatique
    ...req.body, // données envoyées
  };
  users.push(newUser);
  res.status(201).send(newUser); // renvoie l'utilisateur ajouté
});

// DELETE /deleteUsers/:idU
app.delete("/deleteUsers/:idU", (req, res) => {
  const { idU } = req.params;
  const findIndexUser = users.findIndex((U) => U.id == Number(idU));

  if (findIndexUser === -1) {
    return res.status(400).send("User not found");
  } else {
    users.splice(findIndexUser, 1);
    res.status(200).send("User deleted with success");
  }
});

// Lancement du serveur
const PORT = 3000;
app.listen(PORT, () => console.log(`serveur en marche sur ${PORT}`));
