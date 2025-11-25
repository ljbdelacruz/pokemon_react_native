import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react-native';

import { PokedexListScreen } from '@/features/pokedex/screens/pokedex-list.screen';
import { PokemonListResponse } from '@/services/pokeapi/types';
import { usePokedexFilters } from '@/features/pokedex/store/use-pokedex-filters';
import { usePokedexList } from '@/features/pokedex/hooks/use-pokedex-list';

jest.mock('expo-router', () => {
  const push = jest.fn();
  return {
    useRouter: () => ({ push }),
    __pushMock: push,
  };
});

jest.mock('@/features/pokedex/hooks/use-pokedex-list', () => ({
  usePokedexList: jest.fn(),
}));

const { __pushMock: pushMock } = jest.requireMock('expo-router');
const mockedUsePokedexList = usePokedexList as jest.MockedFunction<typeof usePokedexList>;

const baseListPage = (results: { name: string; url: string }[]): PokemonListResponse => ({
  count: results.length,
  next: null,
  previous: null,
  results,
});

describe('PokedexListScreen', () => {
  afterEach(() => {
    mockedUsePokedexList.mockReset();
    pushMock.mockReset();
    usePokedexFilters.getState().resetFilters();
  });

  it('shows loading indicator while the list is pending', () => {
    mockedUsePokedexList.mockReturnValue({
      data: undefined,
      status: 'pending',
      isFetchingNextPage: false,
      hasNextPage: false,
      fetchNextPage: jest.fn(),
    });

    const { getByTestId } = render(<PokedexListScreen />);

    expect(getByTestId('pokedex-loading-indicator')).toBeTruthy();
  });

  it('renders pokemon items and navigates on selection', () => {
    mockedUsePokedexList.mockReturnValue({
      data: { pages: [baseListPage([{ name: 'bulbasaur', url: 'bulbasaur-url' }])] },
      status: 'success',
      isFetchingNextPage: false,
      hasNextPage: false,
      fetchNextPage: jest.fn(),
    });

    const { getByText } = render(<PokedexListScreen />);

    fireEvent.press(getByText('Bulbasaur'));

    expect(pushMock).toHaveBeenCalledWith('/pokemon/bulbasaur');
  });

  it('filters the list as the user types in the search input', async () => {
    mockedUsePokedexList.mockReturnValue({
      data: {
        pages: [
          baseListPage([
            { name: 'bulbasaur', url: 'bulbasaur-url' },
            { name: 'ivysaur', url: 'ivysaur-url' },
          ]),
        ],
      },
      status: 'success',
      isFetchingNextPage: false,
      hasNextPage: false,
      fetchNextPage: jest.fn(),
    });

    const { getByPlaceholderText, getByText, queryByText } = render(<PokedexListScreen />);

    expect(getByText('Bulbasaur')).toBeTruthy();
    expect(getByText('Ivysaur')).toBeTruthy();

    fireEvent.changeText(getByPlaceholderText('Search Pokémon by name'), 'ivy');

    await waitFor(() => {
      expect(queryByText('Bulbasaur')).toBeNull();
      expect(getByText('Ivysaur')).toBeTruthy();
    });
  });
});
