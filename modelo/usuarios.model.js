const mongoose = require('mongoose');

// Esquema "Usuarios" - la contrasena se guarda SOLO como hash (bcrypt)
// y con select:false para que nunca aparezca en las consultas por defecto.
const usuariosSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre es obligatorio'],
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: [true, 'El password es obligatorio'],
    select: false
  },
  fecha_creacion: {
    type: Date,
    default: Date.now
  }
});

// Modelo exportado
const Usuarios = mongoose.model('Usuarios', usuariosSchema);

module.exports = Usuarios;
