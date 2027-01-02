import { Platform, useWindowDimensions } from 'react-native';

import { DESKTOP_SIDEBAR_BREAKPOINT, SIDEBAR_WIDTH } from '@/constants/layout';

export function useCatalogLayout() {
  const { width } = useWindowDimensions();
  const useSidebar = Platform.OS === 'web' && width >= DESKTOP_SIDEBAR_BREAKPOINT;

  return {
    useSidebar,
    contentWidth: useSidebar ? width - SIDEBAR_WIDTH : width,
  };
}
