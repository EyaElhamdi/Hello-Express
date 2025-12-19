const express = require("express");
const app = express();
const PORT = 3000;
app.use(express.json()); // pour lire le body JSON

const userRouter = require("./Routes/userRoutes");
app.use(userRoutes); // tableau pour stocker les utilisateurs

// Démarrage du serveur
app.listen(PORT, () => console.log(`serveur en marche sur ${PORT}`));
