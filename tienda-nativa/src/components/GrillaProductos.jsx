// src/components/GrillaProductos.jsx
import { FlatList } from "react-native";
import { useRouter } from "expo-router";
import ProductoCard from "@/components/ProductoCard";
import { useFavoritos } from "@/context/FavoritosContext";
import { useAgregarAlCarrito } from "@/hooks/useAgregarAlCarrito";
import { useAlternarFavorito } from "@/hooks/useAlternarFavorito";
import { estilos } from "@/styles/styles";

export default function GrillaProductos({ productos, encabezado, vacio }) {
    const router = useRouter();
    const { esFavorito } = useFavoritos();
    const agregar = useAgregarAlCarrito();
    const alternarFavorito = useAlternarFavorito(); // agrega o quita de favoritos y muestra el aviso
    
    return (
    <FlatList 
        data={productos}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        columnWrapperStyle={estilos.filaProductos}
        contentContainerStyle={estilos.catalogo}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={encabezado}
        ListEmptyComponent={vacio}
        renderItem={({ item, index }) => (

        <ProductoCard 
            producto={item}
            indice={index}
            onPress={() => router.push(`/detalle/${item.id}`)}
            onAgregar={() => agregar(item)}
            esFavorito={esFavorito(item.id)}
            onFavorito={() => alternarFavorito(item)}/>
        )}
    />
    );
}
