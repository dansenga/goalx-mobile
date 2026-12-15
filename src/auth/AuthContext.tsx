import React, { createContext, useContext } from 'react';
import type { FirebaseSession } from './firebaseAuth';

type AuthContextValue = { session: FirebaseSession; signOut: () => Promise<void> };
const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = AuthContext.Provider;
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
