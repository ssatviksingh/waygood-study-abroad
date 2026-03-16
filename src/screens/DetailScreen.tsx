import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Alert,
  TouchableOpacity,
} from "react-native";
import { useRoute } from "@react-navigation/native";
import { COLORS } from "../constants/colors";
import { RootStackParamList } from "../navigation/types";
import { PROGRAMS } from "../data/programs";
import CountryBadge from "../components/CountryBadge";

type DetailScreenRouteProp = ReturnType<typeof useRoute<any>>["params"];

const DetailScreen = () => {
  const route = useRoute();
  const { programId } = route.params as { programId: number };
  const program = PROGRAMS.find((p) => p.id === programId);

  if (!program) {
    return (
      <View style={styles.container}>
        <Text>Program not found</Text>
      </View>
    );
  }

  const handleApplyPress = () => {
    Alert.alert("Coming Soon", "This feature will be available soon!");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={[styles.hero, { backgroundColor: program.accentColor }]}>
          <View style={styles.overlay} />
          <View style={styles.heroContent}>
            <Text style={styles.heroFlag}>{program.flagEmoji}</Text>
            <Text style={styles.heroUniversity} numberOfLines={2}>
              {program.university}
            </Text>
            <Text style={styles.heroCountry}>{program.country}</Text>
          </View>
          <View style={styles.heroScoop} />
        </View>
        <View style={styles.content}>
          <View style={styles.topRow}>
            <CountryBadge
              country={program.country}
              flagEmoji={program.flagEmoji}
            />
            <View style={styles.rankingPill}>
              <Text style={styles.rankingText}>
                QS Ranking #{program.ranking}
              </Text>
            </View>
          </View>
          <View style={styles.divider} />

          {/* ABOUT */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>ABOUT</Text>
            <Text style={styles.fullDescription}>
              {program.fullDescription}
            </Text>
          </View>

          {/* PROGRAMS */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>PROGRAMS OFFERED</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.programsScroll}
              contentContainerStyle={styles.programsContainer}
            >
              {program.programs.map((prog, index) => (
                <View key={index} style={styles.programChip}>
                  <Text style={styles.programChipText}>{prog}</Text>
                </View>
              ))}
            </ScrollView>
          </View>

          {/* TUITION */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>TUITION RANGE</Text>
            <Text style={styles.tuition}>{program.tuitionRange}</Text>
          </View>

          <TouchableOpacity
            style={styles.applyButton}
            onPress={handleApplyPress}
          >
            <Text style={styles.applyButtonText}>Apply Now →</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollView: {
    flex: 1,
  },
  hero: {
    height: 280,
    position: "relative",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  heroContent: {
    position: "absolute",
    top: 60,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  heroFlag: {
    fontSize: 44,
    marginBottom: 12,
  },
  heroUniversity: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.white,
    textAlign: "center",
    paddingHorizontal: 20,
    adjustsFontSizeToFit: true,
    numberOfLines: 2,
  },
  heroCountry: {
    fontSize: 14,
    color: "rgba(255,255,255,0.85)",
    marginTop: 6,
  },
  heroScoop: {
    position: "absolute",
    bottom: -1,
    left: 0,
    right: 0,
    height: 28,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    backgroundColor: COLORS.white,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  rankingPill: {
    backgroundColor: "#ECFDF5",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  rankingText: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.success,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.textMuted,
    letterSpacing: 1.5,
    marginBottom: 8,
    textTransform: "uppercase",
  },
  fullDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  programsScroll: {
    marginTop: 8,
  },
  programsContainer: {
    paddingRight: 20,
  },
  programChip: {
    backgroundColor: COLORS.primaryFaded,
    borderWidth: 1,
    borderColor: COLORS.accentLight,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 8,
  },
  programChipText: {
    fontSize: 13,
    fontWeight: "500",
    color: COLORS.primaryLight,
  },
  tuition: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.primary,
  },
  applyButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 16,
    marginTop: 28,
    marginBottom: 32,
  },
  applyButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
});

export default DetailScreen;
