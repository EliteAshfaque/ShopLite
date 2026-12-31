import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppPersistGate } from '@/components/AppPersistGate';
import { colors } from '@/constants/colors';
import { store } from '@/store';

export default function RootLayout() {
  return (
    <Provider store={store}>
      <AppPersistGate>
        <SafeAreaProvider>
          <StatusBar style="dark" />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: colors.background },
            }}
          >
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="product/[id]" />
            <Stack.Screen name="cart" />
          </Stack>
        </SafeAreaProvider>
      </AppPersistGate>
    </Provider>
  );
}
