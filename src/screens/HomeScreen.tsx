import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { COLORS, SPACING, FONT_SIZES } from "../constants";
import { RootStackParamList } from "../navigation/types";
import ProgramCard from "../components/ProgramCard";
import SearchBar from "../components/SearchBar";
import { PROGRAMS } from "../data/programs";
import { usePrograms } from "../hooks/usePrograms";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { programs, searchQuery, updateSearch } = usePrograms();

  const renderProgram = ({ item }: { item: any }) => (
    <ProgramCard
      program={item}
      onPress={() => navigation.navigate("Detail", { programId: item.id })}
    />
  );

  const ListEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyEmoji}>🎓</Text>
      <Text style={styles.emptyTitle}>No programs found</Text>
      <Text style={styles.emptySubtitle}>
        Try searching with a different keyword
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#1A1F5E" barStyle="light-content" />

      <View style={styles.header}>
        <View style={styles.headerTopRow}>
          <Text style={styles.waygood}>WayGood</Text>
          <Text style={styles.settingsIcon}>⚙</Text>
        </View>
        <Text style={styles.title}>Study Abroad Programs</Text>
        <Text style={styles.subtitle}>Explore universities worldwide</Text>
        <View style={styles.scoop} />
      </View>
      <View style={styles.searchWrapper}>
        <SearchBar
          value={searchQuery}
          onChangeText={updateSearch}
          resultCount={programs.length}
        />
      </View>
      <View style={styles.showingRow}>
        <Text style={styles.showingText}>
          Showing {programs.length} programs
        </Text>
      </View>
      <FlatList
        data={programs}
        renderItem={renderProgram}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={ListEmptyComponent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: 20,
    paddingBottom: 28,
    paddingHorizontal: 20,
  },
  headerTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  waygood: {
    fontSize: 12,
    fontWeight: "600",
    color: "rgba(255,255,255,0.7)",
  },
  settingsIcon: {
    fontSize: 20,
    color: "white",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "white",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.75)",
  },
  scoop: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 24,
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  searchWrapper: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginHorizontal: 16,
    marginTop: -12,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    padding: 4,
  },
  showingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  showingText: {
    fontSize: 12,
    color: COLORS.textMuted,
  },

  list: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 32,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyEmoji: {
    fontSize: 56,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: "center",
    marginTop: 8,
    paddingHorizontal: 32,
  },
});

export default HomeScreen;
