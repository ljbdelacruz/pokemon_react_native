import { ReactElement, useCallback } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, TextInput } from 'react-native';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';
import { usePokedexList } from '../hooks/use-pokedex-list';
import { usePokedexListItems } from '../hooks/use-pokedex-list-items';
import { PokemonListItem } from '../components/pokemon-list-item';
import { usePokedexSearch } from '../hooks/use-pokedex-search';

export function PokedexListScreen(): ReactElement {
  const { data, isFetchingNextPage, fetchNextPage, hasNextPage, status } = usePokedexList();
  const items = usePokedexListItems(data?.pages);
  const { searchTerm, setSearchTerm } = usePokedexSearch();
  const searchInputBackground = useThemeColor({ light: '#f3f4f6', dark: '#1f2937' }, 'background');
  const searchInputTextColor = useThemeColor({}, 'text');
  const searchPlaceholderColor = useThemeColor({ light: '#9ca3af', dark: '#6b7280' }, 'icon');
  const router = useRouter();

  const handleEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const handleSelectPokemon = useCallback(
    (pokemonName: string) => {
      router.push(`/pokemon/${pokemonName}`);
    },
    [router]
  );

  if (status === 'error') {
    return (
      <ThemedView style={styles.centered}>
        <ThemedText>Something went wrong loading Pokémon.</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={({ name }) => name}
        renderItem={({ item }) => (
          <PokemonListItem
            name={item.name}
            index={item.index}
            onPress={handleSelectPokemon}
          />
        )}
        onEndReachedThreshold={0.5}
        onEndReached={handleEndReached}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <ThemedView style={styles.searchContainer}>
            <TextInput
              accessibilityLabel="Search Pokémon"
              placeholder="Search Pokémon by name"
              value={searchTerm}
              onChangeText={setSearchTerm}
              style={[
                styles.searchInput,
                { backgroundColor: searchInputBackground, color: searchInputTextColor },
              ]}
              placeholderTextColor={searchPlaceholderColor}
              autoCapitalize="none"
              autoCorrect={false}
              clearButtonMode="while-editing"
            />
          </ThemedView>
        }
        ListFooterComponent={
          isFetchingNextPage ? <ActivityIndicator style={styles.loadingIndicator} /> : null
        }
        ListEmptyComponent={
          status === 'pending' ? (
            <ActivityIndicator
              testID="pokedex-loading-indicator"
              style={styles.loadingIndicator}
            />
          ) : (
            <ThemedView style={styles.centered}>
              <ThemedText>No Pokémon found.</ThemedText>
            </ThemedView>
          )
        }
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  searchInput: {
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingIndicator: {
    padding: 16,
  },
});
