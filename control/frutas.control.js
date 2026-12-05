const Frutas = require('../modelo/frutas.model');

// Alta de una fruta (POST)
const alta = async (req, res) => {
  try {
    const { nombre, categoria, precio } = req.body;

    if (!nombre || !categoria || precio === undefined || precio === null) {
      return res.status(400).json({
        mensaje: '400: Faltan datos obligatorios (nombre, categoria, precio)'
      });
    }

    const fruta = new Frutas({ nombre, categoria, precio: Number(precio) });
    await fruta.save();

    return res.status(200).json({
      mensaje: '200: Fruta dada de alta correctamente',
      fruta
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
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

// Borrar una fruta por id (DELETE)
const borrar = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ mensaje: '400: El id es obligatorio' });
    }

    const fruta = await Frutas.findByIdAndDelete(id);

    if (!fruta) {
      return res.status(400).json({ mensaje: '400: Fruta no encontrada' });
    }

    return res.status(200).json({
      mensaje: '200: Fruta eliminada correctamente',
      fruta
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

// Actualizar una fruta por id (PUT)
const actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, categoria, precio } = req.body;

    if (!id) {
      return res.status(400).json({ mensaje: '400: El id es obligatorio' });
    }

    if (!nombre || !categoria || precio === undefined || precio === null) {
      return res.status(400).json({
        mensaje: '400: Faltan datos obligatorios (nombre, categoria, precio)'
      });
    }

    const fruta = await Frutas.findByIdAndUpdate(
      id,
      { nombre, categoria, precio },
      { returnDocument: 'after', runValidators: true }
    );

    if (!fruta) {
      return res.status(400).json({ mensaje: '400: Fruta no encontrada' });
    }

    return res.status(200).json({
      mensaje: '200: Fruta actualizada correctamente',
      fruta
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

// Buscar todas las frutas (GET) - consulta general no mutable
const buscar = async (req, res) => {
  try {
    const frutas = await Frutas.find();

    return res.status(200).json({
      mensaje: '200: Consulta realizada correctamente',
      total: frutas.length,
      frutas
    });
  } catch (error) {
    return res.status(500).json({
      mensaje: '500: Error interno del servidor al consultar',
      error: error.message
    });
  }
};

// Buscar una fruta especifica por id (GET) - consulta no mutable
const buscarEspecifico = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ mensaje: '400: El id es obligatorio' });
    }

    const fruta = await Frutas.findById(id);

    if (!fruta) {
      return res.status(400).json({ mensaje: '400: Fruta no encontrada' });
    }

    return res.status(200).json({
      mensaje: '200: Consulta realizada correctamente',
      fruta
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
