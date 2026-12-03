import { useFavoritos } from "@/context/FavoritosContext";
import { useAviso } from "@/context/AvisoContext";

// Agrega o quita un producto de favoritos y avisa cuál de las dos cosas pasó.
export function useAlternarFavorito() {
    const { alternarFavorito, esFavorito } = useFavoritos();
    const { mostrarAviso } = useAviso();

    return (producto) => {
        // Miramos si ya era favorito ANTES de cambiarlo, para saber qué mensaje mostrar
        const eraFavorito = esFavorito(producto.id);

        alternarFavorito(producto);

        if (eraFavorito) {
            mostrarAviso("Quitado de favoritos", "quitar");
        } else {
            mostrarAviso("Agregado a favoritos", "favorito");
        }
    };
}
