import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '@/constants/colors';
import { componentHeights, radius, spacing } from '@/constants/spacing';
import { typography } from '@/constants/typography';

interface EmptyStateProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  actionHint?: string;
  actionVariant?: 'primary' | 'outline';
}

export function EmptyState({
  icon,
  title,
  message,
  actionLabel,
  onAction,
  actionHint,
  actionVariant = 'primary',
}: EmptyStateProps) {
  const isOutline = actionVariant === 'outline';

  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <Ionicons name={icon} size={40} color={colors.secondaryText} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {actionLabel && onAction ? (
        <Pressable
          onPress={onAction}
          style={({ pressed }) => [
            styles.button,
            isOutline ? styles.buttonOutline : styles.buttonPrimary,
            pressed && styles.buttonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          accessibilityHint={actionHint}
        >
          <Text style={[styles.buttonLabel, isOutline && styles.buttonLabelOutline]}>
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    gap: spacing.md,
  },
  iconWrap: {
    width: 72,
    height: 72,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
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
    maxWidth: 320,
  },
  button: {
    minHeight: componentHeights.button,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
    minWidth: 160,
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
  },
  buttonOutline: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  buttonPressed: {
    opacity: 0.88,
  },
  buttonLabel: {
    color: colors.surface,
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  buttonLabelOutline: {
    color: colors.primary,
  },
});
