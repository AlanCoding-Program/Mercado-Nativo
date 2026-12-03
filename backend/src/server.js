
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const productosRoutes = require("./routes/productos-routes");
<<<<<<< HEAD
=======
const checkoutRoutes = require("./routes/checkout-routes");
>>>>>>> 2bcfdd40171e3d11247dd19998a77153a9cb12ff

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
    res.json({mensaje: "API de Mercado Nativo funcionando correctamente",});
});

app.use("/productos", productosRoutes);
<<<<<<< HEAD
=======
app.use("/checkout", checkoutRoutes);
>>>>>>> 2bcfdd40171e3d11247dd19998a77153a9cb12ff

app.listen(PORT, () => {console.log(`Servidor ejecutándose en http://localhost:${PORT}`);});
