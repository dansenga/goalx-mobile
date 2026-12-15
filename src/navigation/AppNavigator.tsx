import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors } from '../theme';
import type { ColorScheme } from '../theme/colors';
import type { RootStackParamList } from './types';
import BottomTabNavigator from './BottomTabNavigator';
import OnboardingScreen from '../screens/OnboardingScreen';
import { restoreSession, signOut, type FirebaseSession } from '../auth/firebaseAuth';
import { AuthProvider } from '../auth/AuthContext';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator({ colorScheme }: { colorScheme: ColorScheme }) {
  const [session, setSession] = useState<FirebaseSession | null | undefined>(undefined);

  useEffect(() => {
    restoreSession().then(setSession).catch(() => setSession(null));
  }, []);

  return (
    <NavigationContainer
      theme={{
        dark: colorScheme === 'dark',
        colors: {
          primary: colors.accent.primary,
          background: colors.bg.primary,
          card: colors.bg.secondary,
          text: colors.text.primary,
          border: colors.surface.border,
          notification: colors.accent.danger,
        },
        fonts: {
          regular: { fontFamily: 'Inter_400Regular', fontWeight: '400' as const },
          medium: { fontFamily: 'Inter_600SemiBold', fontWeight: '600' as const },
          bold: { fontFamily: 'Inter_700Bold', fontWeight: '700' as const },
          heavy: { fontFamily: 'Inter_700Bold', fontWeight: '700' as const },
        },
      }}
    >
      {session === undefined ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg.primary }}>
          <ActivityIndicator color={colors.accent.primary} />
        </View>
      ) : session ? (
        <AuthProvider value={{ session, signOut: async () => { await signOut(); setSession(null); } }}>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Main" component={BottomTabNavigator} />
          </Stack.Navigator>
        </AuthProvider>
      ) : (
        <OnboardingScreen
          onAuthenticated={setSession}
          onTestMode={() => setSession({ localId: 'local-test-session', email: 'Mode test', idToken: '', refreshToken: '', expiresAt: 0, isTestMode: true })}
        />
      )}
    </NavigationContainer>
  );
}
