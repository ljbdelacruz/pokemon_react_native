import { CameraView, useCameraPermissions } from 'expo-camera';
import { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';
import { usePokemonRecognition } from '@/features/scan/hooks/use-pokemon-recognition';

export function ScanScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView | null>(null);
  const [capturedUri, setCapturedUri] = useState<string | null>(null);
  const { state, recognizePokemon, reset } = usePokemonRecognition();
  const buttonBackground = useThemeColor({ light: '#2563eb', dark: '#1d4ed8' }, 'tint');
  const buttonTextColor = useThemeColor({ light: '#ffffff', dark: '#ffffff' }, 'text');

  const handleRequestPermission = useCallback(() => {
    requestPermission();
  }, [requestPermission]);

  const handleCapture = useCallback(async () => {
    if (!cameraRef.current) {
      return;
    }
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.7 });
      if (photo?.uri) {
        setCapturedUri(photo.uri);
        recognizePokemon(photo.uri);
      }
    } catch (error) {
      console.error('handleCapture', error);
    }
  }, [recognizePokemon]);

  const handleScanAgain = useCallback(() => {
    setCapturedUri(null);
    reset();
  }, [reset]);

  if (!permission) {
    return (
      <ThemedView style={styles.centered}>
        <ActivityIndicator />
      </ThemedView>
    );
  }

  if (!permission.granted) {
    return (
      <ThemedView style={styles.centered}>
        <ThemedText type="title" style={styles.permissionTitle}>
          Camera access needed
        </ThemedText>
        <ThemedText style={styles.permissionText}>
          Allow camera usage so we can scan the animal and find the closest Pokémon match.
        </ThemedText>
        <Pressable style={[styles.button, { backgroundColor: buttonBackground }]} onPress={handleRequestPermission}>
          <Text style={[styles.buttonText, { color: buttonTextColor }]}>Enable camera</Text>
        </Pressable>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <View style={styles.cameraContainer}>
        {capturedUri ? (
          <Image source={{ uri: capturedUri }} style={styles.preview} />
        ) : (
          <CameraView ref={cameraRef} style={styles.camera} facing="back" />
        )}
      </View>

      <View style={styles.actionContainer}>
        {state.status === 'pending' ? (
          <ActivityIndicator />
        ) : (
          <Pressable style={[styles.button, { backgroundColor: buttonBackground }]} onPress={capturedUri ? handleScanAgain : handleCapture}>
            <Text style={[styles.buttonText, { color: buttonTextColor }]}>
              {capturedUri ? 'Scan again' : 'Capture'}
            </Text>
          </Pressable>
        )}
      </View>

      {state.status === 'success' && (
        <View style={styles.resultContainer}>
          <ThemedText type="title" style={styles.resultTitle}>
            {state.entry?.name ?? state.result.pokemonName}
          </ThemedText>
          {state.entry && (
            <>
              <ThemedText style={styles.resultSubTitle}>
                Types: {state.entry.types.join(', ')}
              </ThemedText>
              <ThemedText style={styles.resultDescription}>{state.entry.summary}</ThemedText>
              <ThemedText style={styles.resultHint}>
                Inspired by: {state.entry.realWorldInspiration}
              </ThemedText>
            </>
          )}
        </View>
      )}

      {state.status === 'error' && (
        <View style={styles.resultContainer}>
          <ThemedText type="subtitle">{state.message}</ThemedText>
          <Pressable style={[styles.button, { backgroundColor: buttonBackground }]} onPress={handleScanAgain}>
            <Text style={[styles.buttonText, { color: buttonTextColor }]}>Try again</Text>
          </Pressable>
        </View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 16,
  },
  cameraContainer: {
    flex: 1,
    borderRadius: 24,
    overflow: 'hidden',
  },
  camera: {
    flex: 1,
  },
  preview: {
    flex: 1,
    resizeMode: 'cover',
  },
  actionContainer: {
    alignItems: 'center',
  },
  button: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 999,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    gap: 12,
  },
  permissionTitle: {
    textAlign: 'center',
  },
  permissionText: {
    textAlign: 'center',
  },
  resultContainer: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.08)',
    gap: 8,
  },
  resultTitle: {
    textTransform: 'capitalize',
  },
  resultSubTitle: {
    fontWeight: '600',
  },
  resultDescription: {
    lineHeight: 20,
  },
  resultHint: {
    fontStyle: 'italic',
  },
});
