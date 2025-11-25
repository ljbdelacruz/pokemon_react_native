import { memo, ReactElement } from 'react';
import { StyleSheet, Text } from 'react-native';

export type PokemonTypeChipProps = {
  type: string;
};

function PokemonTypeChipComponent({ type }: PokemonTypeChipProps): ReactElement {
  return <Text style={styles.chip}>{type.toUpperCase()}</Text>;
}

export const PokemonTypeChip = memo(PokemonTypeChipComponent);

const styles = StyleSheet.create({
  chip: {
    textTransform: 'uppercase',
    backgroundColor: '#2563eb',
    color: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: '600',
  },
});
