import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';

import { colors } from '@/constants/colors';
import { radius, shadows } from '@/constants/spacing';

interface FeedbackIconBadgeProps {
  children: ReactNode;
  backgroundColor?: string;
  borderColor?: string;
  style?: StyleProp<ViewStyle>;
}

export function FeedbackIconBadge({
  children,
  backgroundColor = colors.surface,
  borderColor = colors.border,
  style,
}: FeedbackIconBadgeProps) {
  return (
    <View
      style={[styles.badge, { backgroundColor, borderColor }, shadows.header, style]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
});
