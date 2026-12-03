const express = require("express");
const router = express.Router();

const { realizarCheckout } = require("../services/checkout-service");
const { enviarConfirmacionCompra } = require("../services/email-service");

router.post("/", async (req, res) => {
    try {
        const resultado = await realizarCheckout(req.body);
        let correoEnviado = false;
        try {
            await enviarConfirmacionCompra(resultado);
            correoEnviado = true;
        } catch (errorCorreo) {
            console.error("La compra se registró, pero falló el email:", errorCorreo.message);
        }
        
        res.status(201).json({
            ...resultado,
            correoEnviado,
            mensajeCorreo: correoEnviado ? "Comprobante enviado al correo del comprador" : "Compra registrada, pero no se pudo enviar el comprobante",
        });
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
