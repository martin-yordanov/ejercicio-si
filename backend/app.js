const http = require('http');
const mysql = require('mysql2');

function conectar() {
  const connection = mysql.createConnection({
    host:     process.env.DB_HOST     || 'db',
    user:     process.env.DB_USER     || 'usuario',
    password: process.env.DB_PASSWORD || 'password123',
    database: process.env.DB_NAME     || 'prueba'
  });

  connection.connect((err) => {
    if (err) {
      console.log('⏳ MySQL no listo, reintentando en 3s...', err.message);
      setTimeout(conectar, 3000);
      return;
    }

    console.log('✅ Conectado a MySQL correctamente');

    const server = http.createServer((req, res) => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ 
        mensaje: 'API funcionando correctamente', 
        estado: 'ok' 
      }));
    });

    server.listen(3000, () => {
      console.log('🚀 Backend escuchando en puerto 3000');
    });
  });
}

conectar();