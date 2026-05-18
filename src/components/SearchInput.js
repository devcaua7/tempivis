import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";
import { TEXT } from "../constants/typography";
import { ErrorBanner } from "./ErrorBanner";
import { useGeoSearch } from "../hooks/useGeoSearch";

export const SearchInput = ({
  onSearchByQuery,
  onSelectSuggestion,
  loading,
  error,
  onClearError,
}) => {
  const [inputValue, setInputValue] = useState("");
  const [geoQuery, setGeoQuery] = useState("");

  const { suggestions, loadingSuggestions, clearSuggestions } =
    useGeoSearch(geoQuery);

  const handleChangeText = useCallback(
    (val) => {
      setInputValue(val);
      setGeoQuery(val);
      if (error) onClearError();
    },
    [error, onClearError],
  );

  const handleManualSearch = useCallback(() => {
    if (!inputValue.trim() || loading) return;
    setGeoQuery("");
    clearSuggestions();
    onSearchByQuery(inputValue.trim());
  }, [inputValue, loading, onSearchByQuery, clearSuggestions]);

  const handleSelectSuggestion = useCallback(
    (suggestion) => {
      setInputValue(suggestion.displayName);
      setGeoQuery("");
      clearSuggestions();
      onSelectSuggestion(suggestion);
    },
    [clearSuggestions, onSelectSuggestion],
  );

  const showSuggestions = suggestions.length > 0 && !loading;

  return (
    <View style={styles.container} testID="search-container">
      <View style={styles.warningBox}>
        <MaterialCommunityIcons
          name="information-outline"
          size={14}
          color={COLORS.warningText}
        />
        <Text style={styles.warningText}>
          Ao selecionar uma nova cidade, ela ficará como cidade principal no
          card acima.
        </Text>
      </View>

      <View style={styles.inputWrapper}>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={inputValue}
            onChangeText={handleChangeText}
            placeholder="Cidade, estado (EUA), país..."
            placeholderTextColor={COLORS.textMuted}
            returnKeyType="search"
            onSubmitEditing={handleManualSearch}
            editable={!loading}
            autoCorrect={false}
            testID="search-input"
          />
          {loadingSuggestions && (
            <ActivityIndicator
              size="small"
              color={COLORS.primary}
              style={styles.inputSpinner}
              testID="suggestions-loading"
            />
          )}
        </View>

        {showSuggestions && (
          <FlatList
            style={styles.suggestionsBox}
            data={suggestions}
            keyExtractor={(item) => item.key}
            keyboardShouldPersistTaps="handled"
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.suggestionItem}
                onPress={() => handleSelectSuggestion(item)}
                testID={`suggestion-${item.key}`}
              >
                <MaterialCommunityIcons
                  name="map-marker-outline"
                  size={14}
                  color={COLORS.textSecondary}
                />
                <View style={styles.suggestionText}>
                  <Text style={styles.suggestionName}>{item.name}</Text>
                  {(item.state || item.country) && (
                    <Text style={styles.suggestionSub}>
                      {[item.state, item.country].filter(Boolean).join(", ")}
                    </Text>
                  )}
                </View>
              </TouchableOpacity>
            )}
            testID="suggestions-list"
          />
        )}
      </View>

      <TouchableOpacity
        style={[
          styles.button,
          (loading || !inputValue.trim()) && styles.buttonDisabled,
        ]}
        onPress={handleManualSearch}
        disabled={loading || !inputValue.trim()}
        testID="search-button"
      >
        {loading ? (
          <ActivityIndicator size="small" color={COLORS.textPrimary} />
        ) : (
          <>
            <MaterialCommunityIcons
              name="refresh"
              size={16}
              color={COLORS.textPrimary}
            />
            <Text style={styles.buttonText}>Atualizar</Text>
          </>
        )}
      </TouchableOpacity>

      <ErrorBanner error={error} onDismiss={onClearError} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    gap: 8,
  },
  warningBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: COLORS.warningBg,
    borderRadius: 4,
    padding: 8,
    gap: 8,
    borderWidth: 1,
    borderColor: "#FFE082",
  },
  warningText: {
    ...TEXT.caption,
    color: COLORS.warningText,
    flex: 1,
    lineHeight: 16,
  },
  inputWrapper: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    borderRadius: 4,
    overflow: "hidden",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.cardBg,
  },
  input: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    ...TEXT.body,
    color: COLORS.textPrimary,
  },
  inputSpinner: {
    marginRight: 12,
  },
  suggestionsBox: {
    backgroundColor: COLORS.cardBg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    maxHeight: 224,
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: 8,
  },
  suggestionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  suggestionText: {
    flex: 1,
    gap: 2,
  },
  suggestionName: {
    ...TEXT.bodyStrong,
    color: COLORS.textPrimary,
  },
  suggestionSub: {
    ...TEXT.caption,
    color: COLORS.textSecondary,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.buttonBg,
    borderRadius: 4,
    paddingVertical: 14,
    gap: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    ...TEXT.title,
    color: COLORS.buttonText,
  },
});
