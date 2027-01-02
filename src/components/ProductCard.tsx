import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { ProductImage } from '@/components/ProductImage';
import { ProductImageScrim } from '@/components/ProductImageScrim';
import { ProductPriceTag } from '@/components/ProductPriceTag';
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
  cardWidth?: number;
}

const IMAGE_PLACEHOLDER = '#ECECF0';
const TITLE_BLOCK_HEIGHT = typography.lineHeight.sm * 2 + spacing.xs;

function ProductCardComponent({
  product,
  onPress,
  isFavorite = false,
  onToggleFavorite,
  onRemoveFavorite,
  imageAspectRatio = 1,
  cardWidth,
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
    <View style={[styles.wrapper, cardWidth !== undefined && { width: cardWidth }]}>
      <Pressable
        onPress={() => onPress(product)}
        style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
        accessibilityRole="button"
        accessibilityLabel={`${product.name}, ${priceLabel}`}
        accessibilityHint="Opens product details"
      >
        <View style={[styles.imageStage, { aspectRatio: imageAspectRatio }]}>
          <ProductImage
            uri={product.image}
            style={styles.image}
            accessibilityLabel={`${product.name} image`}
          />
          <ProductImageScrim />
        </View>
        <View style={styles.content}>
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>
          <ProductPriceTag label={priceLabel} />
        </View>
      </Pressable>
      {showHeart ? (
        <Pressable
          onPress={handleHeartPress}
          style={({ pressed }) => [
            styles.heartButton,
            filled && styles.heartButtonActive,
            pressed && styles.heartPressed,
          ]}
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
            size={17}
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
  cardPressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.97,
  },
  imageStage: {
    width: '100%',
    backgroundColor: IMAGE_PLACEHOLDER,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    gap: spacing.md,
  },
  name: {
    minHeight: TITLE_BLOCK_HEIGHT,
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semibold,
    color: colors.primaryText,
    lineHeight: typography.lineHeight.sm,
    letterSpacing: -0.2,
  },
  heartButton: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255, 255, 255, 0.8)',
    ...shadows.header,
  },
  heartButtonActive: {
    backgroundColor: colors.surface,
  },
  heartPressed: {
    opacity: 0.88,
  },
});
