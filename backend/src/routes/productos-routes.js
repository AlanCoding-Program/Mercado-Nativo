const express = require("express");
const router = express.Router();

const {
    obtenerProductos,obtenerProducto} = require("../services/productos-service");

router.get("/", async (req, res) => {
    try {
        const productos = await obtenerProductos();
        res.json(productos);
    } catch (error) {
        console.error("Error al obtener productos:", error);
        res.status(500).json({mensaje: "No se pudieron obtener los productos",});
    }
});

router.get("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({mensaje: "Identificador inválido",});
        }

        const producto = await obtenerProducto(id);

        if (!producto) {
            return res.status(404).json({mensaje: "Producto no encontrado",});
        }

        res.json(producto);
    } catch (error) {
        console.error("Error al obtener producto:", error);
        res.status(500).json({mensaje: "No se pudo obtener el producto",});
    }
});

module.exports = router;