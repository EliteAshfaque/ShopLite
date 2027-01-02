import AsyncStorage from '@react-native-async-storage/async-storage';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist';

import favoritesReducer, { toggleFavorite } from '@/store/slices/favoritesSlice';

const rootReducer = combineReducers({
  favorites: favoritesReducer,
});

const persistedReducer = persistReducer(
  {
    key: 'shoplite-test',
    storage: AsyncStorage,
    whitelist: ['favorites'],
  },
  rootReducer,
);

function waitForPersistorBootstrap(persistor: ReturnType<typeof persistStore>) {
  return new Promise<void>((resolve) => {
    if (persistor.getState().bootstrapped) {
      resolve();
      return;
    }

    const unsubscribe = persistor.subscribe(() => {
      if (persistor.getState().bootstrapped) {
        unsubscribe();
        resolve();
      }
    });
  });
}

describe('favorites persistence', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('writes favorite ids to AsyncStorage', async () => {
    const store = configureStore({
      reducer: persistedReducer,
      middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
          serializableCheck: {
            ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
          },
        }),
    });
    const persistor = persistStore(store);

    await waitForPersistorBootstrap(persistor);
    store.dispatch(toggleFavorite('product-42'));
    await persistor.flush();

    const raw = await AsyncStorage.getItem('persist:shoplite-test');
    expect(raw).not.toBeNull();

    const parsed = JSON.parse(raw!) as { favorites: string };
    const favoritesState = JSON.parse(parsed.favorites) as { ids: string[] };
    expect(favoritesState.ids).toContain('product-42');

    persistor.pause();
  });
});