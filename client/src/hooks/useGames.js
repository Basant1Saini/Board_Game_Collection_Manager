import { useState, useEffect, useCallback, useRef } from 'react';
import { getGames } from '../services/gameService.js';

const useGames = (filters = {}) => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const filtersRef = useRef(filters);
  filtersRef.current = filters;

  const fetchGames = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await getGames(filtersRef.current);
      setGames(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load games');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGames();
  }, [fetchGames, JSON.stringify(filters)]); // eslint-disable-line react-hooks/exhaustive-deps

  return { games, loading, error, refetch: fetchGames };
};

export default useGames;
