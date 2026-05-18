import React from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";
import { TEXT } from "../constants/typography";

export const WeatherCard = ({ weather, loading }) => {
  if (loading) {
    return (
      <View style={[styles.card, styles.centered]} testID="weather-card-loading">
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Buscando...</Text>
      </View>
    );
  }

  if (!weather) {
    return (
      <View style={[styles.card, styles.centered]} testID="weather-card-empty">
        <MaterialCommunityIcons
          name="weather-cloudy-clock"
          size={56}
          color={COLORS.textMuted}
        />
        <Text style={styles.emptyTitle}>Nenhuma cidade</Text>
        <Text style={styles.emptySubtitle}>
          Pesquise uma cidade abaixo para ver o tempo
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.card} testID="weather-card">
      <View style={styles.header}>
        <Text style={styles.cityName} testID="weather-city">
          {weather.city}
          {weather.country ? `, ${weather.country}` : ""}
        </Text>
        <MaterialCommunityIcons
          name={weather.icon}
          size={56}
          color={COLORS.primary}
          testID="weather-icon"
        />
      </View>

      <View style={styles.tempRow}>
        <Text style={styles.temp} testID="weather-temp">
          {weather.temp}°
        </Text>
        <View style={styles.tempRange}>
          <Text style={styles.tempRangeText}>↑ {weather.tempMax}°</Text>
          <Text style={styles.tempRangeText}>↓ {weather.tempMin}°</Text>
        </View>
      </View>

      <Text style={styles.condition} testID="weather-condition">
        {weather.condition.charAt(0).toUpperCase() + weather.condition.slice(1)}
      </Text>

      <View style={styles.divider} />

      <View style={styles.details}>
        <View style={styles.detailItem} testID="weather-feels-like">
          <Text style={styles.detailLabel}>Sensação</Text>
          <Text style={styles.detailValue}>{weather.feelsLike}°</Text>
        </View>
        <View style={styles.detailSeparator} />
        <View style={styles.detailItem} testID="weather-humidity">
          <Text style={styles.detailLabel}>Umidade</Text>
          <Text style={styles.detailValue}>{weather.humidity}%</Text>
        </View>
        <View style={styles.detailSeparator} />
        <View style={styles.detailItem} testID="weather-wind">
          <Text style={styles.detailLabel}>Vento</Text>
          <Text style={styles.detailValue}>{weather.windSpeed} km/h</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 4,
    padding: 16,
    marginHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  centered: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 192,
    paddingVertical: 32,
  },
  loadingText: {
    ...TEXT.bodyStrong,
    color: COLORS.textSecondary,
    marginTop: 8,
  },
  emptyTitle: {
    ...TEXT.heading,
    color: COLORS.textPrimary,
    marginTop: 16,
  },
  emptySubtitle: {
    ...TEXT.body,
    color: COLORS.textSecondary,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  cityName: {
    ...TEXT.title,
    color: COLORS.textPrimary,
    flex: 1,
    paddingRight: 8,
  },
  tempRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginTop: 8,
    gap: 8,
  },
  temp: {
    ...TEXT.display,
    color: COLORS.textPrimary,
    lineHeight: 64,
  },
  tempRange: {
    paddingBottom: 8,
    gap: 2,
  },
  tempRangeText: {
    ...TEXT.bodyStrong,
    color: COLORS.textSecondary,
  },
  condition: {
    ...TEXT.body,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 16,
  },
  details: {
    flexDirection: "row",
    alignItems: "center",
  },
  detailItem: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  detailSeparator: {
    width: 1,
    height: 32,
    backgroundColor: COLORS.border,
  },
  detailLabel: {
    ...TEXT.caption,
    color: COLORS.textSecondary,
  },
  detailValue: {
    ...TEXT.title,
    color: COLORS.textPrimary,
  },
});
