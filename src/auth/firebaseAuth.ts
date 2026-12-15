import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User,
  updateProfile,
  GoogleAuthProvider,
  GithubAuthProvider,
  signInWithCredential,
  signInWithPopup,
} from 'firebase/auth';
import { httpsCallable } from 'firebase/functions';
import { app, auth, firebaseConfig, functions } from '../config/firebase';

// Complete the auth session for web browser
WebBrowser.maybeCompleteAuthSession();

// Auth is already initialized in config/firebase.ts with persistence
// const auth = getAuth(app); // Not needed, imported from config

const SESSION_KEY = 'goalx-firebase-session';

// OAuth Client IDs from environment
const GOOGLE_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID || '';
const GITHUB_MOBILE_CLIENT_ID = process.env.EXPO_PUBLIC_GITHUB_MOBILE_CLIENT_ID || '';
const firebaseHostingOrigin = firebaseConfig.authDomain
  ? `https://${firebaseConfig.authDomain}`
  : '';
const GOOGLE_REDIRECT_URI =
  process.env.EXPO_PUBLIC_GOOGLE_REDIRECT_URI ||
  (firebaseHostingOrigin ? `${firebaseHostingOrigin}/oauth/google.html` : '');
const GITHUB_REDIRECT_URI =
  process.env.EXPO_PUBLIC_GITHUB_REDIRECT_URI ||
  (firebaseHostingOrigin ? `${firebaseHostingOrigin}/oauth/github.html` : '');

export type FirebaseSession = {
  localId: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  idToken: string;
  refreshToken: string;
  expiresAt: number;
  isTestMode?: boolean;
};

// Session management
async function saveSession(user: User, idToken: string): Promise<FirebaseSession> {
  const session: FirebaseSession = {
    localId: user.uid,
    email: user.email || '',
    displayName: user.displayName || undefined,
    photoURL: user.photoURL || undefined,
    idToken,
    refreshToken: user.refreshToken,
    expiresAt: Date.now() + 3600 * 1000,
  };
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

async function clearSession() {
  await AsyncStorage.removeItem(SESSION_KEY);
}

// Error messages
function getFriendlyError(code: string): string {
  const messages: Record<string, string> = {
    'auth/email-already-in-use': 'Un compte utilise déjà cette adresse e-mail.',
    'auth/invalid-email': 'Cette adresse e-mail n\'est pas valide.',
    'auth/invalid-credential': 'Adresse e-mail ou mot de passe incorrect.',
    'auth/wrong-password': 'Le mot de passe est incorrect.',
    'auth/user-disabled': 'Ce compte a été désactivé.',
    'auth/weak-password': 'Choisissez un mot de passe d\'au moins 6 caractères.',
    'auth/too-many-requests': 'Trop de tentatives. Réessayez un peu plus tard.',
    'auth/operation-not-allowed': 'Cette méthode de connexion n\'est pas activée.',
    'auth/user-not-found': 'Aucun compte trouvé avec cette adresse e-mail.',
    'auth/missing-password': 'Veuillez entrer un mot de passe.',
    'auth/missing-email': 'Veuillez entrer une adresse e-mail.',
    'auth/popup-closed-by-user': 'La fenêtre de connexion a été fermée.',
    'auth/popup-blocked': 'La fenêtre popup a été bloquée par le navigateur.',
    'auth/unauthorized-domain': 'Ce domaine n\'est pas autorisé pour l\'authentification.',
    'auth/invalid-oauth-state': 'Erreur d\'authentification OAuth. Réessayez.',
    'auth/account-exists-with-different-credential': 'Un compte existe déjà avec cet email. Essayez une autre méthode de connexion.',
  };
  return messages[code] ?? 'Une erreur est survenue. Vérifiez votre connexion et réessayez.';
}

// Sign up with email and password
export async function signUpWithEmail(email: string, password: string, displayName?: string): Promise<FirebaseSession> {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
    const user = userCredential.user;

    if (displayName) {
      await updateProfile(user, { displayName });
    }

    const idToken = await user.getIdToken();
    return saveSession(user, idToken);
  } catch (error: any) {
    throw new Error(getFriendlyError(error.code));
  }
}

