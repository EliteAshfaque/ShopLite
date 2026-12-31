import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { ProductImage } from '@/components/ProductImage';
import { colors } from '@/constants/colors';
import { radius, shadows, spacing } from '@/constants/spacing';
import { typography } from '@/constants/typography';
import type { Product } from '@/types/product';
import { formatPrice } from '@/utils/formatPrice';

interface ProductCardProps {
  product: Product;
  onPress: (product: Product) => void;
  isFavorite?: boolean;
  onToggleFavorite?: (product: Product) => void;
  onRemoveFavorite?: (product: Product) => void;
  imageAspectRatio?: number;
}

function ProductCardComponent({
  product,
  onPress,
  isFavorite = false,
  onToggleFavorite,
  onRemoveFavorite,
  imageAspectRatio = 1,
}: ProductCardProps) {
  const priceLabel = formatPrice(product.price);
  const showHeart = Boolean(onToggleFavorite || onRemoveFavorite);
  const filled = isFavorite || Boolean(onRemoveFavorite);

  const handleHeartPress = () => {
    if (onRemoveFavorite) {
      onRemoveFavorite(product);
      return;
    }

    onToggleFavorite?.(product);
  };

  return (
    <View style={styles.wrapper}>
      <Pressable
        onPress={() => onPress(product)}
        style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
        accessibilityRole="button"
        accessibilityLabel={`${product.name}, ${priceLabel}`}
        accessibilityHint="Opens product details"
      >
        <View style={styles.imageWrap}>
          <ProductImage
            uri={product.image}
            style={[styles.image, { aspectRatio: imageAspectRatio }]}
            accessibilityLabel={`${product.name} image`}
          />
        </View>
        <View style={styles.content}>
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>
          <Text style={styles.price}>{priceLabel}</Text>
        </View>
      </Pressable>
      {showHeart ? (
        <Pressable
          onPress={handleHeartPress}
          style={({ pressed }) => [styles.heartButton, pressed && styles.cardPressed]}
          accessibilityRole="button"
          accessibilityLabel={
            filled
              ? `Remove ${product.name} from favorites`
              : `Add ${product.name} to favorites`
          }
          accessibilityHint="Toggles favorite status"
        >
          <Ionicons
            name={filled ? 'heart' : 'heart-outline'}
            size={18}
            color={colors.favorite}
          />
        </Pressable>
      ) : null}
    </View>
  );
}

export const ProductCard = memo(ProductCardComponent);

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
  cardPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.995 }],
  },
  imageWrap: {
    padding: spacing.sm,
    paddingBottom: 0,
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: radius.md,
    backgroundColor: '#ECECF0',
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    gap: spacing.xs,
  },
  name: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semibold,
    color: colors.primaryText,
    lineHeight: typography.lineHeight.sm,
  },
  price: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    color: colors.primary,
  },
  heartButton: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.header,
  },
});
