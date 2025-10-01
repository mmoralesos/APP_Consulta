// app.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Inicializar app
const app = express();
app.use(cors());
app.use(express.json());

// Importar rutas correctamente
const consultaRoutes = require("./routes/consultaRoutes.js"); // Asegúrate que este archivo exista

// Usar rutas solo si están bien definidas
if (typeof consultaRoutes === "function" || typeof consultaRoutes === "object") {
  app.use("/api/consultas", consultaRoutes);
} else {
  console.error("❌ Las rutas no están bien definidas en consultaRoutes");
}

// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Conectado a MongoDB Local");
    app.listen(3000, () => {
      console.log("🚀 Servidor corriendo en http://localhost:3000");
    });
  })
  .catch(err => {
    console.error("❌ Error de conexión a MongoDB:", err.message);
  });
