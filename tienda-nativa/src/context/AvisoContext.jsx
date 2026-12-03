// Muestra un cartelito flotante (toast) arriba de cualquier pantalla.
// Lo usamos para avisar: "Agregado al carrito", "Quitado de favoritos", etc.
// Es un context para poder llamarlo desde cualquier componente con: const { mostrarAviso } = useAviso();

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { View, Text } from "react-native";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getAnimation, getAnimationSalida } from "@/utils/animaciones";
import { colores, estilos } from "@/styles/styles";

const AvisoContext = createContext();

// Cada tipo de aviso tiene su ícono y su color
const TIPOS = {
  carrito: { icono: "✓", color: colores.verde },
  quitar: { icono: "✕", color: colores.rojo },
  favorito: { icono: "♥", color: colores.violeta },
  info: { icono: "i", color: colores.ambar },
};

export function AvisoProvider({ children }) {
  const [aviso, setAviso] = useState(null);
  const temporizador = useRef(null);
  const insets = useSafeAreaInsets(); // para no tapar la barra de notificaciones del celu

  // duracion = cuántos milisegundos se queda en pantalla (los errores largos necesitan más tiempo para leerse)
  const mostrarAviso = (texto, tipo = "info", duracion = 2000) => {
    // Si ya había un aviso esperando para irse, cancelamos esa cuenta regresiva
    clearTimeout(temporizador.current);

    // Le damos un id nuevo para que React lo vuelva a animar aunque el texto sea igual
    setAviso({ id: Date.now(), texto, tipo });

    // Pasado el tiempo lo sacamos
    temporizador.current = setTimeout(() => setAviso(null), duracion);
  };

  // Al cerrar la app limpiamos el temporizador
  useEffect(() => {
    return () => clearTimeout(temporizador.current);
  }, []);

  const config = aviso ? TIPOS[aviso.tipo] || TIPOS.info : null;

  return (
    <AvisoContext.Provider value={{ mostrarAviso }}>
      {children}

      {aviso && (
        <Animated.View
          key={aviso.id}
          style={[estilos.aviso, { bottom: insets.bottom + 85, pointerEvents: "none" }]}
          entering={getAnimation("fadeAbajo", { resorte: true })}
          exiting={getAnimationSalida("abajo")}
        >
          <View style={[estilos.avisoIcono, { backgroundColor: config.color }]}>
            <Text style={estilos.avisoIconoTexto}>{config.icono}</Text>
          </View>
          <Text style={estilos.avisoTexto} numberOfLines={2}>{aviso.texto}</Text>
        </Animated.View>
      )}
    </AvisoContext.Provider>
  );
}

export function useAviso() {
  return useContext(AvisoContext);
}
