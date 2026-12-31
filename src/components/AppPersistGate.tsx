import { useCallback, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PersistGate } from 'redux-persist/integration/react';

import { LoadingView } from '@/components/LoadingView';
import { colors } from '@/constants/colors';
import { componentHeights, radius, spacing, shadows } from '@/constants/spacing';
import { typography } from '@/constants/typography';
import { persistor } from '@/store';
import { takePersistStorageError } from '@/store/persistStorage';

interface AppPersistGateProps {
  children: ReactNode;
}

function PersistBootstrap({ children }: { children: ReactNode }) {
  const [storageError, setStorageError] = useState(() => takePersistStorageError());

  const retryStorage = useCallback(async () => {
    setStorageError(null);
    await persistor.persist();
    const error = takePersistStorageError();
    if (error) {
      setStorageError(error);
    }
  }, []);

  if (storageError) {
    return (
      <View style={styles.container} accessibilityRole="alert">
        <View style={styles.card}>
          <View style={styles.iconWrap}>
            <Ionicons name="alert-circle" size={36} color={colors.error} />
          </View>
          <Text style={styles.title}>Could not load saved data</Text>
          <Text style={styles.message}>{storageError}</Text>
          <Text style={styles.hint}>
            Favorites and cart may reset on this device until storage works again.
          </Text>
          <Pressable
            onPress={() => {
              void retryStorage();
            }}
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            accessibilityRole="button"
            accessibilityLabel="Try again"
            accessibilityHint="Retries loading saved favorites and cart"
          >
            <Text style={styles.buttonLabel}>Try Again</Text>
          </Pressable>
          <Pressable
            onPress={() => setStorageError(null)}
            style={({ pressed }) => [
              styles.secondaryButton,
              pressed && styles.buttonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Continue without saved data"
            accessibilityHint="Opens the app without restoring favorites or cart"
          >
            <Text style={styles.secondaryButtonLabel}>Continue</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return children;
}

export function AppPersistGate({ children }: AppPersistGateProps) {
  return (
    <PersistGate
      loading={<LoadingView message="Loading saved data..." />}
      persistor={persistor}
    >
      <PersistBootstrap>{children}</PersistBootstrap>
    </PersistGate>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    padding: spacing.xl,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.md,
    ...shadows.card,
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: radius.pill,
    backgroundColor: '#FFF1F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
    color: colors.primaryText,
    textAlign: 'center',
  },
  message: {
    fontSize: typography.size.md,
    color: colors.secondaryText,
    textAlign: 'center',
    lineHeight: typography.lineHeight.md,
  },
  hint: {
    fontSize: typography.size.sm,
    color: colors.secondaryText,
    textAlign: 'center',
    lineHeight: typography.lineHeight.sm,
  },
  button: {
    minHeight: componentHeights.button,
    minWidth: '100%',
    paddingHorizontal: spacing.xl,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
  },
  secondaryButton: {
    minHeight: componentHeights.button,
    minWidth: '100%',
    paddingHorizontal: spacing.xl,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.9,
  },
  buttonLabel: {
    color: colors.surface,
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  secondaryButtonLabel: {
    color: colors.primary,
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
});