// Sign in with email and password
export async function signInWithEmail(email: string, password: string): Promise<FirebaseSession> {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email.trim(), password);
    const user = userCredential.user;
    const idToken = await user.getIdToken();
    return saveSession(user, idToken);
  } catch (error: any) {
    throw new Error(getFriendlyError(error.code));
  }
}

// Sign in with Google - Web version using popup
async function signInWithGoogleWeb(): Promise<FirebaseSession> {
  const provider = new GoogleAuthProvider();
  provider.addScope('email');
  provider.addScope('profile');

  const result = await signInWithPopup(auth, provider);
  return saveSession(result.user, await result.user.getIdToken());
}

// Sign in with Google - Mobile version using expo-auth-session
async function signInWithGoogleMobile(): Promise<FirebaseSession> {
  if (!GOOGLE_CLIENT_ID) {
    throw new Error('Le client ID Google est manquant dans la configuration.');
  }
  if (!GOOGLE_REDIRECT_URI) {
    throw new Error('Configurez le domaine Firebase Auth et son callback Google avant la connexion.');
  }

  const redirectUri = GOOGLE_REDIRECT_URI;

  const config = {
    clientId: GOOGLE_CLIENT_ID,
    scopes: ['openid', 'email', 'profile'],
    redirectUri,
    responseType: AuthSession.ResponseType.Code,
    usePKCE: true,
  };

  const discovery = {
    authorizationEndpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
  };

  const authRequest = new AuthSession.AuthRequest(config);
  const result = await authRequest.promptAsync(discovery);

  if (result.type === 'success' && result.params.code) {
    const exchangeCode = httpsCallable<
      { code: string; redirectUri: string; codeVerifier: string },
      { id_token: string; access_token?: string }
    >(functions, 'exchangeGoogleOAuthCode');
    const { data: tokenResult } = await exchangeCode({
      code: result.params.code,
      redirectUri,
      codeVerifier: authRequest.codeVerifier || '',
    });

    if (tokenResult.id_token) {
      const credential = GoogleAuthProvider.credential(
        tokenResult.id_token,
        tokenResult.access_token
      );
      const userCredential = await signInWithCredential(auth, credential);
      return saveSession(userCredential.user, await userCredential.user.getIdToken());
    }

    throw new Error('Impossible d\'obtenir le token d\'authentification Google.');
  }

  if (result.type === 'cancel') {
    throw new Error('Connexion annulée.');
  }

  if (result.type === 'error') {
    throw new Error(result.error?.message || 'Erreur de connexion Google.');
  }

  throw new Error('Erreur de connexion Google.');
}

// Main Google Sign-in function
export async function signInWithGoogle(): Promise<FirebaseSession> {
  try {
    // Use popup for web, auth-session for mobile
    if (Platform.OS === 'web') {
      return await signInWithGoogleWeb();
    }
    return await signInWithGoogleMobile();
  } catch (error: any) {
    console.error('Google sign-in error:', error);
    if (typeof error.code === 'string' && error.code.startsWith('auth/')) {
      throw new Error(getFriendlyError(error.code));
    }
    throw error;
  }
}

// Sign in with GitHub - Web version using popup
async function signInWithGitHubWeb(): Promise<FirebaseSession> {
  const provider = new GithubAuthProvider();
  provider.addScope('user:email');
  provider.addScope('read:user');

  const result = await signInWithPopup(auth, provider);
  return saveSession(result.user, await result.user.getIdToken());
}

