import { useState, useEffect, useCallback } from 'react';
import { fetchCitySuggestions } from '../services/weatherService';
import { useDebounce } from './useDebounce';

export const useGeoSearch = (query) => {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const debouncedQuery = useDebounce(query, 350);

  useEffect(() => {
    if (!debouncedQuery?.trim() || debouncedQuery.trim().length < 2) {
      setSuggestions([]);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    fetchCitySuggestions(debouncedQuery)
      .then((results) => {
        if (!cancelled) setSuggestions(results);
      })
      .catch(() => {
        if (!cancelled) setSuggestions([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  const clearSuggestions = useCallback(() => setSuggestions([]), []);

  return { suggestions, loadingSuggestions: loading, clearSuggestions };
};
