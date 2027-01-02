import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '@/constants/colors';
import { radius, spacing } from '@/constants/spacing';
import { typography } from '@/constants/typography';

export function CatalogBackupNotice() {
  return (
    <View style={styles.outer}>
      <View style={styles.banner} accessibilityRole="alert">
        <View style={styles.accent} />
        <View style={styles.content}>
          <View style={styles.iconWrap}>
            <Ionicons name="cloud-offline-outline" size={18} color={colors.primary} />
          </View>
          <View style={styles.copy}>
            <Text style={styles.title}>Showing saved catalog</Text>
            <Text style={styles.message}>
              You appear to be offline. Prices may be outdated until network access
              returns.
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
    width: '100%',
  },
  banner: {
    width: '100%',
    flexDirection: 'row',
    borderRadius: radius.md,
    backgroundColor: colors.infoSurface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.infoBorder,
    overflow: 'hidden',
  },
  accent: {
    width: 3,
    backgroundColor: colors.primary,
  },
  content: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  copy: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  title: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semibold,
    color: colors.primaryText,
  },
  message: {
    fontSize: typography.size.sm,
    lineHeight: typography.lineHeight.sm,
    color: colors.secondaryText,
  },
});
