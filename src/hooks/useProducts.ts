import { useCallback, useEffect } from 'react';

import { useIsOffline } from '@/hooks/useIsOffline';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { loadProducts } from '@/store/slices/productsSlice';

const DEFAULT_ERROR = 'Unable to load products.';

export function useProducts() {
  const dispatch = useAppDispatch();
  const isOffline = useIsOffline();
  const { items, status, error, source } = useAppSelector((state) => state.products);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(loadProducts());
    }
  }, [dispatch, status]);

  const refresh = useCallback(() => {
    dispatch(loadProducts());
  }, [dispatch]);

  return {
    products: items,
    catalogSource: source,
    isUsingBackupCatalog: source === 'backup',
    showOfflineCatalogNotice:
      source === 'backup' || (isOffline && status === 'succeeded' && items.length > 0),
    isLoading: status === 'loading' && items.length === 0,
    isRefreshing: status === 'loading' && items.length > 0,
    isError: status === 'failed',
    errorMessage: error ?? DEFAULT_ERROR,
    refresh,
  };
}
