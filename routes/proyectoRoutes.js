// Rutas del CRUD de proyectos. Todas van protegidas con el middleware del token.
const express = require('express');
const router = express.Router();
const proyectoController = require('../controllers/proyectoController');
const verificarToken = require('../middleware/authMiddleware');

// Todas estas rutas cuelgan de /api/proyectos (se define en server.js)
router.post('/', verificarToken, proyectoController.crear);       // crear
router.get('/', verificarToken, proyectoController.listar);       // listar todos
router.get('/:id', verificarToken, proyectoController.obtener);   // ver uno
router.put('/:id', verificarToken, proyectoController.actualizar);// editar
router.delete('/:id', verificarToken, proyectoController.eliminar);// eliminar

module.exports = router;
