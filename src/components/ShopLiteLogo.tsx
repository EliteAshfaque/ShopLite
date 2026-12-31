import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { typography } from '@/constants/typography';

interface ShopLiteLogoProps {
  compact?: boolean;
}

export function ShopLiteLogo({ compact = false }: ShopLiteLogoProps) {
  return (
    <View
      style={styles.container}
      accessibilityRole="header"
      accessibilityLabel="ShopLite"
    >
      <View style={styles.iconWrap}>
        <Ionicons
          name="bag-handle-outline"
          size={compact ? 18 : 20}
          color={colors.surface}
        />
      </View>
      <Text style={[styles.wordmark, compact && styles.wordmarkCompact]}>ShopLite</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wordmark: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
    color: colors.primaryText,
    letterSpacing: -0.3,
  },
  wordmarkCompact: {
    fontSize: typography.size.lg,
  },
});
