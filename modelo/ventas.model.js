const mongoose = require('mongoose');

const ventasSchema = new mongoose.Schema({
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuarios',
    required: [true, 'El usuario es obligatorio']
  },
  fruta: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Frutas',
    required: [true, 'La fruta es obligatoria']
  },
  cantidad: {
    type: Number,
    required: [true, 'La cantidad es obligatoria'],
    min: [1, 'La cantidad minima es 1']
  },
  total: {
    type: mongoose.Schema.Types.Double,
    required: [true, 'El total es obligatorio']
  },
  fecha_creacion: {
    type: Date,
    default: Date.now
  }
});

const Ventas = mongoose.model('Ventas', ventasSchema);

module.exports = Ventas;