import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { COLORS } from "../constants/colors";
import { Program } from "../navigation/types";
import CountryBadge from "./CountryBadge";

interface Props {
  program: Program;
  onPress?: () => void;
}

const ProgramCard: React.FC<Props> = ({ program, onPress }) => {
  const firstTwoPrograms = program.programs.slice(0, 2);

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <View style={styles.accentBar} />
      <View style={styles.content}>
        <View style={styles.universityRow}>
          <Text style={styles.university} numberOfLines={1}>
            {program.university}
          </Text>
          <View style={styles.flagCircle}>
            <Text style={styles.flagEmoji}>{program.flagEmoji}</Text>
          </View>
        </View>
        <View style={styles.secondRow}>
          <CountryBadge
            country={program.country}
            flagEmoji={program.flagEmoji}
          />
          <View style={styles.rankingPill}>
            <Text style={styles.rankingText}>QS #{program.ranking}</Text>
          </View>
        </View>
        <Text style={styles.description} numberOfLines={2}>
          {program.description}
        </Text>
        <View style={styles.programsRow}>
          {firstTwoPrograms.map((prog, index) => (
            <View key={index} style={styles.programChip}>
              <Text style={styles.programChipText}>{prog}</Text>
            </View>
          ))}
        </View>
      </View>
      <Text style={styles.chevron}>›</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    overflow: "hidden",
  },
  accentBar: {
    position: "absolute",
    left: 0,
    top: 16,
    bottom: 16,
    width: 3,
    borderRadius: 2,
    backgroundColor: "#4F46E5", // fallback, use program.accentColor
  },
  content: {
    padding: 16,
    paddingLeft: 20,
  },
  universityRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  university: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },
  flagCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.accentLight,
    justifyContent: "center",
    alignItems: "center",
  },
  flagEmoji: {
    fontSize: 18,
  },
  secondRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  rankingPill: {
    backgroundColor: "#ECFDF5",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  rankingText: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.success,
  },
  description: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: 12,
  },
  programsRow: {
    flexDirection: "row",
  },
  programChip: {
    backgroundColor: COLORS.primaryFaded,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 6,
  },
  programChipText: {
    fontSize: 11,
    fontWeight: "500",
    color: COLORS.primaryLight,
  },
  chevron: {
    position: "absolute",
    right: 14,
    top: "50%",
    fontSize: 20,
    color: COLORS.textMuted,
    marginTop: -10,
  },
});

export default ProgramCard;
