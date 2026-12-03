import { View, Text, ActivityIndicator } from "react-native";
import { estilos, colores } from "@/styles/styles";

export default function Cargando({ texto = "Cargando..." }) {
    return (
    <View style={estilos.carga}>
        <ActivityIndicator size="large" color={colores.primario} />
        <Text style={estilos.textoSecundario}>{texto}</Text>
    </View>
    );
}