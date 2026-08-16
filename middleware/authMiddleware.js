// Middleware de autenticacion.
// Revisa que la peticion traiga un token JWT valido antes de dejarla pasar.
const jwt = require('jsonwebtoken');

function verificarToken(req, res, next) {
  // El token viene en el header Authorization con el formato: "Bearer <token>"
  const cabecera = req.headers['authorization'];

  if (!cabecera) {
    return res.status(401).json({ mensaje: 'No se envio el token, acceso denegado' });
  }

  // Separamos la palabra "Bearer" del token en si
  const token = cabecera.split(' ')[1];
  if (!token) {
    return res.status(401).json({ mensaje: 'Formato de token invalido' });
  }

  try {
    // Verificamos el token con la clave secreta del .env
    const datos = jwt.verify(token, process.env.JWT_SECRET);

    // Guardamos los datos del usuario en la peticion para usarlos despues
    req.usuario = datos;

    next(); // todo ok, dejamos que la peticion siga
  } catch (error) {
    return res.status(401).json({ mensaje: 'Token invalido o expirado' });
  }
}

module.exports = verificarToken;
