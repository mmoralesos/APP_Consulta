const Consulta = require("../models/Consulta");

exports.crearConsulta = async (req, res) => {
  try {
    const nueva = new Consulta(req.body);
    const guardado = await nueva.save();
    res.status(201).json(guardado);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.obtenerConsultas = async (req, res) => {
  try {
    const datos = await Consulta.find().sort({ fecha: -1 });
    res.json(datos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.actualizarConsulta = async (req, res) => {
  try {
    const actualizada = await Consulta.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(actualizada);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.eliminarConsulta = async (req, res) => {
  try {
    await Consulta.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Consulta eliminada" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};