const bcrypt = require('bcrypt');
const Usuarios = require('../modelo/usuarios.model');
const encodeToken = require('../Middleware/encodeToken');

// Numero de rondas de hash bcrypt
const RONDAS_BCRYPT = 10;

// Registro de un usuario (POST) - ruta publica
const registro = async (req, res) => {
  try {
    const { nombre, password } = req.body;

    if (!nombre || !password) {
      return res.status(400).json({
        mensaje: '400: Faltan datos obligatorios (nombre, password)'
      });
    }

    if (String(password).length < 6) {
      return res.status(400).json({
        mensaje: '400: El password debe tener al menos 6 caracteres'
      });
    }

    // Verificar si el usuario ya existe
    const existe = await Usuarios.findOne({ nombre });

    if (existe) {
      return res.status(400).json({
        mensaje: '400: El usuario ya existe'
      });
    }

    // Hashear la contraseña antes de guardarla (nunca en texto plano)
    const hash = await bcrypt.hash(String(password), RONDAS_BCRYPT);

    const usuario = new Usuarios({ nombre, password: hash });
    await usuario.save();

    // Respuesta sin información sensible (sin password ni hash)
    return res.status(200).json({
      mensaje: '200: Usuario registrado correctamente',
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        fecha_creacion: usuario.fecha_creacion
      }
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        mensaje: '400: Datos invalidos',
        error: error.message
      });
    }
    if (error.code === 11000) {
      return res.status(400).json({
        mensaje: '400: El usuario ya existe'
      });
    }
    return res.status(500).json({
      mensaje: '500: Error interno del servidor al registrar',
      error: error.message
    });
  }
};

// Login de un usuario (POST) - ruta publica
const login = async (req, res) => {
  try {
    const { nombre, password } = req.body;

    if (!nombre || !password) {
      return res.status(400).json({
        mensaje: '400: Faltan datos obligatorios (nombre, password)'
      });
    }

    // password tiene select:false, por eso se solicita con "+password"
    const usuario = await Usuarios.findOne({ nombre }).select('+password');

    if (!usuario) {
      return res.status(401).json({
        mensaje: '401: Credenciales incorrectas'
      });
    }

    // Compara la contraseña recibida con el hash almacenado
    const coincide = await bcrypt.compare(String(password), usuario.password);

    if (!coincide) {
      return res.status(401).json({
        mensaje: '401: Credenciales incorrectas'
      });
    }

    // Genera el token JWT si las credenciales son correctas
    const token = encodeToken(usuario);

    // Respuesta con el token y la info no sensible del usuario
    return res.status(200).json({
      mensaje: '200: Login exitoso',
      token,
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        fecha_creacion: usuario.fecha_creacion
      }
    });
  } catch (error) {
    return res.status(500).json({
      mensaje: '500: Error interno del servidor al iniciar sesion',
      error: error.message
    });
  }
};

module.exports = {
  registro,
  login
};
