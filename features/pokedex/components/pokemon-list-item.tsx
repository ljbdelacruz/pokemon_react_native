import { memo, ReactElement, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export type PokemonListItemProps = {
  name: string;
  index: number;
  onPress?: (pokemonName: string) => void;
};

function PokemonListItemComponent({ name, index, onPress }: PokemonListItemProps): ReactElement {
  const formattedIndex = useMemo(() => `#${String(index + 1).padStart(4, '0')}`, [index]);
  const capitalizedName = useMemo(
    () => name.charAt(0).toUpperCase() + name.slice(1),
    [name]
  );

  return (
    <Pressable accessibilityRole="button" onPress={() => onPress?.(name)}>
      <ThemedView style={styles.container}>
        <View style={styles.meta}>
          <ThemedText type="subtitle">{formattedIndex}</ThemedText>
          <ThemedText>{capitalizedName}</ThemedText>
        </View>
      </ThemedView>
    </Pressable>
  );
}

export const PokemonListItem = memo(PokemonListItemComponent);

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#d4d4d4',
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
