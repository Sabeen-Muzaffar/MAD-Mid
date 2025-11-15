import React from "react";
import { View, TouchableOpacity, Text, StyleSheet, Dimensions } from "react-native";
import colors from "../theme/colors";

const screenWidth = Dimensions.get("window").width;

export default function NavTabs({ selectedNav, onSelectNav }) {
  const tabs = ["All", "Men", "Women"];

  return (
    <View style={styles.navContainer}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab}
          style={[
            styles.tab,
            selectedNav === tab && styles.selectedTab,
          ]}
          onPress={() => onSelectNav(tab)}
        >
          <Text
            style={[
              styles.tabText,
              selectedNav === tab && styles.selectedTabText,
            ]}
          >
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  navContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: colors.card,
    borderRadius: 8,
    overflow: "hidden",
    elevation: 2,
    marginHorizontal: 10,
    marginBottom: 10,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 3,
    borderBottomColor: "transparent",
  },
  selectedTab: {
    borderBottomColor: colors.primary, // Highlighted bottom border for selected
    backgroundColor: colors.textLight,
  },
  tabText: {
    fontSize: 16,
    color: colors.textLight,
    fontWeight: "500",
  },
  selectedTabText: {
    color: colors.textDark,
    fontWeight: "700",
  },
});
