// components/DressCard.js
import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { useCart } from "../context/CartContext";
import { useNavigation } from "@react-navigation/native";
import colors from "../theme/colors"; 

export default function DressCard({ item }) {
  const { addToCart } = useCart();
  const navigation = useNavigation();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
      {/* Entire card navigates to Product Detail */}
      <TouchableOpacity
        style={styles.touchArea}
        onPress={() => navigation.navigate("ProductDetail", { product: item })}
      >
        <Image source={item.image} style={styles.image} />
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.price}>Rs {item.price.toFixed(2)}/-</Text>
      </TouchableOpacity>

      {/* Add to cart button below the image */}
      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => addToCart(item)}
      >
        <Text style={styles.addBtnText}>Add to Cart</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    borderRadius: 14,
    backgroundColor: colors.white,
    shadowColor: colors.primary,
    padding: 12,
    marginVertical: 10,
    alignItems: "center",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  touchArea: {
    alignItems: "center",
    width: "100%",
  },
  image: {
    width: 130,
    height: 130,
    borderRadius: 12,
    resizeMode: "cover",
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 8,
    color: colors.textDark,
    textAlign: "center",
  },
  price: {
    fontSize: 13,
    color: colors.textLight,
    marginVertical: 4,
  },
  addBtn: {
    marginTop: 8,
    backgroundColor: colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  addBtnText: {
    color: colors.secondary,
    fontWeight: "600",
  },
});
