import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Filters({ selectedFilter, onSelectFilter }) {
  const filters = ["All", "Summers", "Winters", "Pret", "Unstitched"];

  return (
    <View style={styles.filterContainer}>
      {filters.map((filter) => (
        <TouchableOpacity
          key={filter}
          style={[styles.filterButton, selectedFilter === filter && styles.activeFilter]}
          onPress={() => onSelectFilter(filter)}
        >
          <Text style={[styles.filterText, selectedFilter === filter && styles.activeFilterText]}>
            {filter}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  filterContainer: { flexDirection: "row", justifyContent: "center", flexWrap: "wrap", marginVertical: 10 },
  filterButton: { backgroundColor: "#f5f5f5", paddingVertical: 6, paddingHorizontal: 12, margin: 5, borderRadius: 20 },
  activeFilter: { backgroundColor: "#000" },
  filterText: { color: "#333" },
  activeFilterText: { color: "#fff" },
});
