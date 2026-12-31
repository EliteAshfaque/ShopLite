import { useCallback, useMemo } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/AppHeader';
import { CatalogShell } from '@/components/CatalogShell';
import { EmptyState } from '@/components/EmptyState';
import { ErrorView } from '@/components/ErrorView';
import { ProductGrid } from '@/components/ProductGrid';
import { ProductGridSkeleton } from '@/components/ProductGridSkeleton';
import { RefreshButton } from '@/components/RefreshButton';
import { ScreenTitle } from '@/components/ScreenTitle';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { useCatalogLayout } from '@/hooks/useCatalogLayout';
import { useFavoriteIds } from '@/hooks/useFavoriteIds';
import { useProducts } from '@/hooks/useProducts';
import { useAppDispatch } from '@/store/hooks';
import { removeFavorite } from '@/store/slices/favoritesSlice';
import type { Product } from '@/types/product';
import { openProduct } from '@/utils/navigation';

function FavoritesEmpty({ onBrowse }: { onBrowse: () => void }) {
  return (
    <EmptyState
      icon="heart-outline"
      title="No favorites yet"
      message="Save products you like and they will appear here."
      actionLabel="Browse products"
      actionHint="Opens the product listing"
      onAction={onBrowse}
    />
  );
}

export function FavoritesScreen() {
  const { useSidebar } = useCatalogLayout();
  const { products, isLoading, isError, errorMessage, refresh, isRefreshing } =
    useProducts();
  const dispatch = useAppDispatch();
  const favoriteIds = useFavoriteIds();

  const favoriteProducts = useMemo(
    () => products.filter((product) => favoriteIds.includes(product.id)),
    [products, favoriteIds],
  );

  const handleRemoveFavorite = useCallback(
    (product: Product) => {
      dispatch(removeFavorite(product.id));
    },
    [dispatch],
  );

  const handleBrowseProducts = useCallback(() => {
    router.push('/');
  }, []);

  if (isError && favoriteIds.length > 0) {
    return <ErrorView message={errorMessage} onRetry={refresh} />;
  }

  if (favoriteIds.length === 0) {
    return (
      <CatalogShell>
        <SafeAreaView style={styles.safeArea} edges={useSidebar ? [] : ['top']}>
          {!useSidebar ? <AppHeader /> : null}
          <FavoritesEmpty onBrowse={handleBrowseProducts} />
        </SafeAreaView>
      </CatalogShell>
    );
  }

  return (
    <CatalogShell>
      <SafeAreaView style={styles.safeArea} edges={useSidebar ? [] : ['top']}>
        {!useSidebar ? <AppHeader /> : null}
        <View style={[styles.titleWrap, useSidebar && styles.titleWrapDesktop]}>
          <ScreenTitle title="My Favorites" />
          {Platform.OS === 'web' && !isLoading ? (
            <RefreshButton refreshing={isRefreshing} onPress={refresh} />
          ) : null}
        </View>
        <View style={styles.gridWrap}>
          {isLoading ? (
            <ProductGridSkeleton accessibilityLabel="Loading favorites" />
          ) : (
            <ProductGrid
              products={favoriteProducts}
              onProductPress={(product) => openProduct(product.id)}
              onRemoveFavorite={handleRemoveFavorite}
              getIsFavorite={() => true}
              refreshing={isRefreshing}
              onRefresh={refresh}
              ListEmptyComponent={<FavoritesEmpty onBrowse={handleBrowseProducts} />}
            />
          )}
        </View>
      </SafeAreaView>
    </CatalogShell>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  titleWrap: {
    paddingTop: spacing.xs,
    paddingRight: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  titleWrapDesktop: {
    paddingTop: spacing.lg,
  },
  gridWrap: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
