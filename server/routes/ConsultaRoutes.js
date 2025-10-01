// routes/consultaRoutes.js
const express = require("express");
const router = express.Router();
const consultaController = require("../controllers/consultaController");

router.get("/", consultaController.obtenerConsultas);
router.post("/", consultaController.crearConsulta);
router.put("/:id", consultaController.actualizarConsulta);
router.delete("/:id", consultaController.eliminarConsulta);
// Actualizar una consulta existente
router.put("/:id", async (req, res) => {
  try {
    const consulta = await Consulta.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(consulta);
  } catch (error) {
    res.status(400).json({ error: "Error al actualizar la consulta" });
  }
});


module.exports = router;
