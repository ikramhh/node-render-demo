// Importer Express
const express = require("express");
const app = express();

// Définir le port
const PORT = process.env.PORT || 3000;

// Route principale
app.get("/", (req, res) => {
  res.send("👋 Bonjour depuis Render!🚀");
});

// Lancer le serveur
app.listen(PORT, () => {
  console.log(`Serveur en cours d'exécution sur http://localhost:${PORT}`);
});
