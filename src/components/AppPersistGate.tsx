import { useCallback, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PersistGate } from 'redux-persist/integration/react';

import { FeedbackIconBadge } from '@/components/FeedbackIconBadge';
import { LoadingView } from '@/components/LoadingView';
import { colors } from '@/constants/colors';
import { componentHeights, radius, spacing, shadows } from '@/constants/spacing';
import { typography } from '@/constants/typography';
import { persistor } from '@/store';
import { takePersistStorageError } from '@/store/persistStorage';
import { reloadApp } from '@/utils/reloadApp';

interface AppPersistGateProps {
  children: ReactNode;
}

function PersistBootstrap({ children }: { children: ReactNode }) {
  const [storageError, setStorageError] = useState(() => takePersistStorageError());

  const retryStorage = useCallback(() => {
    void reloadApp();
  }, []);

  if (storageError) {
    return (
      <View style={styles.container} accessibilityRole="alert">
        <View style={styles.card}>
          <View style={styles.accent} />
          <View style={styles.cardBody}>
            <FeedbackIconBadge backgroundColor="#FFF1F0" borderColor={colors.border}>
              <Ionicons name="alert-circle" size={28} color={colors.error} />
            </FeedbackIconBadge>
            <Text style={styles.eyebrow}>Storage</Text>
            <Text style={styles.title}>Could not load saved data</Text>
            <Text style={styles.message}>{storageError}</Text>
            <Text style={styles.hint}>
              Try again reloads the app so saved favorites and cart can be read again.
              Continue keeps using the app without overwriting storage.
            </Text>
            <View style={styles.divider} />
            <Pressable
              onPress={retryStorage}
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
    maxWidth: 380,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    ...shadows.card,
  },
  accent: {
    height: 3,
    backgroundColor: colors.error,
  },
  cardBody: {
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.sm,
  },
  eyebrow: {
    marginTop: spacing.xs,
    fontSize: typography.size.xs,
    fontWeight: typography.weight.semibold,
    color: colors.error,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
    color: colors.primaryText,
    textAlign: 'center',
    letterSpacing: -0.3,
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
  divider: {
    alignSelf: 'stretch',
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  button: {
    minHeight: componentHeights.button,
    alignSelf: 'stretch',
    paddingHorizontal: spacing.xl,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButton: {
    minHeight: componentHeights.button,
    alignSelf: 'stretch',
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
