import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";
import { TEXT } from "../constants/typography";

export const ErrorBanner = ({ error, onDismiss }) => {
  if (!error) {
    return <View style={styles.placeholder} testID="error-banner-placeholder" />;
  }

  return (
    <View style={styles.container} testID="error-banner">
      <MaterialCommunityIcons
        name="alert-circle-outline"
        size={16}
        color={COLORS.error}
        style={styles.icon}
      />
      <Text style={styles.message} testID="error-banner-text">
        {error}
      </Text>
      {onDismiss && (
        <TouchableOpacity onPress={onDismiss} testID="error-banner-dismiss">
          <MaterialCommunityIcons name="close" size={16} color={COLORS.error} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  placeholder: {
    height: 40,
    marginTop: 8,
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.errorBg,
    borderRadius: 4,
    padding: 12,
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#F5C6C6",
    minHeight: 40,
  },
  icon: {
    marginRight: 8,
  },
  message: {
    ...TEXT.bodyStrong,
    color: COLORS.error,
    flex: 1,
    lineHeight: 18,
  },
});
