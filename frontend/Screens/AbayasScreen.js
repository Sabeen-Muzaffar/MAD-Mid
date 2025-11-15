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

const ABAYAS = [
  { id: "1", name: "Classic Black Abaya", type: "Plain", gender: "Women", image: require("../../assets/classic.jpg"), price: 499.99 },
  { id: "2", name: "Modern Embroidered Abaya", type: "Embroidered", gender: "Women", image: require("../../assets/embroidered.jpg"), price: 799.99 },
  { id: "3", name: "Casual Abaya", type: "Simple", gender: "Women", image: abayasPic, price: 299.99 },
  { id: "4", name: "Luxury Stone Abaya", type: "Luxury", gender: "Women", image: require("../../assets/luxury.jpg"), price: 999.99 },
];


export default function AbayasScreen() {
  const [selectedMain, setSelectedMain] = useState("Abayas");
  const [selectedNav, setSelectedNav] = useState("All");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const navigation = useNavigation();

  const categories = [
    { name: "Dresses", img: dressesPic },
    { name: "Perfumes", img: perfumesPic },
    { name: "Abayas", img: abayasPic },
  ];

  const filteredAbayas = ABAYAS.filter((abaya) => {
    const matchGender = selectedNav === "All" || abaya.gender === selectedNav;
    const matchType = selectedFilter === "All" || abaya.type === selectedFilter;
    return matchGender && matchType;
  });

  return (
    <FlatList
      data={filteredAbayas}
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
          {/* <NavTabs selectedNav={selectedNav} onSelectNav={setSelectedNav} />/ */}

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
