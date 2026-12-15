
const mysql = require("mysql2");
require("dotenv").config();

// Configuración de conexión con Aiven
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

// Comprobar conexión
conexion.connect((error) => {
    if (error) {
        console.log("Error al conectar con Aiven:", error.message);
    } else {
        console.log("¡Conexión a Aiven exitosa!");
        console.log("Base de datos:", process.env.DB_NAME);
    }
});

module.exports = conexion;
