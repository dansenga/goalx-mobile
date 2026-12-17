import { initializeApp } from 'firebase/app';
import { initializeAuth } from 'firebase/auth';
import { getFunctions } from 'firebase/functions';
// @firebase/auth exposes this API in its React Native entry, but its shared type entry omits it.
// @ts-expect-error Provided by the React Native export selected by Metro.
import { getReactNativePersistence } from '@firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { firebaseConfig } from './firebaseConfig';

const app = initializeApp(firebaseConfig);

// Initialize Auth with AsyncStorage persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

const functions = getFunctions(
  app,
  process.env.EXPO_PUBLIC_FIREBASE_FUNCTIONS_REGION || 'us-central1'
);

export { app, auth, firebaseConfig, functions };
