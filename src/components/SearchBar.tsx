import { useState } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type TextStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '@/constants/colors';
import { componentHeights, radius, spacing } from '@/constants/spacing';
import { typography } from '@/constants/typography';

interface SearchBarProps {
  value: string;
  onChangeText: (value: string) => void;
  disabled?: boolean;
}

export function SearchBar({ value, onChangeText, disabled = false }: SearchBarProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View
      style={[
        styles.container,
        focused && styles.containerFocused,
        disabled && styles.containerDisabled,
      ]}
    >
      <Ionicons
        name="search"
        size={18}
        color={focused ? colors.primary : colors.secondaryText}
      />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Search products..."
        placeholderTextColor={colors.placeholder}
        style={[styles.input, webInputReset]}
        editable={!disabled}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        clearButtonMode="while-editing"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        accessibilityLabel="Search products"
        accessibilityHint="Filters products by name"
      />
      {value.length > 0 ? (
        <Pressable
          onPress={() => onChangeText('')}
          style={({ pressed }) => [styles.clearButton, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
        >
          <Ionicons name="close-circle" size={18} color={colors.secondaryText} />
        </Pressable>
      ) : null}
    </View>
  );
}

const webInputReset: TextStyle | undefined =
  Platform.OS === 'web'
    ? ({ outlineStyle: 'none', outlineWidth: 0 } as unknown as TextStyle)
    : undefined;

const styles = StyleSheet.create({
  container: {
    minHeight: componentHeights.searchBar,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
  },
  containerFocused: {
    borderColor: colors.primary,
    backgroundColor: colors.surface,
  },
  containerDisabled: {
    opacity: 0.65,
  },
  input: {
    flex: 1,
    fontSize: typography.size.md,
    color: colors.primaryText,
    paddingVertical: spacing.sm,
  },
  clearButton: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
});