// Sign in with GitHub - Mobile version using expo-auth-session
async function signInWithGitHubMobile(): Promise<FirebaseSession> {
  if (!GITHUB_MOBILE_CLIENT_ID) {
    throw new Error('Le client ID GitHub mobile est manquant dans la configuration.');
  }
  if (!GITHUB_REDIRECT_URI) {
    throw new Error('Configurez le domaine Firebase Auth et son callback GitHub avant la connexion.');
  }

  const redirectUri = GITHUB_REDIRECT_URI;

  const config = {
    clientId: GITHUB_MOBILE_CLIENT_ID,
    scopes: ['read:user', 'user:email'],
    redirectUri,
    responseType: AuthSession.ResponseType.Code,
    usePKCE: true,
  };

  const discovery = {
    authorizationEndpoint: 'https://github.com/login/oauth/authorize',
  };

  const authRequest = new AuthSession.AuthRequest(config);
  const result = await authRequest.promptAsync(discovery);

  if (result.type === 'success' && result.params.code) {
    const exchangeCode = httpsCallable<
      { code: string; redirectUri: string; codeVerifier: string },
      { access_token: string }
    >(functions, 'exchangeGitHubOAuthCode');
    const { data: tokenData } = await exchangeCode({
      code: result.params.code,
      redirectUri,
      codeVerifier: authRequest.codeVerifier || '',
    });

    if (!tokenData.access_token) {
      throw new Error('Impossible d\'obtenir le token d\'accès GitHub.');
    }

    const credential = GithubAuthProvider.credential(tokenData.access_token);
    const userCredential = await signInWithCredential(auth, credential);

    return saveSession(userCredential.user, await userCredential.user.getIdToken());
  }

  if (result.type === 'cancel') {
    throw new Error('Connexion annulée.');
  }

  if (result.type === 'error') {
    throw new Error(result.error?.message || 'Erreur de connexion GitHub.');
  }

  throw new Error('Erreur de connexion GitHub.');
}

// Main GitHub Sign-in function
export async function signInWithGitHub(): Promise<FirebaseSession> {
  try {
    // Use popup for web, auth-session for mobile
    if (Platform.OS === 'web') {
      return await signInWithGitHubWeb();
    }
    return await signInWithGitHubMobile();
  } catch (error: any) {
    console.error('GitHub sign-in error:', error);
    if (typeof error.code === 'string' && error.code.startsWith('auth/')) {
      throw new Error(getFriendlyError(error.code));
    }
    throw error;
  }
}

// Send password reset email
export async function sendPasswordReset(email: string): Promise<void> {
  try {
    await sendPasswordResetEmail(auth, email.trim());
  } catch (error: any) {
    throw new Error(getFriendlyError(error.code));
  }
}

// Sign out
export async function signOut(): Promise<void> {
  try {
    await firebaseSignOut(auth);
    await clearSession();
  } catch (error: any) {
    throw new Error(getFriendlyError(error.code));
  }
}

// Restore session from storage
export async function restoreSession(): Promise<FirebaseSession | null> {
  const raw = await AsyncStorage.getItem(SESSION_KEY);
  if (!raw) return null;

  try {
    const session = JSON.parse(raw) as FirebaseSession;

    if (session.expiresAt > Date.now() + 60_000) {
      return session;
    }

    const currentUser = auth.currentUser;
    if (currentUser) {
      const idToken = await currentUser.getIdToken(true);
      return saveSession(currentUser, idToken);
    }

    await clearSession();
    return null;
  } catch {
    await clearSession();
    return null;
  }
}

// Get current user
export function getCurrentUser(): User | null {
  return auth.currentUser;
}

// Auth state listener
export function onAuthStateChange(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, callback);
}

// Get ID token
export async function getIdToken(forceRefresh = false): Promise<string | null> {
  const user = auth.currentUser;
  if (!user) return null;
  return user.getIdToken(forceRefresh);
}

// Update user profile
export async function updateUserProfile(displayName?: string, photoURL?: string): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Aucun utilisateur connecté');
  await updateProfile(user, { displayName, photoURL });
}

export { auth };
