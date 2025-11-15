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

const PERFUMES = [
  { id: "1", name: "Oud Royal", type: "Luxury", gender: "Men", image: require("../../assets/oud.jpg"), price: 399.99 },
  { id: "2", name: "Blossom Mist", type: "Floral", gender: "Women", image: require("../../assets/mist.jpg"), price: 149.99 },
  { id: "3", name: "Citrus Fresh", type: "Casual", gender: "Men", image: require("../../assets/citrus.jpg"), price: 99.99 },
  { id: "4", name: "Amber Essence", type: "Luxury", gender: "Women", image: perfumesPic, price: 179.99 },
];

export default function PerfumesScreen() {
  const [selectedMain, setSelectedMain] = useState("Perfumes");
  const [selectedNav, setSelectedNav] = useState("All");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const navigation = useNavigation();

  const categories = [
    { name: "Dresses", img: dressesPic },
    { name: "Perfumes", img: perfumesPic },
    { name: "Abayas", img: abayasPic },
  ];

  const filteredPerfumes = PERFUMES.filter((perfume) => {
    const matchGender = selectedNav === "All" || perfume.gender === selectedNav;
    const matchType = selectedFilter === "All" || perfume.type === selectedFilter;
    return matchGender && matchType;
  });

  return (
    <FlatList
      data={filteredPerfumes}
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


          <CategoryButtons
            categories={categories}
            selectedMain={selectedMain}
            onSelectMain={setSelectedMain}
          />

          {/* Cart Icon */}

          <TouchableOpacity
            onPress={() => navigation.navigate("Cart")}
            style={{ position: "absolute", top: 40, right: 20 }}
          >
            <Ionicons name="cart-outline" size={26} color="black" />
          </TouchableOpacity>

          {/* Navigation Tabs */}
          <NavTabs selectedNav={selectedNav} onSelectNav={setSelectedNav} />

          {/* Filters */}
          {/* <Filters selectedFilter={selectedFilter} onSelectFilter={setSelectedFilter} /> */}
        </View>
      }
      renderItem={({ item }) => <DressCard item={item} />}
    />
  );
}

const styles = StyleSheet.create({
  logoContainer: { alignItems: "center", marginVertical: 20 },
  logo: { width: 150, height: 70 },
});
