// Acá armamos nuestro propio "getAnimation": una función que nos devuelve la animación lista para usar.
// Usa react-native-reanimated (que ya viene instalado en el proyecto), así no hay que instalar nada más.
// La idea es escribir las animaciones en UN solo lugar y después usarlas en cualquier pantalla con una línea:
//   <Animated.View entering={getAnimation("fadeAbajo", { indice: 2 })}> ... </Animated.View>

import {
  FadeIn,
  FadeInDown,
  FadeInUp,
  FadeInRight,
  ZoomIn,
  SlideInDown,
  SlideInUp,
  FadeOut,
  FadeOutLeft,
  FadeOutDown,
  FadeOutUp,
  ZoomOut,
} from "react-native-reanimated";

// Animaciones de ENTRADA: cómo aparece un elemento en pantalla.
const ENTRADAS = {
  fade: FadeIn,                 // aparece de a poco
  fadeAbajo: FadeInDown,        // aparece subiendo desde abajo
  fadeArriba: FadeInUp,         // aparece bajando desde arriba
  fadeDerecha: FadeInRight,     // aparece entrando desde la derecha
  zoom: ZoomIn,                 // aparece creciendo
  deslizarAbajo: SlideInDown,   // desliza desde el borde de abajo
  deslizarArriba: SlideInUp,    // desliza desde el borde de arriba
};

// Animaciones de SALIDA: cómo desaparece un elemento.
const SALIDAS = {
  fade: FadeOut,
  izquierda: FadeOutLeft,       // se va hacia la izquierda (la usamos al quitar del carrito)
  abajo: FadeOutDown,
  arriba: FadeOutUp,
  zoom: ZoomOut,
};

// opciones:
//   duracion -> cuánto dura en milisegundos (por defecto 350)
//   indice   -> posición del elemento en una lista; sirve para que aparezcan uno detrás de otro
//   retraso  -> espera extra antes de empezar (ms)
//   resorte  -> si es true, la animación "rebota" un poquito al final
export function getAnimation(tipo = "fade", opciones = {}) {
  const { duracion = 350, indice = 0, retraso = 0, resorte = false } = opciones;

  const Animacion = ENTRADAS[tipo] || FadeIn;

  // Cada elemento espera un poquito más que el anterior (máximo 8 para que las listas largas no tarden)
  const demora = retraso + Math.min(indice, 8) * 60;

  if (resorte) {
    return Animacion.springify().damping(14).delay(demora);
  }

  return Animacion.duration(duracion).delay(demora);
}

// Igual que la anterior, pero para cuando el elemento se va.
export function getAnimationSalida(tipo = "fade", duracion = 250) {
  const Animacion = SALIDAS[tipo] || FadeOut;
  return Animacion.duration(duracion);
}
