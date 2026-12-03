const express = require("express");
const cors = require("cors");
const os = require("os");
require("dotenv").config();

const productosRoutes = require("./routes/productos-routes");
const checkoutRoutes = require("./routes/checkout-routes");

const app = express();
const PORT = process.env.PORT || 3000;

// cors() permite que el navegador (la app web) pueda pedirle datos a este servidor
app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
    res.json({mensaje: "API de Mercado Nativo funcionando correctamente",});
});

app.use("/productos", productosRoutes);

// Esta ruta faltaba: sin ella, el botón "Confirmar compra" recibía un error 404
app.use("/checkout", checkoutRoutes);

// "0.0.0.0" = aceptar conexiones desde cualquier dispositivo de la red (por ejemplo, el celu con Expo Go).
// Si no se aclara, algunos equipos solo aceptan conexiones desde la propia PC.
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);

    // Mostramos las direcciones de la PC en la red, para probarlas desde el celu en el navegador
    const redes = os.networkInterfaces();
    for (const nombre of Object.keys(redes)) {
        for (const red of redes[nombre]) {
            if (red.family === "IPv4" && !red.internal) {
                console.log(`En la red local:        http://${red.address}:${PORT}`);
            }
        }
    }
});
