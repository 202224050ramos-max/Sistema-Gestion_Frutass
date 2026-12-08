const mongoose = require('mongoose');

// Esquema "Frutas"
const frutasSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre es obligatorio'],
    trim: true
  },
  categoria: {
    type: String,
    required: [true, 'La categoria es obligatoria'],
    trim: true
  },
  precio: {
    type: mongoose.Schema.Types.Double,
    required: [true, 'El precio es obligatorio']
  },
  fecha_creacion: {
    type: Date,
    default: Date.now
  }
});

// Modelo exportado
const Frutas = mongoose.model('Frutas', frutasSchema);

module.exports = Frutas;
