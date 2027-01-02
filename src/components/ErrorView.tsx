import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { FeedbackIconBadge } from '@/components/FeedbackIconBadge';
import { colors } from '@/constants/colors';
import { componentHeights, radius, spacing, shadows } from '@/constants/spacing';
import { typography } from '@/constants/typography';

interface ErrorViewProps {
  message: string;
  onRetry: () => void;
}

export function ErrorView({ message, onRetry }: ErrorViewProps) {
  return (
    <View style={styles.container} accessibilityRole="alert">
      <View style={styles.card}>
        <View style={styles.accent} />
        <View style={styles.cardBody}>
          <FeedbackIconBadge backgroundColor="#FFF1F0" borderColor={colors.border}>
            <Ionicons name="alert-circle" size={28} color={colors.error} />
          </FeedbackIconBadge>
          <Text style={styles.eyebrow}>Unable to load</Text>
          <Text style={styles.title}>Something went wrong</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.divider} />
          <Pressable
            onPress={onRetry}
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            accessibilityRole="button"
            accessibilityLabel="Try Again"
            accessibilityHint="Retries loading the product catalog"
          >
            <Text style={styles.buttonLabel}>Try Again</Text>
          </Pressable>
        </View>
      </View>
    </View>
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
  buttonPressed: {
    opacity: 0.9,
  },
  buttonLabel: {
    color: colors.surface,
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
});
