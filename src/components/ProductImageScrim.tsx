import { StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export function ProductImageScrim() {
  return (
    <LinearGradient
      colors={['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.22)']}
      style={styles.scrim}
      pointerEvents="none"
    />
  );
}

const styles = StyleSheet.create({
  scrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
});
