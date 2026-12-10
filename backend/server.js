
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const conexion = require("./config/db");

// Importar rutas
const fabricantesRoutes = require("./routes/fabricantes");
const articulosRoutes = require("./routes/articulos");

const app = express();

// Configuración
app.use(cors());
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
  res.send("Backend de VINOS & TEQUILAS funcionando correctamente");
});

// Comprobar servidor
app.get("/api/salud", (req, res) => {
  res.json({
    estado: "Correcto",
    mensaje: "Backend funcionando correctamente"
  });
});

// Rutas CRUD
app.use("/api/fabricantes", fabricantesRoutes);
app.use("/api/articulos", articulosRoutes);

// Puerto
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
