// Es un Pressable que se "achica" un poquito cuando lo tocás y vuelve con un rebote al soltar.
// Da la sensación de que el botón se hunde. Lo usamos en Boton y en el botón de agregar de cada producto.

import { Pressable } from "react-native";
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";

// Animated.createAnimatedComponent convierte un componente común en uno que se puede animar
const PressableAnimado = Animated.createAnimatedComponent(Pressable);

export default function PresionableAnimado({ children, style, onPressIn, onPressOut, ...resto }) {
  // sharedValue = un valor que Reanimated puede cambiar de forma fluida (1 = tamaño normal)
  const escala = useSharedValue(1);

  // useAnimatedStyle conecta ese valor con el estilo del componente
  const estiloAnimado = useAnimatedStyle(() => ({
    transform: [{ scale: escala.value }],
  }));

  return (
    <PressableAnimado
      {...resto}
      style={[style, estiloAnimado]}
      onPressIn={(e) => {
        escala.value = withSpring(0.94); // al apretar, se achica
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        escala.value = withSpring(1);    // al soltar, vuelve a su tamaño
        onPressOut?.(e);
      }}
    >
      {children}
    </PressableAnimado>
  );
}
