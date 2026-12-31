import { StyleSheet, View } from 'react-native';

import { Skeleton } from '@/components/Skeleton';
import { colors } from '@/constants/colors';
import { radius, shadows, spacing } from '@/constants/spacing';

interface ProductCardSkeletonProps {
  imageAspectRatio?: number;
}

export function ProductCardSkeleton({
  imageAspectRatio = 1,
}: ProductCardSkeletonProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <View style={styles.imageWrap}>
          <Skeleton style={[styles.image, { aspectRatio: imageAspectRatio }]} />
        </View>
        <View style={styles.content}>
          <Skeleton style={styles.nameLine} />
          <Skeleton style={styles.nameLineShort} />
          <Skeleton style={styles.priceLine} />
        </View>
      </View>
      <Skeleton style={styles.heart} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  imageWrap: {
    padding: spacing.sm,
    paddingBottom: 0,
  },
  image: {
    width: '100%',
    borderRadius: radius.md,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    gap: spacing.xs,
  },
  nameLine: {
    height: 14,
    borderRadius: radius.sm,
    width: '92%',
  },
  nameLineShort: {
    height: 14,
    borderRadius: radius.sm,
    width: '64%',
  },
  priceLine: {
    height: 18,
    borderRadius: radius.sm,
    width: '40%',
    marginTop: spacing.xs,
  },
  heart: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    width: 32,
    height: 32,
    borderRadius: radius.pill,
  },
});
