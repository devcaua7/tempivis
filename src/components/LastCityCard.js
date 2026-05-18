import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";
import { TEXT } from "../constants/typography";

export const LastCityCard = ({ city, onSelect }) => {
  if (!city) return null;

  return (
    <View style={styles.card} testID="last-city-card">
      <View style={styles.info}>
        <Text style={styles.label}>ÚLTIMA PESQUISADA</Text>
        <View style={styles.row}>
          <MaterialCommunityIcons
            name={city.icon ?? "weather-cloudy"}
            size={32}
            color={COLORS.primary}
          />
          <View style={styles.textGroup}>
            <Text style={styles.cityName} testID="last-city-name">
              {city.city}
            </Text>
            <Text style={styles.temp} testID="last-city-temp">
              {city.temp}°C
            </Text>
          </View>
        </View>
      </View>
      <TouchableOpacity
        style={styles.button}
        onPress={onSelect}
        testID="last-city-select-btn"
      >
        <MaterialCommunityIcons
          name="chevron-right"
          size={20}
          color={COLORS.primary}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 4,
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  info: {
    flex: 1,
    gap: 8,
  },
  label: {
    ...TEXT.overline,
    color: COLORS.textMuted,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  textGroup: {
    gap: 2,
  },
  cityName: {
    ...TEXT.title,
    color: COLORS.textPrimary,
  },
  temp: {
    ...TEXT.body,
    color: COLORS.textSecondary,
  },
  button: {
    padding: 8,
    borderRadius: 4,
    backgroundColor: COLORS.surface,
  },
});
