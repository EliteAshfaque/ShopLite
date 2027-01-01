import { DevSettings, Platform } from 'react-native';
import * as Updates from 'expo-updates';

export async function reloadApp(): Promise<void> {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    window.location.reload();
    return;
  }

  try {
    await Updates.reloadAsync();
  } catch {
    DevSettings.reload();
  }
}
