const mysql = require('mysql2');

// Crear conexión a MySQL (usando XAMPP)
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'recylin_db'
});

// Conectar y verificar
connection.connect((error) => {
  if (error) {
    console.error('❌ Error conectando a MySQL:', error);
    return;
  }
  console.log('✅ Conectado a MySQL (XAMPP) - Base: recylin_db');
});

module.exports = connection;