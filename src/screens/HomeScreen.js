import React, { useCallback, useEffect, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";
import { TEXT } from "../constants/typography";
import { useWeather } from "../hooks/useWeather";
import { useLastCity } from "../hooks/useLastCity";
import { useCurrentCity } from "../hooks/useCurrentCity";
import { WeatherCard } from "../components/WeatherCard";
import { LastCityCard } from "../components/LastCityCard";
import { SearchInput } from "../components/SearchInput";

export const HomeScreen = () => {
  const { weather, loading, error, searchByQuery, searchByCoords, clearError } =
    useWeather();
  const { lastCity, saveLastCity } = useLastCity();
  const { storedName, ready, persist: persistCurrentCity } = useCurrentCity();

  const [currentSearchName, setCurrentSearchName] = React.useState(null);
  const initializedRef = useRef(false);

  useEffect(() => {
    if (!ready || initializedRef.current) return;
    initializedRef.current = true;
    if (storedName) {
      searchByQuery(storedName);
      setCurrentSearchName(storedName);
    }
  }, [ready, storedName, searchByQuery]);

  const saveCurrent = useCallback(() => {
    if (weather) saveLastCity({ ...weather, city: currentSearchName ?? weather.city });
  }, [weather, currentSearchName, saveLastCity]);

  const handleSearchByQuery = useCallback(
    async (query) => {
      saveCurrent();
      const result = await searchByQuery(query);
      if (result) {
        setCurrentSearchName(query);
        persistCurrentCity(query);
      }
    },
    [searchByQuery, saveCurrent, persistCurrentCity],
  );

  const handleSelectSuggestion = useCallback(
    async (suggestion) => {
      saveCurrent();
      const result = await searchByCoords(suggestion.lat, suggestion.lon);
      if (result) {
        setCurrentSearchName(suggestion.displayName);
        persistCurrentCity(suggestion.displayName);
      }
    },
    [searchByCoords, saveCurrent, persistCurrentCity],
  );

  const handleSelectLastCity = useCallback(async () => {
    if (!lastCity) return;
    saveCurrent();
    await searchByQuery(lastCity.city);
    setCurrentSearchName(lastCity.city);
    persistCurrentCity(lastCity.city);
  }, [lastCity, searchByQuery, saveCurrent, persistCurrentCity]);

  return (
    <SafeAreaView style={styles.safe} testID="home-screen">
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.primary} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        testID="home-scroll"
      >
        <View style={styles.titleRow}>
          <MaterialCommunityIcons
            name="weather-partly-cloudy"
            size={32}
            color={COLORS.coolWhite}
          />
          <View>
            <Text style={styles.appTitle}>Tempivis</Text>
            <Text style={styles.appSubtitle}>Previsão do tempo</Text>
          </View>
        </View>

        <WeatherCard weather={weather} loading={loading} />

        {lastCity && (
          <LastCityCard city={lastCity} onSelect={handleSelectLastCity} />
        )}

        <SearchInput
          onSearchByQuery={handleSearchByQuery}
          onSelectSuggestion={handleSelectSuggestion}
          loading={loading}
          error={error}
          onClearError={clearError}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingTop: 24,
    paddingBottom: 48,
    paddingHorizontal: 0,
    gap: 8,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  appTitle: {
    ...TEXT.heading,
    color: COLORS.coolWhite,
  },
  appSubtitle: {
    ...TEXT.caption,
    color: COLORS.coolWhite,
    opacity: 0.75,
  },
});
