// src/controllers/userController.js
const db = require('../config/database');
const bcrypt = require('bcrypt');

const userController = {
    // Registrar nuevo usuario
    registrar: async (req, res) => {
        const { nombre, telefono, direccion, zona, password } = req.body;
        
        // Validar campos obligatorios
        if (!nombre || !telefono || !direccion || !zona || !password) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios' });
        }

        try {
            // Verificar si el usuario ya existe
            const checkQuery = 'SELECT * FROM usuarios WHERE telefono = ?';
            db.query(checkQuery, [telefono], async (err, results) => {
                if (err) {
                    console.error('Error en la base de datos:', err);
                    return res.status(500).json({ error: 'Error interno del servidor' });
                }
                
                if (results.length > 0) {
                    return res.status(409).json({ error: 'El usuario ya está registrado' });
                }
                
                // Hash de la contraseña
                const hashedPassword = await bcrypt.hash(password, 10);
                
                // Insertar nuevo usuario
                const insertQuery = `
                    INSERT INTO usuarios (nombre, telefono, direccion, zona, password) 
                    VALUES (?, ?, ?, ?, ?)
                `;
                
                db.query(insertQuery, [nombre, telefono, direccion, zona, hashedPassword], 
                    (err, result) => {
                        if (err) {
                            console.error('Error en la base de datos:', err);
                            return res.status(500).json({ error: 'Error interno del servidor' });
                        }
                        
                        res.status(201).json({ 
                            mensaje: 'Usuario registrado exitosamente', 
                            id_usuario: result.insertId 
                        });
                    }
                );
            });
            
        } catch (error) {
            console.error('Error:', error);
            res.status(500).json({ error: 'Error interno del servidor' });
        }
    },

    // Login de usuario
    login: (req, res) => {
        const { telefono, password } = req.body;
        
        if (!telefono || !password) {
            return res.status(400).json({ error: 'Teléfono y contraseña son requeridos' });
        }
        
        const query = 'SELECT * FROM usuarios WHERE telefono = ?';
        
        db.query(query, [telefono], async (err, results) => {
            if (err) {
                console.error('Error en la base de datos:', err);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            
            if (results.length === 0) {
                return res.status(401).json({ error: 'Usuario no encontrado' });
            }
            
            const usuario = results[0];
            
            // Verificar contraseña
            try {
                const passwordMatch = await bcrypt.compare(password, usuario.password);
                
                if (!passwordMatch) {
                    return res.status(401).json({ error: 'Contraseña incorrecta' });
                }
                
                // Eliminar password de la respuesta
                const { password: _, ...usuarioSinPassword } = usuario;
                
                res.json({ 
                    mensaje: 'Login exitoso', 
                    user: usuarioSinPassword 
                });
                
            } catch (error) {
                console.error('Error:', error);
                res.status(500).json({ error: 'Error interno del servidor' });
            }
        });
    },

    // Obtener perfil de usuario
    obtenerPerfil: (req, res) => {
        const { id } = req.params;
        
        const query = 'SELECT id, nombre, telefono, direccion, zona FROM usuarios WHERE id = ?';
        
        db.query(query, [id], (err, results) => {
            if (err) {
                console.error('Error en la base de datos:', err);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            
            if (results.length === 0) {
                return res.status(404).json({ error: 'Usuario no encontrado' });
            }
            
            res.json(results[0]);
        });
    },

    // Actualizar perfil de usuario
    actualizarPerfil: (req, res) => {
        const { id } = req.params;
        const { nombre, direccion, zona } = req.body;
        
        const query = 'UPDATE usuarios SET nombre = ?, direccion = ?, zona = ? WHERE id = ?';
        
        db.query(query, [nombre, direccion, zona, id], (err, result) => {
            if (err) {
                console.error('Error en la base de datos:', err);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Usuario no encontrado' });
            }
            
            res.json({ mensaje: 'Perfil actualizado exitosamente' });
        });
    }
};

module.exports = userController;