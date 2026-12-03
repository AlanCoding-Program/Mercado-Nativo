import { Platform } from "react-native";
import Constants from "expo-constants";
import { PRODUCTOS_MOCK } from "./productosMock";

const USAR_MOCK = false;

// Puerto donde corre el backend (el mismo que PORT en backend/.env)
const PUERTO_BACKEND = 3000;

// Cuántos milisegundos esperamos al servidor antes de rendirnos.
// Sin esto, si el celu no encuentra la PC, la app se queda en "Cargando..." para siempre.
const TIEMPO_MAXIMO = 10000;

// Averigua la dirección del backend según DÓNDE se esté ejecutando la app.
// Así no hay que andar cambiando la IP a mano cada vez que cambia el WiFi.
function obtenerApiUrl() {
  // 1) Si la escribiste a mano en el .env, se usa esa. La limpiamos por si quedó un ";" o una "/" de más.
  const manual = process.env.EXPO_PUBLIC_API_URL?.trim().replace(/[;\s/]+$/, "");
  if (manual) return manual;

  // 2) Navegador (PC): el backend corre en la misma PC que abrió la página
  if (Platform.OS === "web") {
    const host = typeof window !== "undefined" ? window.location.hostname : "localhost";
    return `http://${host}:${PUERTO_BACKEND}`;
  }

  // 3) Expo Go: Metro (el servidor de Expo) corre en tu PC y Expo Go sabe su IP.
  //    hostUri tiene la forma "192.168.1.34:8081", nos quedamos solo con la IP.
  const hostUri = Constants.expoConfig?.hostUri ?? Constants.expoGoConfig?.debuggerHost;
  if (hostUri) {
    return `http://${hostUri.split(":")[0]}:${PUERTO_BACKEND}`;
  }

  // 4) Emulador de Android: "10.0.2.2" es la forma de llamar a la PC desde el emulador
  return Platform.OS === "android" ? `http://10.0.2.2:${PUERTO_BACKEND}` : `http://localhost:${PUERTO_BACKEND}`;
}

const API_URL = obtenerApiUrl();

// Para ver en la consola de Metro a qué dirección está llamando la app (sirve para revisar errores)
console.log("[API] Usando el backend en:", API_URL);

// Simula la demora de una conexión real, para poder ver el estado "Cargando..."
const esperar = (ms) => new Promise((resolver) => setTimeout(resolver, ms));

// Hace el fetch con límite de tiempo y con un mensaje de error que se entienda.
async function pedir(ruta, opciones = {}) {
  const controlador = new AbortController();
  const temporizador = setTimeout(() => controlador.abort(), TIEMPO_MAXIMO);

  try {
    return await fetch(`${API_URL}${ruta}`, { ...opciones, signal: controlador.signal });
  } catch {
    // Llegamos acá si no hubo respuesta: backend apagado, IP incorrecta, firewall o WiFi distinto
    throw new Error(
      `No pudimos conectarnos con el servidor (${API_URL}). Revisá que el backend esté prendido y que el celu y la PC estén en la misma red WiFi.`
    );
  } finally {
    clearTimeout(temporizador);
  }
}

export async function obtenerProductos() {
  if (USAR_MOCK) {
    await esperar(600);
    return PRODUCTOS_MOCK;
  }

  const respuesta = await pedir("/productos");

  if (!respuesta.ok) {
    throw new Error("El servidor respondió con un error al cargar los productos.");
  }

  return await respuesta.json();
}

export async function obtenerProducto(id) {
  if (USAR_MOCK) {
    await esperar(400);
    const producto = PRODUCTOS_MOCK.find((p) => String(p.id) === String(id));

    if (!producto) {
      throw new Error("No se pudo obtener el producto");
    }

    return producto;
  }

  const respuesta = await pedir(`/productos/${id}`);

  if (!respuesta.ok) {
    throw new Error("No se pudo obtener el producto");
  }

  return await respuesta.json();
}

export async function realizarCheckout(datosCompra) {
  if (USAR_MOCK) {
    await esperar(800);
    return { mensaje: "Compra simulada", numeroOrden: Math.floor(Math.random() * 90000) + 10000 };
  }

  const respuesta = await pedir("/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datosCompra),
  });

  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.mensaje || "No se pudo procesar la compra");
  }

  return datos;
}
