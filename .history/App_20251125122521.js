const express = require("express");
const app = express();

app.use(express.json()); // pour lire le body JSON

const users = []; // tableau pour stocker les utilisateurs
let nextUserId = 0; // compteur pour générer l'ID automatique

// POST /addUsers → ajoute un utilisateur
app.post("/addUsers", (req, res) => {
  const newUser = {
    id: nextUserId++, // ID auto-incrémenté
    ...req.body, // données envoyées dans le body
  };

  users.push(newUser);

  res.status(201).send(newUser); // renvoie l'utilisateur ajouté avec ID
});

// GET / → simple message
app.get("/", (req, res) => {
  res.send("ISG is good");
});

// GET /Hello → simple message
app.get("/Hello", (req, res) => {
  res.send("Hello");
});

// GET /users → liste tous les utilisateurs
app.get("/users", (req, res) => {
  if (users.length === 0) {
    return res.status(404).send("No users found");
  }
  res.status(200).send(users);
});

// DELETE /deleteUsers/:idU → supprime un utilisateur par ID
app.delete("/deleteUsers/:idU", (req, res) => {
  const { idU } = req.params;
  const findIndexUser = users.findIndex((U) => U.id == Number(idU));

  if (findIndexUser === -1) {
    return res.status(400).send("User not found");
  }

  users.splice(findIndexUser, 1);
  res.status(200).send("User deleted with success");
});

// PUT /updateUsers/:idU → met à jour un utilisateur par ID
app.put("/updateUsers/:idU", (req, res) => {
  const { idU } = req.params;
  const userIndex = users.findIndex((u) => u.id == Number(idU));

  if (userIndex === -1) {
    return res.status(400).send("User not found");
  }

  // Met à jour les champs envoyés dans le body
  users[userIndex] = {
    ...users[userIndex], // garde les anciennes données
    ...req.body, // remplace/ajoute les nouvelles
  };

  res.status(200).send(Updated with success); // renvoie l'utilisateur mis à jour
});

pp.patch("/updateUsers/:idU", (req, res) => {
  const { idU } = req.params;
  const userIndex = users.findIndex((u) => u.id == Number(idU));

  if (userIndex === -1) {
    return res.status(400).send("User not found");
  }

  // Met à jour les champs envoyés dans le body
  users[userIndex] = {
    ...users[userIndex], // garde les anciennes données
    ...req.body, // remplace/ajoute les nouvelles
  };

  res.status(200).send(Updated with success); // renvoie l'utilisateur mis à jour
});


const PORT = 3000;
app.listen(PORT, () => console.log(`serveur en marche sur ${PORT}`));
