import { useWindowDimensions } from 'react-native';

import {
  MOBILE_GRID_COLUMNS,
  TABLET_BREAKPOINT,
  TABLET_GRID_COLUMNS,
} from '@/constants/layout';

export function useProductColumns(): number {
  const { width } = useWindowDimensions();
  return width >= TABLET_BREAKPOINT ? TABLET_GRID_COLUMNS : MOBILE_GRID_COLUMNS;
}
