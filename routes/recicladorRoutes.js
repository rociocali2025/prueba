// src/routes/recicladorRoutes.js
const express = require('express');
const router = express.Router();
const recicladorController = require('../controllers/recicladorController');

// Ruta para registro de recicladores
router.post('/registro', recicladorController.registrar);

// Ruta para login de recicladores  
router.post('/login', recicladorController.login);

// Ruta para obtener perfil del reciclador
router.get('/perfil/:id', recicladorController.obtenerPerfil);

// Ruta para actualizar perfil del reciclador
router.put('/perfil/:id', recicladorController.actualizarPerfil);

module.exports = router;