import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { useCart } from "../context/CartContext";
import colors from "../theme/colors";

export default function CartScreen() {
  const { cartItems, removeFromCart, clearCart } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛍 Your Cart</Text>

      {cartItems.length === 0 ? (
        <Text style={styles.empty}>Your cart is empty</Text>
      ) : (
        <>
          <FlatList 
            showsVerticalScrollIndicator={false}
            data={cartItems}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Image
                  source={
                    typeof item.image === "string"
                      ? { uri: item.image }
                      : item.image
                  }
                  style={styles.image}
                />

                <View style={styles.details}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.price}>${item.price}</Text>
                  <Text style={styles.quantity}>Qty: {item.quantity}</Text>

                  <TouchableOpacity
                    onPress={() => removeFromCart(item.id)}
                    style={styles.removeBtn}
                  >
                    <Text style={styles.removeText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
            contentContainerStyle={{ paddingBottom: 100 }}
          />

          <View style={styles.footer}>
            <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>
            <TouchableOpacity style={styles.clearBtn} onPress={clearCart}>
              <Text style={styles.clearText}>Order</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fafafa",
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  title: {
    marginTop: 50,
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
  },
  empty: {
    textAlign: "center",
    color: "#777",
    marginTop: 60,
    fontSize: 16,
  },

  // 🧾 Each cart item card
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 10,
    marginRight: 12,
  },
  details: {
    flex: 1,
    justifyContent: "space-between",
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    color: "#444",
    marginBottom: 6,
  },
  quantity: {
    fontSize: 13,
    color: "#777",
  },
  removeBtn: {
    alignSelf: "flex-start",
    marginTop: 8,
    backgroundColor: "#ff4444",
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  removeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },

  // 🧮 Footer
  footer: {
    borderTopColor: "#ddd",
    borderTopWidth: 1,
    paddingTop: 15,
    marginTop: 15,
    marginBottom: 50,
  },
  total: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },
  clearBtn: {
    backgroundColor: "#000",
    paddingVertical: 10,
    borderRadius: 6,
  },
  clearText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600",
  },
});
