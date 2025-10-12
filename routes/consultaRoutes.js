const express = require("express");
const router = express.Router();
const consultaController = require("../controllers/consultaController");
const auth = require("../middleware/auth"); // <-- 1. IMPORTAMOS NUESTRO GUARDIÁN

// --- Rutas Públicas (Cualquiera puede crear una consulta) ---
router.post("/", consultaController.crearConsulta);

// --- Rutas Protegidas (Solo usuarios con token válido pueden acceder) ---
// 2. AÑADIMOS 'auth' COMO SEGUNDO PARÁMETRO.
// Esto obliga a que el middleware 'auth' se ejecute ANTES que el controlador.
router.get("/", auth, consultaController.obtenerConsultas);
router.put("/:id", auth, consultaController.actualizarConsulta);
router.delete("/:id", auth, consultaController.eliminarConsulta);

module.exports = router;
