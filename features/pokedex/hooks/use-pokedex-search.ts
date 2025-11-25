import { useCallback } from 'react';

import { usePokedexFilters } from '../store/use-pokedex-filters';

export function usePokedexSearch() {
  const searchTerm = usePokedexFilters((state) => state.searchTerm);
  const setSearchTermState = usePokedexFilters((state) => state.setSearchTerm);
  const resetFilters = usePokedexFilters((state) => state.resetFilters);

  const setSearchTerm = useCallback(
    (term: string) => {
      setSearchTermState(term);
    },
    [setSearchTermState]
  );

  return {
    searchTerm,
    setSearchTerm,
    resetFilters,
  } as const;
}
