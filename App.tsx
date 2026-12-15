import { createThemedStyles, type ThemedStyleSheet } from './src/theme/dynamicStyles';
import React, { useCallback, useEffect, useState, useRef } from 'react';
import { View, StyleSheet, useColorScheme } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import {
  useFonts,
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';
import { useAppStore, waitForStoreHydration } from './src/store/useAppStore';
import { colors, setColorScheme } from './src/theme/colors';
import FloatingXP from './src/components/ui/FloatingXP';
import BadgeUnlockedToast from './src/components/ui/BadgeUnlockedToast';
import LevelUpModal from './src/components/layout/LevelUpModal';
import { LocalizationProvider } from './src/i18n';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);
  const hasInitialized = useRef(false);
  const themeMode = useAppStore((state) => state.themeMode);
  const language = useAppStore((state) => state.language);
  const systemScheme = useColorScheme();
  const resolvedScheme = themeMode === 'system' ? (systemScheme || 'dark') : themeMode;
  setColorScheme(resolvedScheme);


  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    async function prepare() {
      try {
        // Only run once
        if (hasInitialized.current) return;
        hasInitialized.current = true;

        // Let SQLite restore the previous session before seeding defaults.
        await waitForStoreHydration();
        const store = useAppStore.getState();
        store.seedData();
        store.updateStreak();
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
      }
    }
    prepare();
  }, []); // Empty dependency array - only run once

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady && fontsLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [appIsReady, fontsLoaded]);

  if (!appIsReady || !fontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={styles.root} onLayout={onLayoutRootView}>
      <View style={styles.root}>
        <StatusBar style={resolvedScheme === 'dark' ? 'light' : 'dark'} />
        <LocalizationProvider language={language}>
          <AppNavigator colorScheme={resolvedScheme} />
          <FloatingXP />
          <BadgeUnlockedToast />
          <LevelUpModal />
        </LocalizationProvider>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = createThemedStyles(() => ({
  root: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
} satisfies ThemedStyleSheet));
