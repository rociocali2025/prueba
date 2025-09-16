const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/registro', userController.registrar);
router.post('/login', userController.login);
router.get('/perfil/:id', userController.obtenerPerfil);
router.put('/perfil/:id', userController.actualizarPerfil);

module.exports = router;