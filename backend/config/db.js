
require("dotenv").config();
const mysql = require("mysql2");

const conexion = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT),
  ssl: {
    rejectUnauthorized: false
  }
});

conexion.connect((error) => {
  if (error) {
    console.error("Error al conectar con Aiven:", error.message);
    return;
  }

  console.log("Conexión a Aiven establecida correctamente");
});

module.exports = conexion;
