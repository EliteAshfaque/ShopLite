import { Platform, useWindowDimensions } from 'react-native';

import { DESKTOP_SIDEBAR_BREAKPOINT } from '@/constants/layout';

export function useCatalogLayout() {
  const { width } = useWindowDimensions();
  const useSidebar = Platform.OS === 'web' && width >= DESKTOP_SIDEBAR_BREAKPOINT;

  return { useSidebar, contentWidth: useSidebar ? width - 240 : width };
}
