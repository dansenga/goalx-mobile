import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SQLite from 'expo-sqlite';
import type { StateStorage } from 'zustand/middleware';

const DATABASE_NAME = 'goalx.db';
const STORAGE_KEY = 'goalx-storage';
let databasePromise: Promise<SQLite.SQLiteDatabase> | undefined;

async function getDatabase() {
  if (!databasePromise) {
    databasePromise = SQLite.openDatabaseAsync(DATABASE_NAME).then(async (database) => {
      await database.execAsync(
        'CREATE TABLE IF NOT EXISTS app_state (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);'
      );
      return database;
    });
  }
  return databasePromise;
}

/** Zustand-compatible storage backed by a SQLite table. */
export const sqliteStorage: StateStorage = {
  async getItem(key) {
    const database = await getDatabase();
    const row = await database.getFirstAsync<{ value: string }>(
      'SELECT value FROM app_state WHERE key = ?',
      key
    );
    if (row) return row.value;

    // Preserve existing installs by importing their AsyncStorage state once.
    if (key === STORAGE_KEY) {
      const legacyValue = await AsyncStorage.getItem(key);
      if (legacyValue !== null) {
        await database.runAsync(
          'INSERT OR REPLACE INTO app_state (key, value, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)',
          key,
          legacyValue
        );
        await AsyncStorage.removeItem(key);
        return legacyValue;
      }
    }
    return null;
  },

  async setItem(key, value) {
    const database = await getDatabase();
    await database.runAsync(
      'INSERT OR REPLACE INTO app_state (key, value, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)',
      key,
      value
    );
  },

  async removeItem(key) {
    const database = await getDatabase();
    await database.runAsync('DELETE FROM app_state WHERE key = ?', key);
  },
};
