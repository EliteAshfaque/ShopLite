import { useState } from 'react';
import { Image, StyleSheet, View, type ImageStyle, type StyleProp } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '@/constants/colors';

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
      resizeMode={resizeMode}
      accessibilityIgnoresInvertColors
      accessibilityLabel={accessibilityLabel}
      onError={() => setFailedUri(uri)}
    />
  );
}

const styles = StyleSheet.create({
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ECECF0',
  },
});
