import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFunctions } from 'firebase/functions';
import { firebaseConfig } from './firebaseConfig';

// Browser sign-in uses Firebase's web persistence and hosted OAuth handler.
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const functions = getFunctions(
  app,
  process.env.EXPO_PUBLIC_FIREBASE_FUNCTIONS_REGION || 'us-central1'
);

export { app, auth, firebaseConfig, functions };
