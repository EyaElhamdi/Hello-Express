const express = require("express");
const router = express.Router();

// Tableau pour stocker les utilisateurs
const users = [];
let nextUserId = 0; // compteur pour l'ID automatique

// ------------------ POST /addUsers ------------------
router.post("/addUsers", (req, res) => {
  const newUser = { id: nextUserId++, ...req.body };
  users.push(newUser);
  res.status(201).send(newUser); // renvoie l'utilisateur ajouté avec l'ID
});

// ------------------ GET / ------------------
router.get("/", (req, res) => {
  res.send("ISG is good");
});

// ------------------ GET /Hello ------------------
router.get("/Hello", (req, res) => {
  res.send("Hello");
});

// ------------------ GET /users ------------------
router.get("/users", (req, res) => {
  if (users.length === 0) return res.status(404).send("No users found");
  res.status(200).send(users);
});

// ------------------ DELETE /deleteUsers/:idU ------------------
router.delete("/deleteUsers/:idU", (req, res) => {
  const index = users.findIndex((u) => u.id == req.params.idU);
  if (index === -1) return res.status(400).send("User not found");
  users.splice(index, 1);
  res.status(200).send("User deleted with success");
});

// ------------------ PUT /updateUsers/:idU ------------------
router.put("/updateUsers/:idU", (req, res) => {
  const index = users.findIndex((u) => u.id == req.params.idU);
  if (index === -1) return res.status(400).send("User not found");

  users[index] = { ...users[index], ...req.body };
  res.status(200).send("Updated with success");
});

// ------------------ PATCH /updateUsers/:idU ------------------
router.patch("/updateUsers/:idU", (req, res) => {
  const index = users.findIndex((u) => u.id == req.params.idU);
  if (index === -1) return res.status(400).send("User not found");

  users[index] = { ...users[index], ...req.body };
  res.status(200).send("Updated with success");
});

module.exports = router;
