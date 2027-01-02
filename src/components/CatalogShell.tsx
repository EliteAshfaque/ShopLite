import { PropsWithChildren } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, usePathname } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ShopLiteLogo } from '@/components/ShopLiteLogo';
import { colors } from '@/constants/colors';
import { SIDEBAR_WIDTH } from '@/constants/layout';
import { radius, spacing } from '@/constants/spacing';
import { typography } from '@/constants/typography';
import { useCatalogLayout } from '@/hooks/useCatalogLayout';
import { useCartItemCount } from '@/hooks/useCartItemCount';

export function CatalogShell({ children }: PropsWithChildren) {
  const { useSidebar } = useCatalogLayout();
  const pathname = usePathname();
  const cartCount = useCartItemCount();

  if (!useSidebar) {
    return <View style={styles.mobileRoot}>{children}</View>;
  }

  const onFavorites = pathname.includes('favorites');
  const onCart = pathname.includes('cart');
  const onProducts = !onFavorites && !onCart;

  return (
    <SafeAreaView style={styles.webRoot} edges={['top', 'bottom']}>
      <View style={styles.webRow}>
        <View style={styles.sidebar}>
          <View style={styles.sidebarLogo}>
            <ShopLiteLogo />
          </View>
          <Pressable
            onPress={() => router.push('/')}
            style={({ pressed }) => [
              styles.navItem,
              onProducts && styles.navItemActive,
              pressed && styles.navPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Products"
          >
            <Ionicons
              name="home-outline"
              size={20}
              color={onProducts ? colors.primary : colors.secondaryText}
            />
            <Text style={[styles.navLabel, onProducts && styles.navLabelActive]}>
              Products
            </Text>
          </Pressable>
          <Pressable
            onPress={() => router.push('/favorites')}
            style={({ pressed }) => [
              styles.navItem,
              onFavorites && styles.navItemActive,
              pressed && styles.navPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Favorites"
          >
            <Ionicons
              name="heart-outline"
              size={20}
              color={onFavorites ? colors.primary : colors.secondaryText}
            />
            <Text style={[styles.navLabel, onFavorites && styles.navLabelActive]}>
              Favorites
            </Text>
          </Pressable>
          <Pressable
            onPress={() => router.push('/cart')}
            style={({ pressed }) => [
              styles.navItem,
              onCart && styles.navItemActive,
              pressed && styles.navPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
          >
            <Ionicons
              name="cart-outline"
              size={20}
              color={onCart ? colors.primary : colors.secondaryText}
            />
            <Text style={[styles.navLabel, onCart && styles.navLabelActive]}>Cart</Text>
            {cartCount > 0 ? (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeLabel}>
                  {cartCount > 9 ? '9+' : cartCount}
                </Text>
              </View>
            ) : null}
          </Pressable>
        </View>
        <View style={styles.main}>{children}</View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mobileRoot: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  webRoot: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  webRow: {
    flex: 1,
    flexDirection: 'row',
  },
  sidebar: {
    width: SIDEBAR_WIDTH,
    backgroundColor: colors.surface,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    gap: spacing.sm,
  },
  sidebarLogo: {
    marginBottom: spacing.xl,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
  },
  navItemActive: {
    backgroundColor: '#E8F2FF',
  },
  navLabel: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
    color: colors.secondaryText,
  },
  navLabelActive: {
    color: colors.primary,
    fontWeight: typography.weight.semibold,
  },
  navPressed: {
    opacity: 0.9,
  },
  cartBadge: {
    marginLeft: 'auto',
    minWidth: 20,
    height: 20,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  cartBadgeLabel: {
    color: colors.surface,
    fontSize: typography.size.xs,
    fontWeight: typography.weight.bold,
  },
  main: {
    flex: 1,
    minWidth: 0,
    backgroundColor: colors.surface,
  },
});
