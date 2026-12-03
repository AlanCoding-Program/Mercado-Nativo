const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {user: process.env.EMAIL_USER,pass: process.env.EMAIL_PASS},
});

async function enviarConfirmacionCompra(compra) {
    const { comprador, numeroOrden, total, detalles } = compra;

    const productos = detalles.map((producto) => `${producto.nombre}\n` + `Cantidad: ${producto.cantidad}\n` + `Precio unitario: $${producto.precio}\n` + `Subtotal: $${producto.subtotal}`).join("\n\n");

    await transporter.sendMail({
        from: `"Mercado Nativo" <${process.env.EMAIL_USER}>`,
        to: comprador.email,
        subject: `Confirmación de compra #${numeroOrden} - Mercado Nativo`,
        text:
`Hola ${comprador.nombre}!

Tu compra en Tienda Nativa fue confirmada.

Número de pedido: ${numeroOrden}

${productos}

Total: $${total}

Dirección de entrega: ${comprador.direccion}

Gracias por confiar en Tienda Nativa.`,
    });
}

module.exports = { enviarConfirmacionCompra };