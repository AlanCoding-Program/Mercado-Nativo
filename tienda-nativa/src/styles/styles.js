// Un mismo archivo para todo el diseño de la pagina asi no se mezcla con lo demas
import { StyleSheet } from "react-native";
export const colores = {
  // Colores sacados directamente del logo de Tienda Nativa
  primario: "#BA3401",        // rojo anaranjado de "Nativa" y de la bolsa
  primarioOscuro: "#8F2800",
  primarioClaro: "#FBE7DD",   // versión suave del primario, para fondos de botones
  secundario: "#171615",      // negro de "Tienda"
  ambar: "#DA8509",           // sol y montaña amarilla
  ambarClaro: "#FCEFD6",
  violeta: "#702946",         // montaña violeta
  crema: "#FCF9F5",           // fondo claro de la bolsa

  // Colores de apoyo
  fondo: "#FBF6EF",
  blanco: "#FFFFFF",
  texto: "#2A2623",
  textoSecundario: "#7A6F68",
  borde: "#EADFD3",
  favorito: "#702946",
  favoritoFondo: "#F6E8EE",
  verde: "#2E8B57",
  rojo: "#C62828",
  grisClaro: "#F2EBE1",
};

export const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
  },

  contenido: {
    flex: 1,
    paddingHorizontal: 18,
  },

  contenidoScroll: {
    paddingBottom: 30,
  },

  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: colores.secundario,
  },

  subtitulo: {
    fontSize: 14,
    color: colores.textoSecundario,
    marginTop: 5,
  },

  texto: {
    fontSize: 14,
    color: colores.texto,
  },

  textoSecundario: {
    fontSize: 13,
    color: colores.textoSecundario,
  },

  encabezado: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: colores.blanco,
    borderBottomWidth: 1,
    borderBottomColor: colores.borde,
  },

  encabezadoInfo: {
    flex: 1,
  },

  // Logo de la app (la imagen ya está recortada, mide 5.23 veces más de ancho que de alto)
  logoEncabezado: {
    height: 34,
    aspectRatio: 5.23,
  },

  // Separación entre los botones de arriba a la derecha
  accionesEncabezado: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  nombreTienda: {
    fontSize: 23,
    fontWeight: "bold",
    color: colores.secundario,
  },

  descripcionTienda: {
    fontSize: 12,
    color: colores.textoSecundario,
    marginTop: 4,
  },

  botonIcono: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: colores.primarioClaro,
    alignItems: "center",
    justifyContent: "center",
  },

  icono: {
    fontSize: 22,
  },

  contador: {
    position: "absolute",
    top: -5,
    right: -5,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colores.primario,
    alignItems: "center",
    justifyContent: "center",
  },

  contadorTexto: {
    color: colores.blanco,
    fontSize: 11,
    fontWeight: "bold",
  },

  buscadorContenedor: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colores.blanco,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: colores.borde,
    paddingHorizontal: 14,
    height: 48,
    marginTop: 18,
    marginBottom: 18,
  },

  buscadorIcono: {
    fontSize: 18,
    marginRight: 10,
  },

  buscador: {
    flex: 1,
    fontSize: 14,
    color: colores.texto,
  },

  seccionCategorias: {
    marginBottom: 20,
  },

  tituloSeccion: {
    fontSize: 18,
    fontWeight: "bold",
    color: colores.secundario,
    marginBottom: 12,
  },

  listaCategorias: {
    flexDirection: "row",
    alignItems: "center",
  },

  categoria: {
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: colores.blanco,
    borderWidth: 1,
    borderColor: colores.borde,
    marginRight: 9,
  },

  categoriaActiva: {
    backgroundColor: colores.primario,
    borderColor: colores.primario,
  },

  categoriaTexto: {
    fontSize: 13,
    color: colores.textoSecundario,
    fontWeight: "500",
  },

  categoriaTextoActiva: {
    color: colores.blanco,
    fontWeight: "bold",
  },

  catalogo: {
    paddingBottom: 25,
    paddingHorizontal: 12
  },

  filaProductos: {
    justifyContent: "space-between",
  },

  tarjeta: {
    flex: 1,
    backgroundColor: colores.blanco,
    borderRadius: 16,
    padding: 11,
    marginBottom: 14,
    marginHorizontal: 5,
    elevation: 2,
    shadowColor: "#000000",
    shadowOpacity: 0.07,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    maxWidth: "50%"
  },

  imagenProducto: {
    width: "100%",
    height: 130,
    borderRadius: 12,
    backgroundColor: colores.grisClaro,
  },

  informacionProducto: {
    paddingVertical: 10,
  },

  categoriaProducto: {
    color: colores.primario,
    fontSize: 10,
    fontWeight: "bold",
    textTransform: "uppercase",
  },

  nombreProducto: {
    fontSize: 14,
    fontWeight: "bold",
    color: colores.secundario,
    marginTop: 5,
  },

  descripcionProducto: {
    fontSize: 11,
    color: colores.textoSecundario,
    marginTop: 5,
  },

  precioProducto: {
    fontSize: 18,
    fontWeight: "bold",
    color: colores.primario,
    marginTop: 9,
  },

  botonAgregar: {
    backgroundColor: colores.primario,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },

  textoBotonAgregar: {
    color: colores.blanco,
    fontSize: 12,
    fontWeight: "bold",
  },

  botonFavorito: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colores.blanco,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },

  encabezadoFavoritos: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
  },

  iconoFavorito: {
    color: colores.favorito,
    fontSize: 22,
  },

  imagenDetalle: {
    width: "100%",
    height: 300,
    borderRadius: 18,
    backgroundColor: colores.grisClaro,
  },

  detalleContenido: {
    padding: 20,
  },

  detalleNombre: {
    fontSize: 25,
    fontWeight: "bold",
    color: colores.secundario,
    marginTop: 12,
  },

  detallePrecio: {
    fontSize: 26,
    fontWeight: "bold",
    color: colores.primario,
    marginTop: 12,
  },

  detalleDescripcion: {
    fontSize: 15,
    lineHeight: 23,
    color: colores.textoSecundario,
    marginTop: 14,
  },

  detalleCategoria: {
    fontSize: 13,
    color: colores.primario,
    fontWeight: "bold",
    textTransform: "uppercase",
  },

  boton: {
    backgroundColor: colores.primario,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    elevation: 3,
    shadowColor: colores.primario,
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },

  botonSecundario: {
    backgroundColor: colores.grisClaro,
    marginTop: 10,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  botonDeshabilitado: {
    opacity: 0.5,
  },

  textoBoton: {
    color: colores.blanco,
    fontSize: 15,
    fontWeight: "bold",
  },

  textoBotonSecundario: {
    color: colores.secundario,
    fontSize: 15,
    fontWeight: "bold",
  },

  itemCarrito: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colores.blanco,
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
  },

  imagenCarrito: {
    width: 85,
    height: 85,
    borderRadius: 10,
    backgroundColor: colores.grisClaro,
  },

  informacionCarrito: {
    flex: 1,
    marginLeft: 12,
  },

  nombreCarrito: {
    fontSize: 15,
    fontWeight: "bold",
    color: colores.secundario,
  },

  precioCarrito: {
    fontSize: 16,
    fontWeight: "bold",
    color: colores.primario,
    marginTop: 6,
  },

  controlesCantidad: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },

  botonCantidad: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: colores.grisClaro,
    alignItems: "center",
    justifyContent: "center",
  },

  cantidadTexto: {
    marginHorizontal: 12,
    fontWeight: "bold",
    color: colores.secundario,
  },

  resumenCompra: {
    backgroundColor: colores.blanco,
    padding: 18,
    borderRadius: 15,
    marginTop: 15,
  },

  totalCompra: {
    fontSize: 22,
    fontWeight: "bold",
    color: colores.primario,
  },

  formulario: {
    backgroundColor: colores.blanco,
    padding: 18,
    borderRadius: 15,
    marginTop: 15,
  },

  etiqueta: {
    fontSize: 14,
    fontWeight: "bold",
    color: colores.secundario,
    marginBottom: 7,
  },

  campoTexto: {
    height: 48,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 10,
    paddingHorizontal: 13,
    color: colores.texto,
    backgroundColor: colores.blanco,
    marginBottom: 15,
  },

  campoMultilinea: {
    height: 90,
    textAlignVertical: "top",
    paddingTop: 12,
  },

  estadoVacio: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
  },

  estadoVacioIcono: {
    fontSize: 55,
    marginBottom: 15,
  },

  estadoVacioTitulo: {
    fontSize: 20,
    fontWeight: "bold",
    color: colores.secundario,
    textAlign: "center",
  },

  estadoVacioTexto: {
    fontSize: 14,
    color: colores.textoSecundario,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 21,
  },

  carga: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  mensajeError: {
    color: colores.rojo,
    fontSize: 14,
    textAlign: "center",
    marginVertical: 15,
  },

  barraInferior: {
    flexDirection: "row",
    backgroundColor: colores.blanco,
    borderTopWidth: 1,
    borderTopColor: colores.borde,
    paddingVertical: 10,
    justifyContent: "space-around",
  },

  elementoBarra: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },

  // Rayita de arriba que marca en qué sección estoy
  indicadorBarra: {
    position: "absolute",
    top: -10,
    width: 32,
    height: 3,
    borderRadius: 2,
    backgroundColor: colores.primario,
  },

  textoBarra: {
    fontSize: 11,
    color: colores.textoSecundario,
    marginTop: 4,
  },

  textoBarraActivo: {
    color: colores.primario,
    fontWeight: "bold",
    fontSize: 11,
    marginTop: 4
  },

  confirmacion: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 25,
  },

  confirmacionIcono: {
    fontSize: 65,
    color: colores.verde,
    marginBottom: 15,
  },

  confirmacionTitulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: colores.secundario,
    textAlign: "center",
  },

  numeroOrden: {
    fontSize: 17,
    color: colores.primario,
    fontWeight: "bold",
    marginTop: 12,
  },
  
  pantallaPrincipal: {
    flex: 1,
    backgroundColor: colores.fondo,
},

  iconoFavoritoActivo: {
    color: colores.favorito,
},

  iconoFavoritoInactivo: {
    color: colores.textoSecundario,
},

  encabezadoDetalle: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 10,
},
  tituloEncabezado: {
    fontSize: 18,
    fontWeight: "bold",
    color: colores.texto,
},
  contenidoDetalle: {
    paddingBottom: 30,
},

  // ---------- AVISO FLOTANTE (toast) ----------
  aviso: {
    position: "absolute",
    left: 18,
    right: 18,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colores.secundario,
    borderRadius: 14,
    paddingVertical: 13,
    paddingHorizontal: 16,
    elevation: 8,
    shadowColor: "#000000",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  avisoIcono: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  avisoIconoTexto: {
    color: colores.blanco,
    fontSize: 14,
    fontWeight: "bold",
  },

  avisoTexto: {
    flex: 1,
    color: colores.blanco,
    fontSize: 14,
    fontWeight: "600",
  },

  // ---------- CARTEL DE COMPRA ----------
  cartelFondo: {
    flex: 1,
    backgroundColor: "rgba(23, 22, 21, 0.65)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },

  cartel: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: colores.blanco,
    borderRadius: 24,
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 44,
    alignItems: "center",
    overflow: "hidden",
  },

  cartelCirculo: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: colores.verde,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },

  cartelCheck: {
    color: colores.blanco,
    fontSize: 44,
    fontWeight: "bold",
  },

  cartelTitulo: {
    fontSize: 22,
    fontWeight: "bold",
    color: colores.secundario,
    textAlign: "center",
  },

  cartelTexto: {
    fontSize: 15,
    color: colores.textoSecundario,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 22,
  },

  cartelOrden: {
    marginTop: 16,
    backgroundColor: colores.ambarClaro,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },

  cartelOrdenTexto: {
    color: colores.primario,
    fontWeight: "bold",
    fontSize: 15,
  },

  confeti: {
    position: "absolute",
    top: 0,
    width: 10,
    height: 14,
    borderRadius: 2,
  },
});
