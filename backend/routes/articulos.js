
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// ==================================
// CONSULTAR TODOS LOS ARTÍCULOS (GET)
// ==================================
router.get("/", (req, res) => {
  conexion.query("SELECT * FROM articulos", (error, resultados) => {
    if (error) {
      return res.status(500).json(error);
    }

    res.json(resultados);
  });
});

// ==================================
// REGISTRAR UN ARTÍCULO (POST)
// ==================================
router.post("/", (req, res) => {
  const { nombre, precio, idfabricante } = req.body;

  const sql = `
    INSERT INTO articulos (nombre, precio, idfabricante)
    VALUES (?, ?, ?)
  `;

  conexion.query(
    sql,
    [nombre, precio, idfabricante],
    (error, resultado) => {
      if (error) {
        return res.status(500).json(error);
      }

      res.json({
        mensaje: "Artículo registrado correctamente",
        id: resultado.insertId
      });
    }
  );
});

module.exports = router;
