<p align="center">
  <img src="tienda-nativa/assets/images/splash-icon.png" alt="Logo de Tienda Nativa" width="600">
</p>

<p align="center">
  Aplicación de e-commerce hecha con <b>React Native</b> y <b>Expo</b>, con backend propio en Node.js.<br>
  Se puede probar en el celular con <b>Expo Go</b> o en el navegador.
</p>

---

## 📱 Funcionalidades

- **Catálogo de productos** cargado desde la API.
- **Buscador** por nombre o descripción.
- **Filtro por categorías**.
- **Detalle del producto** con imagen, precio, descripción y stock.
- **Favoritos**: agregar y quitar productos.
- **Carrito**: modificar cantidades, eliminar productos, vaciarlo y ver el total.
- **Compra simulada** con los datos del comprador (no se piden datos bancarios).
- **Control de stock** y registro de la orden en la base de datos.
- **Comprobante por email** al comprador.
- **Avisos flotantes y animaciones** con Reanimated.

> Los favoritos y el carrito se guardan en memoria: se pierden al cerrar o recargar la app.

## 🛠️ Tecnologías

| Parte | Tecnologías |
|---|---|
| App | React Native 0.88, Expo SDK 58, Expo Router, React 19, React Native Reanimated, Context API |
| Backend | Node.js, Express 5, CORS, dotenv |
| Base de datos | PostgreSQL (`pg`) |
| Emails | Nodemailer (Gmail) |

## 📂 Estructura del proyecto

```
Mercado-Nativo/
├── backend/
│   └── src/
│       ├── config/          # Conexión a PostgreSQL
│       ├── routes/          # Rutas de productos y checkout
│       ├── services/        # Lógica de productos, compra y email
│       └── server.js
└── tienda-nativa/
    ├── assets/              # Íconos e imágenes
    └── src/
        ├── app/             # Pantallas (Expo Router)
        ├── components/      # Componentes reutilizables
        ├── context/         # Carrito, favoritos y avisos
        ├── hooks/           # Hooks personalizados
        ├── services/        # Conexión con la API y datos de prueba
        ├── styles/          # Estilos
        └── utils/           # Animaciones
```

## 🚀 Instalación

### Requisitos

- [Node.js](https://nodejs.org/) y npm
- Una base de datos PostgreSQL que acepte conexiones con SSL
- Una cuenta de Gmail con [contraseña de aplicación](https://support.google.com/accounts/answer/185833) (para los comprobantes)
- La app **Expo Go** en el celular, en una versión compatible con el SDK 58

### 1. Clonar el repositorio

```bash
git clone https://github.com/AlanCoding-Program/Mercado-Nativo.git
cd Mercado-Nativo
```

### 2. Configurar y levantar el backend

```bash
cd backend
npm install
```

Crear el archivo `backend/.env`:

```env
PORT=3000
DATABASE_URL=postgresql://usuario:contraseña@host:5432/basededatos
EMAIL_USER=tu_correo@gmail.com
EMAIL_PASS=tu_contraseña_de_aplicacion
```

Iniciar el servidor:

```bash
npm.cmd run dev     # desarrollo, con reinicio automático
npm.cmd start       # ejecución normal
```

### 3. Levantar la app

En otra terminal, desde la raíz del repositorio:

```bash
cd tienda-nativa
npm install
npx expo start
```

- **Celular:** escanear el código QR con Expo Go (Android) o con la cámara (iOS).
- **Navegador:** presionar `w` en la terminal, o ejecutar `npm run web`.

> El celular y la computadora tienen que estar en la **misma red WiFi**.

### Dirección del backend

La app detecta automáticamente la IP de la computadora. Si hace falta indicarla a mano, crear `tienda-nativa/.env`:

```env
EXPO_PUBLIC_API_URL=http://192.168.1.34:3000
```

Reemplazar la IP por la de tu computadora y reiniciar Expo.

### Probar sin backend

En `tienda-nativa/src/services/api.js`, cambiar `USAR_MOCK` a `true` para usar productos de prueba y simular la compra.

## 🗄️ Base de datos

El repositorio no incluye el script SQL. El siguiente es un esquema de referencia armado a partir de las consultas del backend:

```sql
CREATE TABLE productos (
  id          SERIAL PRIMARY KEY,
  nombre      TEXT NOT NULL,
  descripcion TEXT,
  categoria   TEXT,
  precio      NUMERIC(12,2) NOT NULL,
  stock       INTEGER NOT NULL DEFAULT 0,
  imagen      TEXT
);

CREATE TABLE ordenes (
  id                  SERIAL PRIMARY KEY,
  comprador_nombre    TEXT NOT NULL,
  comprador_email     TEXT NOT NULL,
  comprador_direccion TEXT NOT NULL,
  metodo_pago         TEXT NOT NULL,
  estado              TEXT NOT NULL,
  total               NUMERIC(12,2) NOT NULL
);

CREATE TABLE detalle_orden (
  id              SERIAL PRIMARY KEY,
  orden_id        INTEGER NOT NULL REFERENCES ordenes(id),
  producto_id     INTEGER NOT NULL REFERENCES productos(id),
  nombre_producto TEXT NOT NULL,
  precio_unitario NUMERIC(12,2) NOT NULL,
  cantidad        INTEGER NOT NULL,
  subtotal        NUMERIC(12,2) NOT NULL
);
```

## 🔌 API

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/` | Verifica que la API esté funcionando |
| `GET` | `/productos` | Lista todos los productos |
| `GET` | `/productos/:id` | Devuelve un producto |
| `POST` | `/checkout` | Registra una compra y descuenta el stock |

Ejemplo del cuerpo de `POST /checkout`:

```json
{
  "comprador": {
    "nombre": "Nombre Apellido",
    "email": "correo@ejemplo.com",
    "direccion": "Calle 123, Localidad"
  },
  "productos": [{ "productoId": 1, "cantidad": 2 }],
  "metodoPago": "simulado"
}
```

## 👥 Integrantes

- Fernández Tobias
- Cortea Alan
- Díaz Tiara
