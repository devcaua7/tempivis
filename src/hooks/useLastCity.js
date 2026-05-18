import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@tempivis:last_city';

export const useLastCity = () => {
  const [lastCity, setLastCity] = useState(null);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) setLastCity(JSON.parse(raw));
      })
      .catch(() => {});
  }, []);

  const saveLastCity = useCallback(async (cityData) => {
    setLastCity(cityData);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(cityData));
    } catch {}
  }, []);

  const clearLastCity = useCallback(async () => {
    setLastCity(null);
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch {}
  }, []);

  return { lastCity, saveLastCity, clearLastCity };
};
