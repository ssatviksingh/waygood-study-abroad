import React, { useState } from "react";
import { View, TextInput, Text, StyleSheet } from "react-native";
import { COLORS } from "../constants";
import { SPACING, FONT_SIZES } from "../constants";

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  resultCount?: number;
}

const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder = "Search universities...",
  resultCount,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.container, isFocused && styles.containerFocused]}>
      <Text style={styles.icon}>🔍</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#999"
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      {value.length > 0 && resultCount !== undefined && (
        <Text style={styles.resultCount}>{resultCount} results</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1EFE8",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D3D1C7",
    height: 48,
    paddingHorizontal: 12,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  containerFocused: {
    borderColor: "#534AB7",
  },
  icon: {
    fontSize: 16,
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: "#2C2C2A",
  },
  resultCount: {
    fontSize: 12,
    color: "#888780",
    marginLeft: 8,
  },
});

export default SearchBar;
