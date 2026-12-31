import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '@/constants/colors';
import { componentHeights, radius } from '@/constants/spacing';

interface RefreshButtonProps {
  refreshing?: boolean;
  onPress: () => void;
}

export function RefreshButton({ refreshing = false, onPress }: RefreshButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={refreshing}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel="Refresh products"
      accessibilityHint="Reloads the product catalog"
    >
      {refreshing ? (
        <ActivityIndicator size="small" color={colors.primary} />
      ) : (
        <Ionicons name="refresh" size={20} color={colors.primary} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: componentHeights.searchBar,
    height: componentHeights.searchBar,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.8,
  },
});
