import { useState } from 'react';
import { StyleSheet, View, type ImageStyle, type StyleProp } from 'react-native';
import { Image, type ImageContentFit } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '@/constants/colors';

const IMAGE_PLACEHOLDER = '#ECECF0';

type ResizeMode = 'cover' | 'contain' | 'stretch' | 'repeat' | 'center';

interface ProductImageProps {
  uri: string;
  accessibilityLabel: string;
  style?: StyleProp<ImageStyle>;
  resizeMode?: ResizeMode;
}

function toContentFit(resizeMode: ResizeMode): ImageContentFit {
  switch (resizeMode) {
    case 'contain':
    case 'center':
      return 'contain';
    case 'stretch':
      return 'fill';
    case 'repeat':
      return 'none';
    default:
      return 'cover';
  }
}

export function ProductImage({
  uri,
  accessibilityLabel,
  style,
  resizeMode = 'cover',
}: ProductImageProps) {
  const [failedUri, setFailedUri] = useState<string | null>(null);
  const failed = failedUri === uri;

  if (failed || !uri) {
    return (
      <View
        style={[styles.placeholder, style]}
        accessibilityRole="image"
        accessibilityLabel={`${accessibilityLabel}, image unavailable`}
      >
        <Ionicons name="image-outline" size={32} color={colors.secondaryText} />
      </View>
    );
  }

  return (
    <Image
      source={{ uri }}
      style={style}
      contentFit={toContentFit(resizeMode)}
      transition={280}
      cachePolicy="memory-disk"
      accessibilityLabel={accessibilityLabel}
      onError={() => setFailedUri(uri)}
    />
  );
}

const styles = StyleSheet.create({
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: IMAGE_PLACEHOLDER,
  },
});
