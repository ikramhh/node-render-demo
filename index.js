console.log("💡 Ce code vient du bon index.js !");

const express = require("express");
const app = express();

// Render fournit automatiquement une variable d'environnement PORT
const PORT = process.env.PORT || 3000;

// Route principale
app.get("/", (req, res) => {
  res.send("👋 Bonjour depuis Render ! 🚀");
});

// Lancer le serveur sur 0.0.0.0 (et pas localhost)
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Serveur en cours d'exécution sur http://0.0.0.0:${PORT}`);
});
