import { StyleSheet, View } from 'react-native';

import { Skeleton } from '@/components/Skeleton';
import { colors } from '@/constants/colors';
import { radius, shadows, spacing } from '@/constants/spacing';

interface ProductCardSkeletonProps {
  imageAspectRatio?: number;
  cardWidth?: number;
}

export function ProductCardSkeleton({
  imageAspectRatio = 1,
  cardWidth,
}: ProductCardSkeletonProps) {
  return (
    <View style={[styles.wrapper, cardWidth !== undefined && { width: cardWidth }]}>
      <View style={styles.card}>
        <Skeleton style={[styles.imageStage, { aspectRatio: imageAspectRatio }]} />
        <View style={styles.content}>
          <Skeleton style={styles.nameLine} />
          <Skeleton style={styles.nameLineShort} />
          <Skeleton style={styles.priceChip} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexGrow: 0,
    flexShrink: 0,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    ...shadows.product,
  },
  imageStage: {
    width: '100%',
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    gap: spacing.md,
  },
  nameLine: {
    height: 12,
    borderRadius: radius.sm,
    width: '90%',
  },
  nameLineShort: {
    height: 12,
    borderRadius: radius.sm,
    width: '62%',
  },
  priceChip: {
    height: 28,
    width: 88,
    borderRadius: radius.sm,
  },
});
