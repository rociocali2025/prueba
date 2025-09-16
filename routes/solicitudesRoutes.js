// src/routes/solicitudesRoutes.js
const express = require('express');
const router = express.Router();
const solicitudesController = require('../controllers/solicitudesController');

// Ruta para crear nueva solicitud de recolección
router.post('/', solicitudesController.crearSolicitud);

// Ruta para obtener solicitudes por zona
//router.get('/', solicitudesController.obtenerSolicitudesPorZona);

// Ruta para aceptar una solicitud (recicladores)
//router.put('/:id/aceptar', solicitudesController.aceptarSolicitud);

// Ruta para obtener solicitudes de un usuario
//router.get('/usuario/:usuario_id', solicitudesController.obtenerSolicitudesUsuario);

// Ruta para cancelar una solicitud
//router.put('/:id/cancelar', solicitudesController.cancelarSolicitud);

module.exports = router;