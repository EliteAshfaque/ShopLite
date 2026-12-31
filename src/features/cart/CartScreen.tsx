import { useCallback, useMemo } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ListRenderItem,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CatalogShell } from '@/components/CatalogShell';
import { ProductImage } from '@/components/ProductImage';
import { EmptyState } from '@/components/EmptyState';
import { ErrorView } from '@/components/ErrorView';
import { LoadingView } from '@/components/LoadingView';
import { colors } from '@/constants/colors';
import { componentHeights, radius, shadows, spacing } from '@/constants/spacing';
import { typography } from '@/constants/typography';
import { useCatalogLayout } from '@/hooks/useCatalogLayout';
import { useProducts } from '@/hooks/useProducts';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { removeFromCart, setQuantity } from '@/store/slices/cartSlice';
import type { Product } from '@/types/product';
import { formatPrice } from '@/utils/formatPrice';
import { goBackOrHome, openProduct } from '@/utils/navigation';

interface CartLine {
  product: Product;
  quantity: number;
}

export function CartScreen() {
  const { useSidebar } = useCatalogLayout();
  const { products, isLoading, isError, errorMessage, refresh } = useProducts();
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);

  const lines = useMemo<CartLine[]>(() => {
    return cartItems
      .map((item) => {
        const product = products.find((entry) => entry.id === item.productId);
        return product ? { product, quantity: item.quantity } : null;
      })
      .filter((line): line is CartLine => line !== null);
  }, [products, cartItems]);

  const total = useMemo(
    () => lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0),
    [lines],
  );

  const renderItem = useCallback<ListRenderItem<CartLine>>(
    ({ item }) => (
      <View style={styles.line}>
        <Pressable
          onPress={() => openProduct(item.product.id)}
          style={({ pressed }) => [styles.linePressable, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel={`${item.product.name}, ${formatPrice(item.product.price)}`}
          accessibilityHint="Opens product details"
        >
          <ProductImage
            uri={item.product.image}
            style={styles.lineImage}
            accessibilityLabel={`${item.product.name} image`}
          />
          <View style={styles.lineCopy}>
            <Text style={styles.lineName} numberOfLines={2}>
              {item.product.name}
            </Text>
            <Text style={styles.linePrice}>{formatPrice(item.product.price)}</Text>
          </View>
        </Pressable>
        <View style={styles.qtyRow}>
          <Pressable
            onPress={() =>
              dispatch(
                setQuantity({
                  productId: item.product.id,
                  quantity: item.quantity - 1,
                }),
              )
            }
            style={({ pressed }) => [styles.qtyButton, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel={`Decrease quantity of ${item.product.name}`}
          >
            <Ionicons name="remove" size={18} color={colors.primaryText} />
          </Pressable>
          <Text style={styles.qtyValue}>{item.quantity}</Text>
          <Pressable
            onPress={() =>
              dispatch(
                setQuantity({
                  productId: item.product.id,
                  quantity: item.quantity + 1,
                }),
              )
            }
            style={({ pressed }) => [styles.qtyButton, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel={`Increase quantity of ${item.product.name}`}
          >
            <Ionicons name="add" size={18} color={colors.primaryText} />
          </Pressable>
          <Pressable
            onPress={() => dispatch(removeFromCart(item.product.id))}
            style={({ pressed }) => [styles.removeButton, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel={`Remove ${item.product.name} from cart`}
          >
            <Ionicons name="trash-outline" size={18} color={colors.error} />
          </Pressable>
        </View>
      </View>
    ),
    [dispatch],
  );

  if (isLoading && cartItems.length > 0) {
    return <LoadingView message="Loading cart..." />;
  }

  if (isError && cartItems.length > 0) {
    return <ErrorView message={errorMessage} onRetry={refresh} />;
  }

  return (
    <CatalogShell>
      <SafeAreaView
        style={styles.safeArea}
        edges={useSidebar ? ['bottom'] : ['top', 'bottom']}
      >
        <View style={styles.header}>
          <Pressable
            onPress={goBackOrHome}
            style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            accessibilityHint="Returns to the previous screen"
          >
            <Ionicons name="chevron-back" size={28} color={colors.primary} />
          </Pressable>
          <Text style={styles.headerTitle}>Cart</Text>
          <View style={styles.iconButton} />
        </View>
        {lines.length === 0 ? (
          <EmptyState
            icon="cart-outline"
            title="Your cart is empty"
            message="Add products from the catalog and they will appear here."
            actionLabel="Browse products"
            actionHint="Opens the product listing"
            onAction={() => router.replace('/')}
          />
        ) : (
          <>
            <FlatList
              data={lines}
              keyExtractor={(item) => item.product.id}
              renderItem={renderItem}
              contentContainerStyle={styles.list}
              ItemSeparatorComponent={Separator}
              showsVerticalScrollIndicator={false}
            />
            <View style={styles.footer}>
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>{formatPrice(total)}</Text>
              </View>
            </View>
          </>
        )}
      </SafeAreaView>
    </CatalogShell>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.surface,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: typography.size.lg,
    fontWeight: typography.weight.semibold,
    color: colors.primaryText,
  },
  iconButton: {
    width: componentHeights.iconButton,
    height: componentHeights.iconButton,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
  },
  separator: {
    height: spacing.md,
  },
  line: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.md,
    ...shadows.card,
  },
  linePressable: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  lineImage: {
    width: 72,
    height: 72,
    borderRadius: radius.md,
    backgroundColor: colors.background,
  },
  lineCopy: {
    flex: 1,
    gap: spacing.xs,
  },
  lineName: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
    color: colors.primaryText,
  },
  linePrice: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    color: colors.primary,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  qtyButton: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyValue: {
    minWidth: 24,
    textAlign: 'center',
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
    color: colors.primaryText,
  },
  removeButton: {
    marginLeft: 'auto',
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalLabel: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
    color: colors.secondaryText,
  },
  totalValue: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
    color: colors.primaryText,
  },
  pressed: {
    opacity: 0.88,
  },
});
