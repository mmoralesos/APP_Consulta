require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/database");

const app = express();
app.use(cors());
app.use(express.json());

// Tus rutas existentes para las consultas
const consultaRoutes = require("./routes/consultaRoutes");
app.use("/api/consultas", consultaRoutes);

// Rutas de autenticación
const authRoutes = require("./routes/authRoutes"); 
app.use("/api/auth", authRoutes);

connectDB();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
});

