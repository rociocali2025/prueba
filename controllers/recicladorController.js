// controllers/recicladorController.js
const db = require('../config/database');
const bcrypt = require('bcrypt');

const recicladorController = {
    // Registrar nuevo reciclador
    registrar: async (req, res) => {
        try {
            const { nombre, telefono, direccion, zona, password } = req.body;
            
            if (!nombre || !telefono || !direccion || !zona || !password) {
                return res.status(400).json({ error: 'Todos los campos son obligatorios' });
            }

            // Verificar si el reciclador ya existe
            const checkQuery = 'SELECT * FROM recicladores WHERE telefono = ?';
            db.query(checkQuery, [telefono], async (err, results) => {
                if (err) {
                    console.error('Error en la base de datos:', err);
                    return res.status(500).json({ error: 'Error interno del servidor' });
                }
                
                if (results.length > 0) {
                    return res.status(409).json({ error: 'El reciclador ya está registrado' });
                }
                
                // Hash de la contraseña
                const hashedPassword = await bcrypt.hash(password, 10);
                
                // Insertar nuevo reciclador
                const insertQuery = `
                    INSERT INTO recicladores (nombre, telefono, direccion, zona, password) 
                    VALUES (?, ?, ?, ?, ?)
                `;
                
                db.query(insertQuery, [nombre, telefono, direccion, zona, hashedPassword], 
                    (err, result) => {
                        if (err) {
                            console.error('Error en la base de datos:', err);
                            return res.status(500).json({ error: 'Error interno del servidor' });
                        }
                        
                        res.status(201).json({ 
                            mensaje: 'Reciclador registrado exitosamente', 
                            id_reciclador: result.insertId 
                        });
                    }
                );
            });
            
        } catch (error) {
            console.error('Error:', error);
            res.status(500).json({ error: 'Error interno del servidor' });
        }
    },

    // Login de reciclador
    login: (req, res) => {
        // Lógica de login similar a userController
        res.json({ mensaje: 'Login de reciclador funcionando' });
    },

    // Obtener perfil
    obtenerPerfil: (req, res) => {
        // Lógica para obtener perfil
        res.json({ mensaje: 'Perfil de reciclador' });
    },

    // Actualizar perfil
    actualizarPerfil: (req, res) => {
        // Lógica para actualizar perfil
        res.json({ mensaje: 'Perfil actualizado' });
    }
};

module.exports = recicladorController;