import { useCallback, useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CatalogShell } from '@/components/CatalogShell';
import { ProductImage } from '@/components/ProductImage';
import { ProductImageScrim } from '@/components/ProductImageScrim';
import { ProductPriceTag } from '@/components/ProductPriceTag';
import { EmptyState } from '@/components/EmptyState';
import { ErrorView } from '@/components/ErrorView';
import { LoadingView } from '@/components/LoadingView';
import { colors } from '@/constants/colors';
import { TABLET_BREAKPOINT } from '@/constants/layout';
import { componentHeights, radius, shadows, spacing } from '@/constants/spacing';
import { typography } from '@/constants/typography';
import { useCatalogLayout } from '@/hooks/useCatalogLayout';
import { useFavoriteIds } from '@/hooks/useFavoriteIds';
import { useProducts } from '@/hooks/useProducts';
import { useAppDispatch } from '@/store/hooks';
import { addToCart } from '@/store/slices/cartSlice';
import { toggleFavorite } from '@/store/slices/favoritesSlice';
import { formatPrice } from '@/utils/formatPrice';
import { goBackOrHome } from '@/utils/navigation';

const IMAGE_PLACEHOLDER = '#ECECF0';

export function ProductDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { width } = useWindowDimensions();
  const { useSidebar } = useCatalogLayout();
  const { products, isLoading, isError, errorMessage, refresh } = useProducts();
  const dispatch = useAppDispatch();
  const favoriteIds = useFavoriteIds();
  const [justAdded, setJustAdded] = useState(false);

  const isWide = width >= TABLET_BREAKPOINT;
  const product = products.find((item) => item.id === String(id));
  const isFavorite = product ? favoriteIds.includes(product.id) : false;

  const handleToggleFavorite = useCallback(() => {
    if (!product) {
      return;
    }

    dispatch(toggleFavorite(product.id));
  }, [dispatch, product]);

  const handleAddToCart = useCallback(() => {
    if (!product) {
      return;
    }

    dispatch(addToCart(product.id));
    setJustAdded(true);
  }, [dispatch, product]);

  useEffect(() => {
    if (!justAdded) {
      return;
    }

    const timeoutId = setTimeout(() => setJustAdded(false), 1600);
    return () => clearTimeout(timeoutId);
  }, [justAdded]);

  if (isLoading) {
    return <LoadingView message="Loading product..." />;
  }

  if (isError) {
    return <ErrorView message={errorMessage} onRetry={refresh} />;
  }

  if (!product) {
    return (
      <CatalogShell>
        <SafeAreaView style={styles.safeArea}>
          <EmptyState
            icon="cube-outline"
            title="Product not found"
            message="This product is not available in the current catalog."
            actionLabel="Back to products"
            actionHint="Returns to the product listing"
            onAction={goBackOrHome}
          />
        </SafeAreaView>
      </CatalogShell>
    );
  }

  const cartLabel = justAdded ? 'Added to cart' : 'Add to Cart';

  return (
    <CatalogShell>
      <SafeAreaView
        style={styles.safeArea}
        edges={useSidebar ? ['bottom'] : ['top', 'bottom']}
      >
        <View style={styles.header}>
          <Pressable
            onPress={goBackOrHome}
            style={({ pressed }) => [styles.headerIcon, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            accessibilityHint="Returns to the previous screen"
          >
            <Ionicons name="chevron-back" size={24} color={colors.primaryText} />
          </Pressable>
          <Pressable
            onPress={handleToggleFavorite}
            style={({ pressed }) => [styles.headerIcon, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel={
              isFavorite ? 'Remove from favorites' : 'Add to favorites'
            }
            accessibilityHint="Toggles favorite status for this product"
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={22}
              color={colors.favorite}
            />
          </Pressable>
        </View>
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            isWide && styles.scrollContentWide,
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={[styles.layout, isWide && styles.layoutWide]}>
            <View style={[styles.mediaColumn, isWide && styles.mediaColumnWide]}>
              <View
                style={[
                  styles.imageStage,
                  isWide ? styles.imageStageWide : styles.imageStageMobile,
                ]}
              >
                <ProductImage
                  uri={product.image}
                  style={styles.image}
                  accessibilityLabel={`${product.name} image`}
                />
                <ProductImageScrim />
              </View>
            </View>
            <View style={[styles.copyColumn, isWide && styles.copyColumnWide]}>
              <Text style={styles.name}>{product.name}</Text>
              <ProductPriceTag label={formatPrice(product.price)} size="lg" />
              <Text style={styles.sectionLabel}>About this product</Text>
              <Text style={styles.description}>{product.description}</Text>
              {isWide ? (
                <Pressable
                  onPress={handleAddToCart}
                  style={({ pressed }) => [
                    styles.cta,
                    justAdded && styles.ctaAdded,
                    pressed && styles.pressed,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel={cartLabel}
                  accessibilityHint="Adds this product to your cart"
                >
                  <Ionicons
                    name={justAdded ? 'checkmark' : 'cart-outline'}
                    size={22}
                    color={colors.surface}
                  />
                  <Text style={styles.ctaLabel}>{cartLabel}</Text>
                </Pressable>
              ) : null}
            </View>
          </View>
        </ScrollView>
        {!isWide ? (
          <View style={styles.footer}>
            <Pressable
              onPress={handleAddToCart}
              style={({ pressed }) => [
                styles.cta,
                justAdded && styles.ctaAdded,
                pressed && styles.pressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel={cartLabel}
              accessibilityHint="Adds this product to your cart"
            >
              <Ionicons
                name={justAdded ? 'checkmark' : 'cart-outline'}
                size={22}
                color={colors.surface}
              />
              <Text style={styles.ctaLabel}>{cartLabel}</Text>
            </Pressable>
          </View>
        ) : null}
      </SafeAreaView>
    </CatalogShell>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xs,
    backgroundColor: colors.surface,
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: spacing.xxl,
    flexGrow: 1,
  },
  scrollContentWide: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
  layout: {
    flexGrow: 1,
  },
  layoutWide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.xxl,
    maxWidth: 1080,
    width: '100%',
    alignSelf: 'center',
  },
  mediaColumn: {
    width: '100%',
  },
  mediaColumnWide: {
    flex: 1.05,
  },
  imageStage: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: IMAGE_PLACEHOLDER,
    overflow: 'hidden',
  },
  imageStageMobile: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
    borderRadius: radius.xl,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    ...shadows.product,
  },
  imageStageWide: {
    borderRadius: radius.xl,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    ...shadows.product,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  copyColumn: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    gap: spacing.md,
  },
  copyColumnWide: {
    flex: 1,
    paddingHorizontal: 0,
    paddingTop: spacing.sm,
  },
  name: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.bold,
    color: colors.primaryText,
    lineHeight: typography.lineHeight.xl,
  },
  sectionLabel: {
    marginTop: spacing.sm,
    fontSize: typography.size.xs,
    fontWeight: typography.weight.semibold,
    color: colors.secondaryText,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  description: {
    fontSize: typography.size.md,
    color: colors.primaryText,
    lineHeight: typography.lineHeight.lg,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  cta: {
    minHeight: componentHeights.button,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
    ...shadows.card,
  },
  ctaAdded: {
    backgroundColor: colors.success,
  },
  ctaLabel: {
    color: colors.surface,
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  pressed: {
    opacity: 0.9,
  },
});
