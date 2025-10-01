const Consulta = require("../models/Consulta");

exports.obtenerConsultas = async (req, res) => {
  const consultas = await Consulta.find();
  res.json(consultas);
};

exports.crearConsulta = async (req, res) => {
  const nueva = new Consulta(req.body);
  await nueva.save();
  res.status(201).json(nueva);
};

exports.actualizarConsulta = async (req, res) => {
  const consulta = await Consulta.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(consulta);
};

exports.eliminarConsulta = async (req, res) => {
  await Consulta.findByIdAndDelete(req.params.id);
  res.json({ mensaje: "Consulta eliminada" });
};
