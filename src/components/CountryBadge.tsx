import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../constants/colors";

interface Props {
  country: string;
  flagEmoji: string;
}

const CountryBadge: React.FC<Props> = ({ country, flagEmoji }) => {
  return (
    <View style={styles.badge}>
      <Text style={styles.flag}>{flagEmoji}</Text>
      <Text style={styles.country}>{country}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.accentLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  flag: {
    fontSize: 14,
  },
  country: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.primaryLight,
    marginLeft: 4,
  },
});

export default CountryBadge;
