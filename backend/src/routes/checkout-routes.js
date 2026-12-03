const express = require("express");
const router = express.Router();

const { realizarCheckout } = require("../services/checkout-service");

router.post("/", async (req, res) => {
    try {
        const resultado = await realizarCheckout(req.body);

        res.status(201).json(resultado);

    } catch (error) {
        console.error("Error al procesar el checkout:", error);

        const erroresValidacion = [
            "Los datos del comprador están incompletos",
            "El carrito está vacío",
            "Método de pago no válido",
            "Hay productos o cantidades inválidas",
            "Uno o más productos ya no existen",
        ];

        const esValidacion = erroresValidacion.includes(error.message) || error.message.startsWith("Stock insuficiente");

        res.status(esValidacion ? 400 : 500).json({
            mensaje: esValidacion ? error.message : "Ocurrió un error al procesar la compra",
        });
    }
});

module.exports = router;
