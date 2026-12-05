const Ventas = require('../modelo/ventas.model');
const Usuarios = require('../modelo/usuarios.model');
const Frutas = require('../modelo/frutas.model');

// Alta de una venta (POST)
const alta = async (req, res) => {
  try {
    const { usuario, fruta, cantidad } = req.body;

    if (!usuario || !fruta || cantidad === undefined || cantidad === null) {
      return res.status(400).json({
        mensaje: '400: Faltan datos obligatorios (usuario, fruta, cantidad)'
      });
    }

    // Verificar que el usuario exista
    const usuarioExiste = await Usuarios.findById(usuario);
    if (!usuarioExiste) {
      return res.status(400).json({
        mensaje: '400: El usuario especificado no existe'
      });
    }

    // Verificar que la fruta exista para obtener su precio
    const frutaExiste = await Frutas.findById(fruta);
    if (!frutaExiste) {
      return res.status(400).json({
        mensaje: '400: La fruta especificada no existe'
      });
    }

    const cantidadNum = Number(cantidad);
    const total = frutaExiste.precio * cantidadNum;

    const venta = new Ventas({
      usuario,
      fruta,
      cantidad: cantidadNum,
      total
    });

    await venta.save();

    return res.status(200).json({
      mensaje: '200: Venta dada de alta correctamente',
      venta
    });
  } catch (error) {
    if (error.name === 'CastError' || error.name === 'ValidationError') {
      return res.status(400).json({
        mensaje: '400: Datos invalidos',
        error: error.message
      });
    }
    return res.status(500).json({
      mensaje: '500: Error interno del servidor al dar de alta',
      error: error.message
    });
  }
};

// Borrar una venta por id (DELETE)
const borrar = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ mensaje: '400: El id es obligatorio' });
    }

    const venta = await Ventas.findByIdAndDelete(id);

    if (!venta) {
      return res.status(400).json({ mensaje: '400: Venta no encontrada' });
    }

    return res.status(200).json({
      mensaje: '200: Venta eliminada correctamente',
      venta
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ mensaje: '400: Id invalido', error: error.message });
    }
    return res.status(500).json({
      mensaje: '500: Error interno del servidor al borrar',
      error: error.message
    });
  }
};

// Actualizar una venta por id (PUT)
const actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const { usuario, fruta, cantidad } = req.body;

    if (!id) {
      return res.status(400).json({ mensaje: '400: El id es obligatorio' });
    }

    if (!usuario || !fruta || cantidad === undefined || cantidad === null) {
      return res.status(400).json({
        mensaje: '400: Faltan datos obligatorios (usuario, fruta, cantidad)'
      });
    }

    const usuarioExiste = await Usuarios.findById(usuario);
    if (!usuarioExiste) {
      return res.status(400).json({
        mensaje: '400: El usuario especificado no existe'
      });
    }

    const frutaExiste = await Frutas.findById(fruta);
    if (!frutaExiste) {
      return res.status(400).json({
        mensaje: '400: La fruta especificada no existe'
      });
    }

    const cantidadNum = Number(cantidad);
    const total = frutaExiste.precio * cantidadNum;

    const venta = await Ventas.findByIdAndUpdate(
      id,
      { usuario, fruta, cantidad: cantidadNum, total },
      { returnDocument: 'after', runValidators: true }
    );

    if (!venta) {
      return res.status(400).json({ mensaje: '400: Venta no encontrada' });
    }

    return res.status(200).json({
      mensaje: '200: Venta actualizada correctamente',
      venta
    });
  } catch (error) {
    if (error.name === 'CastError' || error.name === 'ValidationError') {
      return res.status(400).json({ mensaje: '400: Datos invalidos', error: error.message });
    }
    return res.status(500).json({
      mensaje: '500: Error interno del servidor al actualizar',
      error: error.message
    });
  }
};

// Buscar todas las ventas (GET) - consulta general no mutable
const buscar = async (req, res) => {
  try {
    const ventas = await Ventas.find()
      .populate('usuario', 'nombre')
      .populate('fruta', 'nombre categoria precio');

    return res.status(200).json({
      mensaje: '200: Consulta realizada correctamente',
      total: ventas.length,
      ventas
    });
  } catch (error) {
    return res.status(500).json({
      mensaje: '500: Error interno del servidor al consultar',
      error: error.message
    });
  }
};

// Buscar una venta especifica por id (GET) - consulta no mutable
const buscarEspecifico = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ mensaje: '400: El id es obligatorio' });
    }

    const venta = await Ventas.findById(id)
      .populate('usuario', 'nombre')
      .populate('fruta', 'nombre categoria precio');

    if (!venta) {
      return res.status(400).json({ mensaje: '400: Venta no encontrada' });
    }

    return res.status(200).json({
      mensaje: '200: Consulta realizada correctamente',
      venta
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ mensaje: '400: Id invalido', error: error.message });
    }
    return res.status(500).json({
      mensaje: '500: Error interno del servidor al consultar',
      error: error.message
    });
  }
};

module.exports = {
  alta,
  borrar,
  actualizar,
  buscar,
  buscarEspecifico
};