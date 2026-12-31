import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { ShopLiteLogo } from '@/components/ShopLiteLogo';
import { colors } from '@/constants/colors';
import { componentHeights, radius, spacing } from '@/constants/spacing';
import { typography } from '@/constants/typography';
import { useCartItemCount } from '@/hooks/useCartItemCount';

interface AppHeaderProps {
  showCart?: boolean;
}

export function AppHeader({ showCart = true }: AppHeaderProps) {
  const itemCount = useCartItemCount();

  return (
    <View style={styles.container}>
      <ShopLiteLogo />
      {showCart ? (
        <Pressable
          onPress={() => router.push('/cart')}
          style={({ pressed }) => [styles.cartButton, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel={`Cart, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
          accessibilityHint="Opens your shopping cart"
        >
          <Ionicons name="cart-outline" size={24} color={colors.primary} />
          {itemCount > 0 ? (
            <View style={styles.badge}>
              <Text style={styles.badgeLabel}>{itemCount > 9 ? '9+' : itemCount}</Text>
            </View>
          ) : null}
        </Pressable>
      ) : (
        <View style={styles.cartPlaceholder} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
    backgroundColor: colors.surface,
  },
  cartButton: {
    width: componentHeights.iconButton,
    height: componentHeights.iconButton,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartPlaceholder: {
    width: componentHeights.iconButton,
    height: componentHeights.iconButton,
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 2,
    minWidth: 18,
    height: 18,
    borderRadius: radius.pill,
    backgroundColor: colors.favorite,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: colors.surface,
  },
  badgeLabel: {
    color: colors.surface,
    fontSize: typography.size.xs,
    fontWeight: typography.weight.bold,
  },
  pressed: {
    opacity: 0.88,
  },
});
