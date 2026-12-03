// El cartel que aparece cuando la compra se realiza con éxito.
// Tiene: fondo oscuro que aparece de a poco, tarjeta que "salta" con rebote,
// un tilde que crece y confeti cayendo con los colores del logo.

import { useEffect } from "react";
import { Modal, View, Text, useWindowDimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withSpring,
  withTiming,
  Easing,
  FadeIn,
} from "react-native-reanimated";
import Boton from "@/components/Boton";
import { getAnimation } from "@/utils/animaciones";
import { colores, estilos } from "@/styles/styles";

const COLORES_CONFETI = [colores.primario, colores.ambar, colores.violeta, colores.secundario];

// Datos de cada pedacito de confeti. Se generan una sola vez (por eso están afuera del componente).
const PIEZAS = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  izquierda: Math.random(),                 // posición horizontal (0 a 1, después se multiplica por el ancho)
  demora: Math.random() * 500,              // cuándo empieza a caer
  duracion: 1400 + Math.random() * 1000,    // cuánto tarda en caer
  giro: 360 + Math.random() * 360,          // cuánto gira mientras cae
  color: COLORES_CONFETI[i % COLORES_CONFETI.length],
}));

// Un pedacito de confeti: cae de arriba para abajo girando.
function Confeti({ pieza, ancho, alto }) {
  const progreso = useSharedValue(0);

  useEffect(() => {
    progreso.value = withDelay(
      pieza.demora,
      withTiming(1, { duration: pieza.duracion, easing: Easing.in(Easing.quad) })
    );
  }, []);

  const estiloAnimado = useAnimatedStyle(() => ({
    opacity: progreso.value < 0.85 ? 1 : (1 - progreso.value) / 0.15, // se desvanece al final
    transform: [
      { translateY: progreso.value * alto },
      { rotate: `${progreso.value * pieza.giro}deg` },
    ],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[estilos.confeti, { left: pieza.izquierda * (ancho - 10), backgroundColor: pieza.color }, estiloAnimado]}
    />
  );
}

export default function CartelCompra({ visible, numeroOrden, onCerrar }) {
  const { width, height } = useWindowDimensions();

  // Escala del tilde verde: empieza en 0 y crece con rebote un ratito después de que aparece la tarjeta
  const escalaTilde = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      escalaTilde.value = 0;
      escalaTilde.value = withDelay(250, withSpring(1, { damping: 7 }));
    }
  }, [visible]);

  const estiloTilde = useAnimatedStyle(() => ({
    transform: [{ scale: escalaTilde.value }],
  }));

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onCerrar}>
      {/* Fondo oscuro */}
      <Animated.View style={estilos.cartelFondo} entering={FadeIn.duration(250)}>
        {/* Confeti: ocupa toda la pantalla pero no bloquea los toques */}
        {visible && PIEZAS.map((pieza) => (
          <Confeti key={pieza.id} pieza={pieza} ancho={width} alto={height} />
        ))}

        {/* Tarjeta */}
        <Animated.View style={estilos.cartel} entering={getAnimation("zoom", { resorte: true, retraso: 100 })}>
          <Animated.View style={[estilos.cartelCirculo, estiloTilde]}>
            <Text style={estilos.cartelCheck}>✓</Text>
          </Animated.View>

          <Text style={estilos.cartelTitulo}>¡Gracias por tu compra!</Text>
          <Text style={estilos.cartelTexto}>
            Gracias por comprar en Mercado Nativo. Estamos preparando tu pedido con mucho cariño.
          </Text>

          <View style={estilos.cartelOrden}>
            <Text style={estilos.cartelOrdenTexto}>Orden N.º {numeroOrden}</Text>
          </View>

          <View style={{ marginTop: 22, width: "100%" }}>
            <Boton titulo="Volver al catálogo" onPress={onCerrar} />
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}
