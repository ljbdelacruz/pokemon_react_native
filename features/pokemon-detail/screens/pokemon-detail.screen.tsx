import { ReactElement } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';
import { usePokemonDetail } from '../hooks/use-pokemon-detail';
import { PokemonTypeChip } from '../components/pokemon-type-chip';

export function PokemonDetailScreen(): ReactElement {
  const { name } = useLocalSearchParams<{ name: string }>();
  const { data, status } = usePokemonDetail(name);
  const backgroundColor = useThemeColor({ light: '#fff', dark: '#111827' }, 'background');
  const textColor = useThemeColor({}, 'text');

  if (status === 'pending') {
    return (
      <ThemedView style={styles.centered}>
        <ActivityIndicator />
      </ThemedView>
    );
  }

  if (status === 'error' || !data) {
    return (
      <ThemedView style={styles.centered}>
        <ThemedText>Unable to load Pokémon details.</ThemedText>
      </ThemedView>
    );
  }

  const artworkUri = data.sprites.other?.['official-artwork']?.front_default;

  return (
    <ScrollView style={[styles.container, { backgroundColor }]}> 
      <View style={styles.header}>
        <ThemedText type="title" style={[styles.title, { color: textColor }]}>
          {data.name.charAt(0).toUpperCase() + data.name.slice(1)}
        </ThemedText>
        <ThemedText style={[styles.subtitle, { color: textColor }]}>
          #{String(data.id).padStart(4, '0')}
        </ThemedText>
      </View>
      {artworkUri ? (
        <Image source={{ uri: artworkUri }} style={styles.artwork} resizeMode="contain" />
      ) : null}
      <View style={styles.typesRow}>
        {data.types.map((typeSlot) => (
          <PokemonTypeChip key={typeSlot.type.name} type={typeSlot.type.name} />
        ))}
      </View>
      <View style={styles.infoRow}>
        <ThemedText>Height: {(data.height / 10).toFixed(1)} m</ThemedText>
        <ThemedText>Weight: {(data.weight / 10).toFixed(1)} kg</ThemedText>
      </View>
      <View style={styles.statsSection}>
        <ThemedText type="subtitle" style={{ color: textColor }}>
          Base Stats
        </ThemedText>
        {data.stats.map((stat) => (
          <View key={stat.stat.name} style={styles.statRow}>
            <ThemedText style={styles.statName}>{stat.stat.name.toUpperCase()}</ThemedText>
            <ThemedText>{stat.base_stat}</ThemedText>
          </View>
        ))}
      </View>
      <View style={styles.abilitiesSection}>
        <ThemedText type="subtitle" style={{ color: textColor }}>
          Abilities
        </ThemedText>
        {data.abilities.map((ability) => (
          <ThemedText key={ability.ability.name}>
            {ability.ability.name} {ability.is_hidden ? '(Hidden)' : ''}
          </ThemedText>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    marginBottom: 16,
  },
  title: {
    textTransform: 'capitalize',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 18,
  },
  artwork: {
    width: '100%',
    height: 240,
  },
  typesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginVertical: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statsSection: {
    gap: 12,
    marginBottom: 24,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statName: {
    fontWeight: '600',
  },
  abilitiesSection: {
    gap: 8,
    marginBottom: 40,
  },
});
