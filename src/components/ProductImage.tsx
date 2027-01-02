import { useState } from 'react';
import { StyleSheet, View, type ImageStyle, type StyleProp } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '@/constants/colors';

const IMAGE_PLACEHOLDER = '#ECECF0';

interface ProductImageProps {
  uri: string;
  accessibilityLabel: string;
  style?: StyleProp<ImageStyle>;
  resizeMode?: 'cover' | 'contain' | 'stretch' | 'repeat' | 'center';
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
      contentFit={resizeMode === 'center' ? 'contain' : resizeMode}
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
