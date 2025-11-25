import { useQuery } from '@tanstack/react-query';

import { pokeApiFetch } from '@/services/pokeapi/client';
import { PokemonDetailResponse } from '@/services/pokeapi/types';

export const pokemonDetailQueryKey = (pokemonName: string) =>
  ['pokemon', 'detail', pokemonName.toLowerCase()] as const;

async function fetchPokemonDetail(name: string) {
  return pokeApiFetch<PokemonDetailResponse>(`/pokemon/${name.toLowerCase()}`);
}

export function usePokemonDetail(pokemonName: string | undefined) {
  return useQuery({
    queryKey: pokemonDetailQueryKey(pokemonName ?? ''),
    queryFn: () => fetchPokemonDetail(pokemonName ?? ''),
    enabled: Boolean(pokemonName),
  });
}
