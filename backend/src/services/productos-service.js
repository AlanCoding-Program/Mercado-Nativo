const pool = require("../config/database");

async function obtenerProductos() {
    const consulta = `SELECT
                        id,
                        nombre,
                        descripcion,
                        categoria,
                        precio,
                        stock,
                        imagen
                    FROM productos ORDER BY id ASC`;

    const resultado = await pool.query(consulta);

    return resultado.rows;
}

async function obtenerProducto(id) {
    const consulta = `SELECT
                        id,
                        nombre,
                        descripcion,
                        categoria,
                        precio,
                        stock,
                        imagen
                    FROM productos WHERE id = $1`;

    const resultado = await pool.query(consulta, [id]);

    return resultado.rows[0] || null;
}

module.exports = {obtenerProductos,obtenerProducto};

