import { useState, useEffect, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "@tempivis:current_city_name";

export const useCurrentCity = () => {
  const [storedName, setStoredName] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((val) => {
        if (val) setStoredName(val);
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  const persist = useCallback(async (name) => {
    setStoredName(name);
    try {
      await AsyncStorage.setItem(KEY, name);
    } catch {}
  }, []);

  return { storedName, ready, persist };
};
