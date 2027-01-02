import { useCallback, useMemo, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/AppHeader';
import { CatalogBackupNotice } from '@/components/CatalogBackupNotice';
import { CatalogShell } from '@/components/CatalogShell';
import { EmptyState } from '@/components/EmptyState';
import { ErrorView } from '@/components/ErrorView';
import { ProductGrid } from '@/components/ProductGrid';
import { ProductGridSkeleton } from '@/components/ProductGridSkeleton';
import { RefreshButton } from '@/components/RefreshButton';
import { SearchBar } from '@/components/SearchBar';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { useCatalogLayout } from '@/hooks/useCatalogLayout';
import { useFavoriteIds } from '@/hooks/useFavoriteIds';
import { useProducts } from '@/hooks/useProducts';
import { useAppDispatch } from '@/store/hooks';
import { toggleFavorite } from '@/store/slices/favoritesSlice';
import type { Product } from '@/types/product';
import { openProduct } from '@/utils/navigation';

export function ProductListScreen() {
  const [query, setQuery] = useState('');
  const { useSidebar } = useCatalogLayout();
  const {
    products,
    isLoading,
    isError,
    errorMessage,
    refresh,
    isRefreshing,
    showOfflineCatalogNotice,
  } = useProducts();
  const dispatch = useAppDispatch();
  const favoriteIds = useFavoriteIds();

  const visibleProducts = useMemo(() => {
    const search = query.trim().toLowerCase();

    if (!search) {
      return products;
    }

    return products.filter((product) => product.name.toLowerCase().includes(search));
  }, [products, query]);

  const handleToggleFavorite = useCallback(
    (product: Product) => {
      dispatch(toggleFavorite(product.id));
    },
    [dispatch],
  );

  const isFavorite = useCallback(
    (productId: string) => favoriteIds.includes(productId),
    [favoriteIds],
  );

  if (isError) {
    return <ErrorView message={errorMessage} onRetry={refresh} />;
  }

  return (
    <CatalogShell>
      <SafeAreaView style={styles.safeArea} edges={useSidebar ? [] : ['top']}>
        {!useSidebar ? <AppHeader /> : null}
        <View style={[styles.searchWrap, useSidebar ? styles.searchWrapDesktop : null]}>
          <SearchBar value={query} onChangeText={setQuery} disabled={isLoading} />
          {Platform.OS === 'web' && !isLoading ? (
            <RefreshButton refreshing={isRefreshing} onPress={refresh} />
          ) : null}
        </View>
        {showOfflineCatalogNotice && !isLoading ? <CatalogBackupNotice /> : null}
        <View style={styles.gridWrap}>
          {isLoading ? (
            <ProductGridSkeleton />
          ) : (
            <ProductGrid
              products={visibleProducts}
              onProductPress={(product) => openProduct(product.id)}
              onToggleFavorite={handleToggleFavorite}
              getIsFavorite={isFavorite}
              refreshing={isRefreshing}
              onRefresh={refresh}
              ListEmptyComponent={
                query.trim() ? (
                  <EmptyState
                    icon="bag-outline"
                    title="No products found"
                    message="Try a different search term or clear the search to see the full catalog."
                    actionLabel="Clear Search"
                    actionVariant="outline"
                    actionHint="Clears the current search and shows all products"
                    onAction={() => setQuery('')}
                  />
                ) : (
                  <EmptyState
                    icon="cube-outline"
                    title="No products available"
                    message={
                      Platform.OS === 'web'
                        ? 'The catalog is empty right now. Use refresh to try again.'
                        : 'The catalog is empty right now. Pull down to refresh.'
                    }
                  />
                )
              }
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
    minWidth: 0,
    backgroundColor: colors.surface,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
    backgroundColor: colors.surface,
  },
  searchWrapDesktop: {
    paddingTop: spacing.lg,
  },
  gridWrap: {
    flex: 1,
    minWidth: 0,
    backgroundColor: colors.background,
  },
});
