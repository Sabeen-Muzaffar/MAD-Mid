import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

import dressesPic from "../../assets/dresses.jpg";
import perfumesPic from "../../assets/perfumes.jpg";
import abayasPic from "../../assets/abayas.jpg";

export default function CategoryButtons() {
  const navigation = useNavigation();
  const route = useRoute();

  const categories = [
    { name: "Dresses", screen: "Home", img: dressesPic },
    { name: "Perfumes", screen: "Perfumes", img: perfumesPic },
    { name: "Abayas", screen: "Abayas", img: abayasPic },
  ];

  const handlePress = (category) => {
    navigation.navigate(category.screen);
  };

  return (
    <View style={styles.mainOptions}>
      {categories.map((item) => {
        const isActive = route.name === item.screen;
        return (
          <TouchableOpacity
            key={item.name}
            style={[styles.optionCard, isActive && styles.activeOption]}
            onPress={() => handlePress(item)}
          >
            <Image source={item.img} style={styles.optionImage} />
            <Text style={[styles.optionText, isActive && styles.activeText]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  mainOptions: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 15,
  },
  optionCard: {
    alignItems: "center",
    width: 100,
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  optionImage: {
    width: 100,
    height: 80,
  },
  optionText: {
    marginVertical: 6,
    fontWeight: "600",
    fontSize: 14,
    color: "#333",
  },
  activeOption: {
    borderColor: "#000",
    backgroundColor: "#f0f0f0",
  },
  activeText: {
    color: "#000",
    fontWeight: "700",
  },
});
