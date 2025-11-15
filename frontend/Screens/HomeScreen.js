import React, { useState } from "react";
import { View, Image, FlatList, StyleSheet,TouchableOpacity} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../theme/colors";

import logo from "../../assets/logo.png";
import dressesPic from "../../assets/dresses.jpg";
import perfumesPic from "../../assets/perfumes.jpg";
import abayasPic from "../../assets/abayas.jpg";

import CategoryButtons from "../components/CategoryButtons";
import NavTabs from "../components/NavTabs";
import Filters from "../components/Filters";
import DressCard from "../components/DressCard";

const DRESSES = [
  { id: "1", name: "Summer Floral Dress", type: "Summers", gender: "Women", image: dressesPic, price: 499.99 },
  { id: "2", name: "Winter Wool Coat", type: "Winters", gender: "Women", image: require("../../assets/wintercoat.jpg"), price: 899.99 },
  { id: "3", name: "Men Casual Kurta", type: "Pret", gender: "Men", image: require("../../assets/menkurta.jpg"), price: 699.99 },
  { id: "4", name: "Unstitched Lawn", type: "Unstitched", gender: "Women", image: require("../../assets/lawn.jpg"), price: 299.99 },
];


export default function HomeScreen() {
  const [selectedMain, setSelectedMain] = useState("Dresses");
  const [selectedNav, setSelectedNav] = useState("All");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const navigation = useNavigation();

  const categories = [
    { name: "Dresses", img: dressesPic },
    { name: "Perfumes", img: perfumesPic },
    { name: "Abayas", img: abayasPic },
  ];

  const filteredDresses = DRESSES.filter((dress) => {
    const matchGender = selectedNav === "All" || dress.gender === selectedNav;
    const matchType = selectedFilter === "All" || dress.type === selectedFilter;
    return matchGender && matchType;
  });

  // We’ll use FlatList to render all page content (header + product grid)
  return (
    <View style={styles.screen}>
    <FlatList
      data={selectedMain === "Dresses" ? filteredDresses : []}
      keyExtractor={(item) => item.id}
      numColumns={2}
      columnWrapperStyle={{ justifyContent: "space-between" }}
      contentContainerStyle={{ paddingHorizontal: 10, paddingBottom: 20 }}
      ListHeaderComponent={
        <View>
          {/* Logo */}
          <View style={styles.logoContainer}>
            <Image source={logo} style={styles.logo} resizeMode="contain" />
          </View>

          {/* Cart Icon */}

          <TouchableOpacity
            onPress={() => navigation.navigate("Cart")}
            style={{ position: "absolute", top: 40, right: 20 }}
          >
            <Ionicons name="cart-outline" size={26} color="black" />
          </TouchableOpacity>

          {/* Categories */}
          <CategoryButtons
            categories={categories}
            selectedMain={selectedMain}
            onSelectMain={setSelectedMain}
          />

          {/* Nav Tabs */}
          <NavTabs selectedNav={selectedNav} onSelectNav={setSelectedNav} />

          {/* Filters */}
          <Filters selectedFilter={selectedFilter} onSelectFilter={setSelectedFilter} />
        </View>
      }
      renderItem={({ item }) => <DressCard item={item} />}
      ListEmptyComponent={
        <View style={styles.emptyContainer}>
          <Image source={perfumesPic} style={styles.emptyImage} />
        </View>
      }
    /></View>
  );
}

const styles = StyleSheet.create({
  logoContainer: { alignItems: "center", marginVertical: 20, paddingVertical: 10 },
  logo: { width: 150, height: 70 },
  emptyContainer: { alignItems: "center", marginTop: 40 },
  emptyImage: { width: 180, height: 180, opacity: 0.4 },
   screen: {
    flex: 1,
    backgroundColor: colors.background, // ✅ use theme color
  },
});
