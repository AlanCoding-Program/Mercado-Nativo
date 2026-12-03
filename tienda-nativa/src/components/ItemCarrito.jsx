import { View, Text, Image, Pressable } from "react-native";
import Animated, { LinearTransition } from "react-native-reanimated";
import { getAnimation, getAnimationSalida } from "@/utils/animaciones";
import { estilos } from "@/styles/styles";

export default function ItemCarrito({ item, onCambiarCantidad, onEliminar }) {
    return (
    // entering: entra desde la derecha | exiting: se va hacia la izquierda al quitarlo
    // layout: cuando un item desaparece, los de abajo suben suavemente en vez de pegar un salto
    <Animated.View
        style={estilos.itemCarrito}
        entering={getAnimation("fadeDerecha")}
        exiting={getAnimationSalida("izquierda")}
        layout={LinearTransition}
    >
        <Image source={{ uri: item.imagen }} style={estilos.imagenCarrito} />
        <View style={estilos.informacionCarrito}>
            <Text style={estilos.nombreCarrito} numberOfLines={2}>{item.nombre}</Text>
            <Text style={estilos.precioCarrito}>${Number(item.precio).toLocaleString("es-AR")}</Text>
            <View style={estilos.controlesCantidad}>
                <Pressable style={estilos.botonCantidad} onPress={() => onCambiarCantidad(item.id, item.cantidad - 1)}>
                    <Text style={estilos.icono}>−</Text>
                </Pressable>
                <Text style={estilos.cantidadTexto}>{item.cantidad}</Text>
                <Pressable style={estilos.botonCantidad} onPress={() => onCambiarCantidad(item.id, item.cantidad + 1)}>
                    <Text style={estilos.icono}>+</Text>
                </Pressable>
            </View>
        </View>
        <Pressable onPress={() => onEliminar(item.id)}>
            <Text style={estilos.icono}>🗑</Text>
        </Pressable>
    </Animated.View>
    );
}
