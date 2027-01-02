import { useCallback, type ReactElement } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
  type ListRenderItem,
} from 'react-native';

import { ProductCard } from '@/components/ProductCard';
import { colors } from '@/constants/colors';
import { GRID_GAP } from '@/constants/layout';
import { spacing } from '@/constants/spacing';
import { useProductCardWidth } from '@/hooks/useProductCardWidth';
import { useProductColumns } from '@/hooks/useProductColumns';
import type { Product } from '@/types/product';

interface ProductGridProps {
  products: Product[];
  onProductPress: (product: Product) => void;
  onToggleFavorite?: (product: Product) => void;
  onRemoveFavorite?: (product: Product) => void;
  getIsFavorite?: (productId: string) => boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
  ListHeaderComponent?: ReactElement;
  ListEmptyComponent?: ReactElement;
}

export function ProductGrid({
  products,
  onProductPress,
  onToggleFavorite,
  onRemoveFavorite,
  getIsFavorite,
  refreshing = false,
  onRefresh,
  ListHeaderComponent,
  ListEmptyComponent,
}: ProductGridProps) {
  const columns = useProductColumns();
  const cardWidth = useProductCardWidth();

  const renderItem = useCallback<ListRenderItem<Product>>(
    ({ item }) => (
      <ProductCard
        product={item}
        onPress={onProductPress}
        isFavorite={getIsFavorite?.(item.id) ?? false}
        onToggleFavorite={onToggleFavorite}
        onRemoveFavorite={onRemoveFavorite}
        imageAspectRatio={columns === 1 ? 3 / 2 : 1}
        cardWidth={cardWidth}
      />
    ),
    [
      cardWidth,
      columns,
      getIsFavorite,
      onProductPress,
      onRemoveFavorite,
      onToggleFavorite,
    ],
  );

  return (
    <FlatList
      style={styles.list}
      key={columns}
      data={products}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      numColumns={columns}
      columnWrapperStyle={columns > 1 ? styles.row : undefined}
      contentContainerStyle={[
        styles.content,
        products.length === 0 && styles.emptyContent,
      ]}
      ItemSeparatorComponent={Separator}
      ListHeaderComponent={ListHeaderComponent}
      ListEmptyComponent={ListEmptyComponent}
      refreshControl={
        onRefresh ? (
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        ) : undefined
      }
    />
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
    width: '100%',
    minWidth: 0,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  emptyContent: {
    flexGrow: 1,
  },
  row: {
    gap: GRID_GAP,
    justifyContent: 'flex-start',
  },
  separator: {
    height: GRID_GAP,
  },
});
