import { useCarrito } from "@/context/CarritoContext";
import { useAviso } from "@/context/AvisoContext";

// Antes mostraba un Alert (que frena la app hasta que el usuario toca "Aceptar").
// Ahora muestra un aviso flotante animado que se va solo.
export function useAgregarAlCarrito() {
    const { agregarAlCarrito } = useCarrito();
    const { mostrarAviso } = useAviso();
    
    return (producto) => {
        agregarAlCarrito(producto);
        mostrarAviso(`${producto.nombre} se agregó al carrito`, "carrito");
    };
}
