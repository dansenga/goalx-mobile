import AsyncStorage from '@react-native-async-storage/async-storage';
import type { StateStorage } from 'zustand/middleware';

/** Browser builds persist the same Zustand state in browser storage. */
export const sqliteStorage: StateStorage = AsyncStorage;
