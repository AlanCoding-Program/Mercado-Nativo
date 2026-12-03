import { useEffect, useRef } from "react";
import { View, Text, Image, Pressable } from "react-native";
import { useRouter } from "expo-router";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withSpring,
  ZoomIn,
  ZoomOut,
} from "react-native-reanimated";
import { useCarrito } from "@/context/CarritoContext";
import { estilos } from "@/styles/styles";

// Logo de la tienda (está en assets/images)
const LOGO = require("../../assets/images/tienda-nativa-banner.png");

export default function Header() {
  const router = useRouter();
  const { cantidadTotal } = useCarrito();

  // Animación del carrito: cada vez que cambia la cantidad de productos, el botón da un saltito
  const escalaCarrito = useSharedValue(1);
  const primeraVez = useRef(true);

  useEffect(() => {
    if (primeraVez.current) {
      primeraVez.current = false;
      return;
    }
    escalaCarrito.value = withSequence(withSpring(1.3, { damping: 5 }), withSpring(1));
  }, [cantidadTotal]);

  const estiloCarrito = useAnimatedStyle(() => ({
    transform: [{ scale: escalaCarrito.value }],
  }));

  return (
    <View style={estilos.encabezado}>
      {/* Logo arriba a la izquierda. Si lo tocan, vuelve al inicio */}
      <Pressable style={estilos.encabezadoInfo} onPress={() => router.replace("/")}>
        <Image source={LOGO} style={estilos.logoEncabezado} resizeMode="contain" />
      </Pressable>

      <View style={estilos.accionesEncabezado}>
        <Pressable style={estilos.botonIcono} onPress={() => router.push("/favoritos")}>
          <Text style={estilos.icono}>♡</Text>
        </Pressable>

        <Animated.View style={estiloCarrito}>
          <Pressable style={estilos.botonIcono} onPress={() => router.push("/carrito")}>
            <Text style={estilos.icono}>🛒</Text>
            {/* El numerito aparece con zoom y desaparece con zoom cuando el carrito queda vacío */}
            {cantidadTotal > 0 && (
              <Animated.View style={estilos.contador} entering={ZoomIn} exiting={ZoomOut}>
                <Text style={estilos.contadorTexto}>{cantidadTotal}</Text>
              </Animated.View>
            )}
          </Pressable>
        </Animated.View>
      </View>
    </View>
  );
}
