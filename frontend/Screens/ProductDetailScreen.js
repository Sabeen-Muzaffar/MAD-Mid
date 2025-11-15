import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { useCart } from "../context/CartContext";
import colors from "../theme/colors";

export default function ProductDetailScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { product } = route.params;
  const { addToCart } = useCart();

  return (
    <ScrollView style={styles.container}>
      <Image source={product.image} style={styles.image} resizeMode="cover" />

      <View style={styles.detailsContainer}>
        <Text style={styles.title}>{product.name}</Text>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
        <Text style={styles.category}>Category: {product.type}</Text>

        <Text style={styles.description}>
          {product.description ||
            "This is a high-quality product perfect for your wardrobe. It’s stylish, comfortable, and made from premium materials."}
        </Text>

        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => {
            addToCart(product);
            navigation.navigate("Cart");
          }}
        >
          <Text style={styles.cartButtonText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {  flex: 1,
    backgroundColor: colors.background, },
  image: { width: "100%", height: 400 },
  detailsContainer: { padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10,  color: colors.textDark,},
  price: { fontSize: 20, fontWeight: "600", color: colors.textDark, marginBottom: 10 },
  category: { fontSize: 16, color: "#555", marginBottom: 15 },
  description: { fontSize: 15, color: "#444", lineHeight: 22, marginBottom: 25 },
  cartButton: {
     backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  cartButtonText: { color: colors.secondary, fontWeight: "bold", fontSize: 16 },
});
