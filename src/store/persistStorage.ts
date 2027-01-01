import AsyncStorage from '@react-native-async-storage/async-storage';

import { getErrorMessage } from '@/utils/getErrorMessage';

let lastPersistError: string | null = null;
let persistWritesBlocked = false;

export function takePersistStorageError(): string | null {
  const message = lastPersistError;
  lastPersistError = null;
  return message;
}

export function arePersistWritesBlocked(): boolean {
  return persistWritesBlocked;
}

function recordPersistReadError(error: unknown) {
  persistWritesBlocked = true;
  lastPersistError = getErrorMessage(error);
}

export const persistStorage = {
  getItem: async (key: string) => {
    if (typeof window === 'undefined') {
      return null;
    }

    try {
      return await AsyncStorage.getItem(key);
    } catch (error) {
      recordPersistReadError(error);
      return null;
    }
  },
  setItem: async (key: string, value: string) => {
    if (typeof window === 'undefined' || persistWritesBlocked) {
      return;
    }

    try {
      await AsyncStorage.setItem(key, value);
    } catch (error) {
      recordPersistReadError(error);
    }
  },
  removeItem: async (key: string) => {
    if (typeof window === 'undefined' || persistWritesBlocked) {
      return;
    }

    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      recordPersistReadError(error);
    }
  },
};
