import { View, Text, Image, Pressable } from "react-native";
import Animated from "react-native-reanimated";
import PresionableAnimado from "@/components/PresionableAnimado";
import CorazonAnimado from "@/components/CorazonAnimado";
import { getAnimation } from "@/utils/animaciones";
import { estilos } from "../styles/styles";

// "indice" es la posición de la tarjeta en la grilla: sirve para que aparezcan una detrás de otra
export default function ProductoCard({producto,onPress,onAgregar,esFavorito = false,onFavorito,indice = 0,}) {
  return (
    // Animated.View con "entering": la tarjeta aparece subiendo y con fade
    <Animated.View style={estilos.tarjeta} entering={getAnimation("fadeAbajo", { indice })}>
      <Pressable onPress={onPress}>
        {producto.imagen ? (
          <Image source={{ uri: producto.imagen }} style={estilos.imagenProducto} resizeMode="cover"/>
        ) : (
          <View style={estilos.imagenProducto}><Text>Sin imagen</Text></View>
        )}

        <View style={estilos.informacionProducto}>
          <Text style={estilos.categoriaProducto}>{producto.categoria}</Text>
          <Text style={estilos.nombreProducto} numberOfLines={2}>{producto.nombre}</Text>
          <Text style={estilos.descripcionProducto} numberOfLines={2}>{producto.descripcion}</Text>
          <Text style={estilos.precioProducto}>${Number(producto.precio).toLocaleString("es-AR")}</Text>
        </View>
      </Pressable>

      <Pressable style={estilos.botonFavorito} onPress={onFavorito}>
        <CorazonAnimado activo={esFavorito} />
      </Pressable>

      <PresionableAnimado style={estilos.botonAgregar} onPress={onAgregar}>
        <Text style={estilos.textoBotonAgregar}>Agregar al carrito</Text>
      </PresionableAnimado>
    </Animated.View>
  );
}
