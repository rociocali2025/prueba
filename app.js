const express = require('express');
const cors = require('cors');
const app = express();

// ==================================================
// MIDDLEWARES ESENCIALES
// ==================================================
app.use(cors()); // ✅ Permite conexión desde frontend
app.use(express.json()); // ✅ Parsea JSON en requests
app.use(express.urlencoded({ extended: true })); // ✅ Parsea form data

// ==================================================
// IMPORTACIÓN DE RUTAS
// ==================================================
const userRoutes = require('./routes/userRoutes');
const recicladorRoutes = require('./routes/recicladorRoutes');
const solicitudesRoutes = require('./routes/solicitudesRoutes');

// ==================================================
// RUTAS PRINCIPALES
// ==================================================
app.use('/api/usuarios', userRoutes);
app.use('/api/recicladores', recicladorRoutes);
app.use('/api/solicitudes', solicitudesRoutes);

// ==================================================
// RUTA DE PRUEBA/ESTADO DEL SERVIDOR
// ==================================================
app.get('/api/status', (req, res) => {
    res.json({ 
        status: 'Servidor funcionando', 
        timestamp: new Date().toISOString(),
        message: 'Backend Recylin operativo'
    });
});



// ==================================================
// MANEJO GLOBAL DE ERRORES
// ==================================================
app.use((err, req, res, next) => {
    console.error('Error global:', err);
    res.status(500).json({ 
        error: 'Error interno del servidor',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Contacta al administrador'
    });
});

// ==================================================
// CONFIGURACIÓN DEL PUERTO Y INICIO
// ==================================================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('==================================================');
    console.log('🚀 Servidor Backend Recylin iniciado');
    console.log(`📍 Puerto: ${PORT}`);
    console.log(`📍 Ambiente: ${process.env.NODE_ENV || 'development'}`);
    console.log(`📍 URL: http://localhost:${PORT}`);
    console.log('==================================================');
    console.log('📋 Endpoints disponibles:');
    console.log(`   POST   http://localhost:${PORT}/api/usuarios/registro`);
    console.log(`   POST   http://localhost:${PORT}/api/usuarios/login`);
    console.log(`   POST   http://localhost:${PORT}/api/recicladores/registro`);
    console.log(`   POST   http://localhost:${PORT}/api/recicladores/login`);
    console.log(`   POST   http://localhost:${PORT}/api/solicitudes/crear`);
    console.log(`   GET    http://localhost:${PORT}/api/status`);
    console.log('==================================================');
});

// ==================================================
// MANEJO GRACIOSO DE CIERRE
// ==================================================
process.on('SIGINT', () => {
    console.log('\n🛑 Apagando servidor gracefully...');
    process.exit(0);
});

module.exports = app;