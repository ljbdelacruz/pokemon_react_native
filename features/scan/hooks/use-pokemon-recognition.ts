import { useCallback, useMemo, useState } from 'react';

import {
  MockPokemonRecognitionService,
  PokemonRecognitionResult,
} from '@/features/scan/services/pokemon-recognition.service';
import { getPokemonEncyclopediaEntry, PokemonEncyclopediaEntry } from '@/data/pokemon-encyclopedia';

type RecognitionState =
  | { status: 'idle' }
  | { status: 'pending' }
  | { status: 'success'; result: PokemonRecognitionResult; entry?: PokemonEncyclopediaEntry }
  | { status: 'error'; message: string };

const recognitionService = new MockPokemonRecognitionService();

export function usePokemonRecognition() {
  const [state, setState] = useState<RecognitionState>({ status: 'idle' });

  const recognizePokemon = useCallback(async (imageUri: string) => {
    setState({ status: 'pending' });
    try {
      const result = await recognitionService.identifyPokemonFromImage(imageUri);
      const entry = getPokemonEncyclopediaEntry(result.pokemonName);
      setState({ status: 'success', result, entry });
    } catch (error) {
      console.error('recognizePokemon', error);
      setState({
        status: 'error',
        message: 'We were unable to identify this photo. Please try again.',
      });
    }
  }, []);

  const reset = useCallback(() => {
    setState({ status: 'idle' });
  }, []);

  const value = useMemo(
    () => ({
      state,
      recognizePokemon,
      reset,
    }),
    [state, recognizePokemon, reset]
  );

  return value;
}
