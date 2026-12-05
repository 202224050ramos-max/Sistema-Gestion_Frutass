const jwt = require('jsonwebtoken');

// Clave secreta y expiracion desde variables de entorno (nunca en el codigo)
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRA = process.env.JWT_EXPIRA || '1h';

// Genera y firma un token JWT con los datos no sensibles del usuario
const encodeToken = (usuario) => {
  if (!JWT_SECRET) {
    throw new Error('JWT_SECRET no esta definido en las variables de entorno');
  }

  const payload = {
    id: usuario._id,
    nombre: usuario.nombre
  };

  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRA,
    algorithm: 'HS256'
  });
};

module.exports = encodeToken;
