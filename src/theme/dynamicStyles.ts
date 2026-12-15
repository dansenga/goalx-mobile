import { StyleSheet, type ImageStyle, type TextStyle, type ViewStyle } from 'react-native';
import { getStyleRevision } from './colors';

export type ThemedStyleSheet = Record<string, ViewStyle | TextStyle | ImageStyle>;

/** Rebuilds local styles lazily after a theme switch while keeping styles static between renders. */
export function createThemedStyles<T extends ThemedStyleSheet>(factory: () => T): T {
  let revision = -1;
  let cached: T;

  return new Proxy({} as T, {
    get(_target, property) {
      const currentRevision = getStyleRevision();
      if (revision !== currentRevision) {
        cached = StyleSheet.create(factory());
        revision = currentRevision;
      }
      return cached[property as keyof T];
    },
  });
}
