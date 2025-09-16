// src/controllers/solicitudesController.js
const db = require('../config/database');

const solicitudesController = {
    // Crear nueva solicitud de recolección
    crearSolicitud: (req, res) => {
        const { nombre_usuario, direccion, telefono, zona, fecha, material, reciclador_id, usuario_id } = req.body;
        
        // Validar campos obligatorios
        if (!nombre_usuario || !direccion || !telefono || !zona || !fecha || !reciclador_id) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios' });
        }

        const query = `
            INSERT INTO solicitudes (nombre_usuario, direccion, telefono, zona, fecha, material, reciclador_id, usuario_id, estado) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pendiente')
        `;
        
        db.query(query, [nombre_usuario, direccion, telefono, zona, fecha, material || null, reciclador_id, usuario_id || null], 
            (err, result) => {
                if (err) {
                    console.error('Error en la base de datos:', err);
                    return res.status(500).json({ error: 'Error interno del servidor' });
                }
                
                res.status(201).json({ 
                    mensaje: 'Solicitud creada exitosamente', 
                    id_solicitud: result.insertId 
                });
            }
        );
    },
    // ... (el resto de tus métodos se mantiene igual)
};

module.exports = solicitudesController;