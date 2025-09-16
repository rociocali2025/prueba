const connection = require('../config/database');
const bcrypt = require('bcryptjs');

// Función para registrar un nuevo usuario (VIVIENDA)
const registerUser = (req, res) => {
  const { nombre, telefono, direccion, zona, password } = req.body;

  // 1. Verificar si el usuario ya existe por teléfono
  const checkUserQuery = 'SELECT * FROM usuarios WHERE telefono = ?';
  
  connection.query(checkUserQuery, [telefono], async (error, results) => {
    if (error) {
      return res.status(500).json({ error: 'Error en el servidor' });
    }

    if (results.length > 0) {
      return res.status(400).json({ error: 'Ya existe un usuario con este teléfono' });
    }

    try {
      // 2. Encriptar la contraseña
      const hashedPassword = await bcrypt.hash(password, 10);

      // 3. Insertar nuevo usuario
      const insertUserQuery = 'INSERT INTO usuarios (nombre, telefono, direccion, zona, password) VALUES (?, ?, ?, ?, ?)';
      
      connection.query(insertUserQuery, [nombre, telefono, direccion, zona, hashedPassword], (error, results) => {
        if (error) {
          return res.status(500).json({ error: 'Error al registrar usuario' });
        }
        res.status(201).json({ message: 'Usuario registrado exitosamente' });
      });

    } catch (error) {
      res.status(500).json({ error: 'Error en el servidor' });
    }
  });
};

// Función para login de usuario (VIVIENDA)
const loginUser = (req, res) => {
  const { telefono, password } = req.body;

  // 1. Buscar usuario por teléfono
  const query = 'SELECT * FROM usuarios WHERE telefono = ?';
  
  connection.query(query, [telefono], async (error, results) => {
    if (error) {
      return res.status(500).json({ error: 'Error en el servidor' });
    }

    if (results.length === 0) {
      return res.status(400).json({ error: 'Usuario no encontrado' });
    }

    const user = results[0];

    try {
      // 2. Verificar contraseña
      const validPassword = await bcrypt.compare(password, user.password);
      
      if (!validPassword) {
        return res.status(400).json({ error: 'Contraseña incorrecta' });
      }

      // 3. Login exitoso
      res.json({ 
        message: 'Login exitoso', 
        user: {
          id: user.id,
          nombre: user.nombre,
          telefono: user.telefono,
          direccion: user.direccion,
          zona: user.zona
        }
      });

    } catch (error) {
      res.status(500).json({ error: 'Error en el servidor' });
    }
  });
};

// Exportamos las funciones
module.exports = {
  registerUser,
  loginUser
};