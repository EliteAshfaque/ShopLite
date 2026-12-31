import AsyncStorage from '@react-native-async-storage/async-storage';

import { getErrorMessage } from '@/utils/getErrorMessage';

let lastPersistError: string | null = null;

export function takePersistStorageError(): string | null {
  const message = lastPersistError;
  lastPersistError = null;
  return message;
}

function recordPersistError(error: unknown) {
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
      recordPersistError(error);
      return null;
    }
  },
  setItem: async (key: string, value: string) => {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      await AsyncStorage.setItem(key, value);
    } catch (error) {
      recordPersistError(error);
    }
  },
  removeItem: async (key: string) => {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      recordPersistError(error);
    }
  },
};
