import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, StatusBar } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import RootNavigator from "./src/navigation/RootNavigator";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <View style={styles.splash}>
        <StatusBar backgroundColor="#1A1F5E" barStyle="light-content" />
        <Text style={styles.emoji}>🎓</Text>
        <Text style={styles.brand}>WayGood</Text>
        <Text style={styles.tagline}>Study Abroad Programs</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: "#1A1F5E",
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: {
    fontSize: 72,
  },
  brand: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: 2,
    marginTop: 16,
  },
  tagline: {
    color: "#FFFFFF",
    fontSize: 14,
    opacity: 0.7,
    marginTop: 8,
  },
});
