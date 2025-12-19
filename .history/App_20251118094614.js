const express = require("express");
const app = express();

app.get("/Hello", (req, res) => {
  res.send("Hello");
});

app.get("/", (req, res) => {
  res.send("ISG is good");
});

app.get("/users", (req, res) => {
  if (users.length == 0) res.status(404).send("No users found");
  return;
}
res.status(200).send(users)
);

const PORT = 3000;
app.listen(PORT, () => console.log(`serveur en marche sur ${PORT}`));
