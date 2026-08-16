// Rutas de autenticacion (registro e inicio de sesion).
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const verificarToken = require('../middleware/authMiddleware');

// POST /api/registro -> registra un usuario nuevo
router.post('/registro', authController.registro);

// POST /api/login -> inicia sesion y devuelve el token JWT
router.post('/login', authController.login);

// GET /api/perfil -> ruta protegida de prueba.
// El middleware verificarToken corre ANTES; si el token no es valido, no llega al callback.
router.get('/perfil', verificarToken, function (req, res) {
  res.json({
    mensaje: 'Accediste a una ruta protegida',
    usuario: req.usuario
  });
});

module.exports = router;
