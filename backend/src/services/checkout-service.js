const pool = require("../config/database");

async function realizarCheckout(datosCompra) {
    const { comprador, productos, metodoPago } = datosCompra;

    if (!comprador || !comprador.nombre?.trim() || !comprador.email?.trim() || !comprador.direccion?.trim()) {
        throw new Error("Los datos del comprador están incompletos");
    }

    if (!Array.isArray(productos) || productos.length === 0) {
        throw new Error("El carrito está vacío");
    }

    if (metodoPago && metodoPago !== "simulado") {
        throw new Error("Método de pago no válido");
    }

    const cantidades = new Map();

    for (const item of productos) {
        const productoId = Number(item.productoId);
        const cantidad = Number(item.cantidad);

        if (!Number.isInteger(productoId) || productoId <= 0 || !Number.isInteger(cantidad) || cantidad <= 0) {
            throw new Error("Hay productos o cantidades inválidas");
        }

        cantidades.set(productoId,(cantidades.get(productoId) || 0) + cantidad);
    }

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const idsProductos = [...cantidades.keys()];

        // Consultar y bloquear los productos para evitar
        // que otra compra modifique su stock simultáneamente.
        const consultaProductos = await client.query(
            `SELECT id, nombre, precio, stock FROM productos WHERE id = ANY($1::int[])
            ORDER BY id FOR UPDATE`,[idsProductos]
        );

        if (consultaProductos.rows.length !== idsProductos.length) {
            throw new Error("Uno o más productos ya no existen");
        }

        let totalCentavos = 0;
        const detalles = [];

        for (const producto of consultaProductos.rows) {
            const cantidad = cantidades.get(producto.id);

            if (producto.stock < cantidad) {
                throw new Error(`Stock insuficiente para ${producto.nombre}`);
            }

            const precioCentavos = Math.round(Number(producto.precio) * 100);

            const subtotalCentavos = precioCentavos * cantidad;

            totalCentavos += subtotalCentavos;

            detalles.push({
                productoId: producto.id,
                nombre: producto.nombre,
                precio: (precioCentavos / 100).toFixed(2),
                cantidad,
                subtotal: (subtotalCentavos / 100).toFixed(2),
            });
        }

        const total = (totalCentavos / 100).toFixed(2);

        // Registrar la orden
        const consultaOrden = await client.query(
            `INSERT INTO ordenes (
                comprador_nombre,
                comprador_email,
                comprador_direccion,
                metodo_pago,
                estado,
                total
            )
            VALUES ($1, $2, $3, 'simulado', 'aprobada', $4)
            RETURNING id`,
            [
                comprador.nombre.trim(),
                comprador.email.trim().toLowerCase(),
                comprador.direccion.trim(),
                total,
            ]
        );

        const numeroOrden = consultaOrden.rows[0].id;

        // Registrar los productos y actualizar el stock
        for (const detalle of detalles) {
            await client.query(
                `INSERT INTO detalle_orden (
                    orden_id,
                    producto_id,
                    nombre_producto,
                    precio_unitario,
                    cantidad,
                    subtotal
                )
                VALUES ($1, $2, $3, $4, $5, $6)`,
                [
                    numeroOrden,
                    detalle.productoId,
                    detalle.nombre,
                    detalle.precio,
                    detalle.cantidad,
                    detalle.subtotal,
                ]
            );

            await client.query(
                `UPDATE productos SET stock = stock - $1 WHERE id = $2`,
                [detalle.cantidad, detalle.productoId]
            );
        }

        await client.query("COMMIT");

        return {
            mensaje: "Compra simulada correctamente",
            numeroOrden,
            total,
            comprador: {
                nombre: comprador.nombre.trim(),
                email: comprador.email.trim().toLowerCase(),
                direccion: comprador.direccion.trim(),
            },
            detalles,
        };

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;
    } finally {
        client.release();
    }
}

module.exports = { realizarCheckout };