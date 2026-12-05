// Variables de entorno
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const frutasRoutes = require('./routers/frutas.routes');
const usuariosRoutes = require('./routers/usuarios.routes');
const ventasRoutes = require('./routers/ventas.routes');

const app = express();
const PUERTO = process.env.PUERTO || 8080;

app.use('/venta', ventasRoutes);

// Middleware para leer JSON en peticiones
app.use(express.json());

// Middleware para leer formularios (x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));
app.use(express.urlencoded({ extended: true }));

// Subdominio /fruta -> alta, borrar, actualizar, buscar, buscarEspecifico
// (protegidas con el middleware decodeToken)
app.use('/fruta', frutasRoutes);

// Rutas publicas de autenticacion -> /registro, /login
app.use('/', usuariosRoutes);

// Ruta raiz de prueba
app.get('/', (req, res) => {
  res.status(200).json({ mensaje: '200: Servidor de frutas funcionando' });
});

// Conexion con MongoDB (variable de entorno MONGO_URI)
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Conectado exitosamente a MongoDB Atlas');
    app.listen(PUERTO, () => {
      console.log(`200: Servidor escuchando en http://localhost:${PUERTO}`);
    });
  })
  .catch((err) => {
    console.error('Error al conectar a MongoDB:', err);
    process.exit(1);
  });

// Manejo de errores inesperados
process.on('unhandledRejection', (error) => {
  console.error('500: Error no manejado:', error.message);
});
