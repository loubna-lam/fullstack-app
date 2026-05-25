// backend/server.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Connexion MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connecté"))
  .catch(err => console.error(err));

// Routes API
app.use("/api/users", require("./routes/users"));

// Servir les fichiers React buildés
app.use(express.static(path.join(__dirname, "../frontend/build")));

// Redirection React Router (toutes les routes non-API → index.html)
// ✅ Nouvelle syntaxe (Express 5)
app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/build/index.html"));
});

app.listen(PORT, () => console.log(`Serveur lancé sur le port ${PORT}`));