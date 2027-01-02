import { useMemo } from 'react';

import { GRID_GAP } from '@/constants/layout';
import { spacing } from '@/constants/spacing';
import { useCatalogLayout } from '@/hooks/useCatalogLayout';
import { useProductColumns } from '@/hooks/useProductColumns';
import { getProductCardWidth } from '@/utils/productGridLayout';

export function useProductCardWidth(): number {
  const { contentWidth } = useCatalogLayout();
  const columns = useProductColumns();

  return useMemo(
    () => getProductCardWidth(contentWidth, columns, GRID_GAP, spacing.lg),
    [columns, contentWidth],
  );
}
