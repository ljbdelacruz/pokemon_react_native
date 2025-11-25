import { useMemo } from 'react';

import { PokemonListResponse } from '@/services/pokeapi/types';
import { POKEDEX_PAGE_SIZE } from './use-pokedex-list';
import { usePokedexFilters } from '../store/use-pokedex-filters';

type PokemonListItem = {
  name: string;
  index: number;
};

export function usePokedexListItems(pages: PokemonListResponse[] | undefined): PokemonListItem[] {
  const searchTerm = usePokedexFilters((state) => state.searchTerm);

  return useMemo(() => {
    if (!pages?.length) {
      return [];
    }

    const normalizedSearch = searchTerm.trim().toLowerCase();

    return pages
      .flatMap((page, pageIndex) =>
        page.results.map((pokemon, itemIndex) => ({
          name: pokemon.name,
          index: pageIndex * POKEDEX_PAGE_SIZE + itemIndex,
        }))
      )
      .filter((item) =>
        normalizedSearch ? item.name.toLowerCase().includes(normalizedSearch) : true
      );
  }, [pages, searchTerm]);
}
