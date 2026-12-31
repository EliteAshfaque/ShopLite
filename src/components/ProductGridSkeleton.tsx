import { FlatList, StyleSheet, View } from 'react-native';

import { ProductCardSkeleton } from '@/components/ProductCardSkeleton';
import { GRID_GAP } from '@/constants/layout';
import { spacing } from '@/constants/spacing';
import { useProductColumns } from '@/hooks/useProductColumns';

const PLACEHOLDER_IDS = ['sk-1', 'sk-2', 'sk-3', 'sk-4', 'sk-5', 'sk-6'];

interface ProductGridSkeletonProps {
  accessibilityLabel?: string;
}

export function ProductGridSkeleton({
  accessibilityLabel = 'Loading products',
}: ProductGridSkeletonProps) {
  const columns = useProductColumns();
  const imageAspectRatio = columns === 1 ? 3 / 2 : 1;

  return (
    <View
      style={styles.root}
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
    >
      <FlatList
        key={columns}
        data={PLACEHOLDER_IDS}
        keyExtractor={(item) => item}
        numColumns={columns}
        scrollEnabled={false}
        columnWrapperStyle={columns > 1 ? styles.row : undefined}
        contentContainerStyle={styles.content}
        ItemSeparatorComponent={Separator}
        renderItem={() => <ProductCardSkeleton imageAspectRatio={imageAspectRatio} />}
      />
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  row: {
    gap: GRID_GAP,
  },
  separator: {
    height: GRID_GAP,
  },
});
