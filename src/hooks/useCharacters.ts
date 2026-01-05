import { useEffect, useMemo, useState } from 'react';
import { getCharacters } from '@/services/api';
import { Character, ApiResponse, Stats } from '@/types';

/**
 * Custom hook to manage characters data, including fetching, loading, error states, and statistics.
 * This hook separates business logic from UI components, promoting reusability and maintainability.
 */
export function useCharacters() {
 
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<Stats>({ total: 0, alive: 0, dead: 0, unknown: 0 });

  /**
   * Fetches characters from the API and updates state accordingly.
   * Handles loading, success, and error scenarios.
   */
  const fetchCharacters = async () => {
    try {
      setLoading(true);
      const data: ApiResponse = await getCharacters();
      setCharacters(data.results);
      calculateStats(data.results);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unexpected error';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (list: Character[]) => {
    const alive = list.filter(c => c.status === 'Alive').length;
    const dead = list.filter(c => c.status === 'Dead').length;
    const unknown = list.filter(c => c.status === 'unknown').length;

    setStats({
      total: list.length,
      alive,
      dead,
      unknown,
    });
  };

  // Automatically fetch characters on hook mount
  useEffect(() => {
    fetchCharacters();
  }, []);

  // Return state and refetch function for component usage
  return {
    characters,
    loading,
    error,
    stats,
    refetch: fetchCharacters, // Allows manual refetch if needed
  };
}

/**
 * Custom hook to filter characters based on search query and status filter.
 * Uses useMemo for performance optimization to avoid unnecessary recalculations.
 * @param characters - Full list of characters
 * @param search -
 * @param statusFilter - 
 * @returns 
 */
export function useFilteredCharacters(characters: Character[], search: string, statusFilter: string) {
  const filteredCharacters = useMemo(() => {
    return characters.filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [characters, search, statusFilter]);

  return filteredCharacters;
}