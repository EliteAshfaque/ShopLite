import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/constants/colors';
import { componentHeights, spacing } from '@/constants/spacing';
import { typography } from '@/constants/typography';
import { useCatalogLayout } from '@/hooks/useCatalogLayout';

export default function TabsLayout() {
  const { useSidebar } = useCatalogLayout();
  const insets = useSafeAreaInsets();
  const tabBarBottomPadding =
    Platform.OS === 'web'
      ? Math.max(insets.bottom, spacing.sm)
      : Math.max(insets.bottom, spacing.xs);
  const tabBarHeight = componentHeights.tabBar + tabBarBottomPadding;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.secondaryText,
        tabBarStyle: useSidebar
          ? { display: 'none' }
          : {
              backgroundColor: colors.surface,
              borderTopColor: colors.border,
              borderTopWidth: 1,
              paddingTop: spacing.xs,
              paddingBottom: tabBarBottomPadding,
              height: tabBarHeight,
              overflow: 'visible',
            },
        tabBarItemStyle: {
          paddingTop: 0,
          paddingBottom: 0,
          justifyContent: 'center',
        },
        tabBarIconStyle: {
          marginTop: 0,
        },
        tabBarLabelStyle: {
          fontSize: typography.size.xs,
          fontWeight: typography.weight.medium,
          lineHeight: 16,
          marginTop: 2,
          marginBottom: 0,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Products',
          tabBarAccessibilityLabel: 'Products',
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-outline" size={22} color={String(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Favorites',
          tabBarAccessibilityLabel: 'Favorites',
          tabBarIcon: ({ color }) => (
            <Ionicons name="heart-outline" size={22} color={String(color)} />
          ),
        }}
      />
    </Tabs>
  );
}
