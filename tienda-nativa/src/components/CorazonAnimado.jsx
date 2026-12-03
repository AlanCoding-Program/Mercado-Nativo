// El corazón de favoritos. Cuando cambia de vacío (♡) a lleno (♥) hace un "latido":
// crece de golpe y vuelve a su tamaño. Al sacarlo de favoritos hace un movimiento más suave.

import { useEffect, useRef } from "react";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { estilos } from "@/styles/styles";

export default function CorazonAnimado({ activo, tamano = 22 }) {
  const escala = useSharedValue(1);
  const primeraVez = useRef(true);

  useEffect(() => {
    // La primera vez que se dibuja el corazón no queremos animación, solo cuando el usuario lo toca
    if (primeraVez.current) {
      primeraVez.current = false;
      return;
    }

    if (activo) {
      // Lo agregó: crece mucho y vuelve (efecto latido)
      escala.value = withSequence(withSpring(1.6, { damping: 6 }), withSpring(1));
    } else {
      // Lo quitó: se achica y vuelve
      escala.value = withSequence(withTiming(0.7, { duration: 100 }), withSpring(1));
    }
  }, [activo]);

  const estiloAnimado = useAnimatedStyle(() => ({
    transform: [{ scale: escala.value }],
  }));

  return (
    <Animated.Text
      style={[
        activo ? estilos.iconoFavoritoActivo : estilos.iconoFavoritoInactivo,
        { fontSize: tamano },
        estiloAnimado,
      ]}
    >
      {activo ? "♥" : "♡"}
    </Animated.Text>
  );
}
