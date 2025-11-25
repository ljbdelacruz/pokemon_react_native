export type PokemonRecognitionResult = {
  pokemonName: string;
  confidence: number;
};

export interface PokemonRecognitionService {
  identifyPokemonFromImage(imageUri: string): Promise<PokemonRecognitionResult>;
}

export class MockPokemonRecognitionService implements PokemonRecognitionService {
  async identifyPokemonFromImage(imageUri: string): Promise<PokemonRecognitionResult> {
    // TODO: Replace with actual ML-based implementation once API is available.
    const hash = this.hashString(imageUri);
    const mockedPokemon = this.mapHashToPokemon(hash);

    return {
      pokemonName: mockedPokemon,
      confidence: 0.65,
    };
  }

  private hashString(value: string): number {
    let hash = 0;
    for (let i = 0; i < value.length; i += 1) {
      const chr = value.charCodeAt(i);
      hash = (hash << 5) - hash + chr;
      hash |= 0; // Convert to 32bit integer
    }
    return Math.abs(hash);
  }

  private mapHashToPokemon(hash: number): string {
    const candidates = ['pikachu', 'bulbasaur', 'charmander', 'squirtle'];
    return candidates[hash % candidates.length];
  }
}
