require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/database");

const app = express();
app.use(cors());
app.use(express.json());

const consultaRoutes = require("./routes/consultaRoutes");
app.use("/api/consultas", consultaRoutes);

connectDB();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
});