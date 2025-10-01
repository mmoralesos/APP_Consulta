const mongoose = require("mongoose");

const consultaSchema = new mongoose.Schema({
  nombre: String,
  descripcion: String,
  fecha: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Consulta", consultaSchema);
