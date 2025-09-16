const mysql = require('mysql');



const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'recylin_db'
});

// ✅ CONECTAR REALMENTE
connection.connect((err) => {
    if (err) {
        console.error('Error conectando a MySQL:', err);
        process.exit(1); // ❌ Salir si no conecta
    }
    console.log('✅ Conectado a MySQL');
});

module.exports = connection;