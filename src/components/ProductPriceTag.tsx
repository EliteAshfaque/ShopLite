import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors } from '@/constants/colors';
import { radius, spacing } from '@/constants/spacing';
import { typography } from '@/constants/typography';

interface ProductPriceTagProps {
  label: string;
  size?: 'sm' | 'lg';
  style?: StyleProp<ViewStyle>;
}

export function ProductPriceTag({ label, size = 'sm', style }: ProductPriceTagProps) {
  const isLarge = size === 'lg';

  return (
    <View style={[styles.chip, isLarge && styles.chipLarge, style]}>
      <Text style={[styles.label, isLarge && styles.labelLarge]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
    backgroundColor: colors.infoSurface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.infoBorder,
  },
  chipLarge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
  },
  label: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    color: colors.primary,
    letterSpacing: -0.3,
  },
  labelLarge: {
    fontSize: typography.size.xl,
    letterSpacing: -0.4,
  },
});
