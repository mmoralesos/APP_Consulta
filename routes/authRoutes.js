const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// Ruta para registrar un nuevo usuario
// URL final será: POST http://localhost:3000/api/auth/register
router.post("/register", authController.registerUser);

// Ruta para iniciar sesión
// URL final será: POST http://localhost:3000/api/auth/login
router.post("/login", authController.loginUser);

module.exports = router;
