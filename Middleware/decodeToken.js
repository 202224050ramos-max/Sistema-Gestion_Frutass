const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;

// Middleware que extrae el token del encabezado "Authorization: Bearer <token>",
// verifica firma y expiracion, y solo permite el paso si es valido.
const decodeToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';

    if (!authHeader) {
      return res.status(401).json({
        mensaje: '401: Falta el encabezado Authorization'
      });
    }

    // Formato esperado: Bearer <token>
    const partes = authHeader.split(' ');

    if (partes.length !== 2 || partes[0] !== 'Bearer' || !partes[1]) {
      return res.status(401).json({
        mensaje: '401: Formato de token invalido. Use "Authorization: Bearer <token>"'
      });
    }

    const token = partes[1];

    // Verifica firma y expiracion; lanza error si no es valido
    const decodificado = jwt.verify(token, JWT_SECRET);

    // Se adjunta la info del usuario decodificada para los controladores
    req.usuario = decodificado;

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        mensaje: '401: El token ha expirado'
      });
    }
    return res.status(401).json({
      mensaje: '401: Token invalido o no autorizado'
    });
  }
};

module.exports = decodeToken;
