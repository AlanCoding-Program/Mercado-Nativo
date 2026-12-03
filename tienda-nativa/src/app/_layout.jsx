import { Stack } from "expo-router";
import { CarritoProvider } from "../context/CarritoContext";
import { FavoritosProvider } from "../context/FavoritosContext";
import { AvisoProvider } from "../context/AvisoContext";

export default function RootLayout() {
  return (
    <CarritoProvider>
      <FavoritosProvider>
        {/* AvisoProvider va adentro de todo para poder mostrar avisos desde cualquier pantalla */}
        <AvisoProvider>
          <Stack screenOptions={{headerShown: false, animation: "fade",}}>
            <Stack.Screen name="index" />
            <Stack.Screen name="favoritos" />
            <Stack.Screen name="carrito" />
            <Stack.Screen name="detalle/[id]" />
          </Stack>
        </AvisoProvider>
      </FavoritosProvider>
    </CarritoProvider>
  );
}
