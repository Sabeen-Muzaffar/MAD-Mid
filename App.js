// App.js (root)
import React from "react";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { CartProvider } from "./frontend/context/CartContext";
import Navigation from "./frontend/navigation/navigation";
import colors from "./frontend/theme/colors";

const AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
    primary: colors.primary,
    text: colors.textDark,
    card: colors.card,
    border: colors.border,
  },
};

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer theme={AppTheme}>
        <Navigation />
      </NavigationContainer>
    </CartProvider>
  );
}
