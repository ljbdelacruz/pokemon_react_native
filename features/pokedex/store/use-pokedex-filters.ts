import { create } from 'zustand';

export type PokedexFiltersState = {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  resetFilters: () => void;
};

const defaultState = {
  searchTerm: '',
};

export const usePokedexFilters = create<PokedexFiltersState>((set) => ({
  ...defaultState,
  setSearchTerm: (term: string) => set({ searchTerm: term }),
  resetFilters: () => set(defaultState),
}));
