import { useState, useCallback } from 'react';
import {
  fetchWeatherByQuery,
  fetchWeatherByCoords,
  parseWeatherData,
} from '../services/weatherService';

export const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const _fetch = useCallback(async (fetchFn) => {
    setLoading(true);
    setError(null);
    try {
      const raw = await fetchFn();
      const parsed = parseWeatherData(raw);
      setWeather(parsed);
      return parsed;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const searchByQuery = useCallback(
    (query) => {
      if (!query?.trim()) return Promise.resolve(null);
      return _fetch(() => fetchWeatherByQuery(query.trim()));
    },
    [_fetch],
  );

  const searchByCoords = useCallback(
    (lat, lon) => _fetch(() => fetchWeatherByCoords(lat, lon)),
    [_fetch],
  );

  const clearError = useCallback(() => setError(null), []);

  const clearWeather = useCallback(() => {
    setWeather(null);
    setError(null);
  }, []);

  return { weather, loading, error, searchByQuery, searchByCoords, clearError, clearWeather };
};
