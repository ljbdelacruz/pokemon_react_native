import { useInfiniteQuery } from '@tanstack/react-query';

import { pokeApiFetch } from '@/services/pokeapi/client';
import { PokemonListResponse } from '@/services/pokeapi/types';

export const POKEDEX_PAGE_SIZE = 30;
export const POKEDEX_LIST_QUERY_KEY = ['pokedex', 'pokemon-list'] as const;

async function fetchPokemonList({ pageParam = 0 }: { pageParam?: number }) {
  const offset = pageParam * POKEDEX_PAGE_SIZE;
  return pokeApiFetch<PokemonListResponse>(`/pokemon?offset=${offset}&limit=${POKEDEX_PAGE_SIZE}`);
}

export function usePokedexList() {
  return useInfiniteQuery({
    queryKey: POKEDEX_LIST_QUERY_KEY,
    queryFn: fetchPokemonList,
    initialPageParam: 0,
    getNextPageParam: (lastPage, _, lastPageParam) =>
      lastPage.next ? lastPageParam + 1 : undefined,
  });
}
