const express = require("express");
const app = express();
app.use(express.json()); // ← obligatoire pour lire le body JSON


const users = [];

app.get("/Hello", (req, res) => {
  res.send("Hello");
});
//-------------GET-----------//
app.get("/", (req, res) => {
  res.send("ISG is good");
});

app.get("/users", (req, res) => {
  if (users.length === 0) {
    return res.status(404).send("No users found");
  }
  res.status(200).send(users);
});

const PORT = 3000;
//--------------POST---------------//
app.post("/addUsers", (req, res) => {
  users.push(req.body);
  res.status(201).send("user added with success");
});
app.listen(PORT, () => console.log(`serveur en marche sur ${PORT}`));

let nextUserId = 0;

app.post("/addUsers", (req, res) => {
  const newUser = {
    id: nextUserId++,  // id automatique
    ...req.body         // les infos envoyées dans le body
  };

  users.push(newUser);

  res.status(201).send(newUser); // renvoie l'utilisateur ajouté
});


  users.push(newUser);

  res.status(201).send("User added with success");
});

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

app.listen(PORT, () => console.log(`serveur en marche sur ${PORT}`));
