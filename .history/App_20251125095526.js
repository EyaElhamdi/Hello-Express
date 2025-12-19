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

// Démarrage du serveur
const PORT = 3000;
app.listen(PORT, () => console.log(`serveur en marche sur ${PORT}`));
