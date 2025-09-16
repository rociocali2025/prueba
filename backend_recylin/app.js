require('dotenv').config();
const express = require('express');
const connection = require('./src/config/database'); // Conexión MySQL
const userRoutes = require('./src/routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para entender JSON
app.use(express.json());

// Usar las rutas de usuario
app.use('/api', userRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('✅ Backend de Recylin funcionando con MySQL');
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});