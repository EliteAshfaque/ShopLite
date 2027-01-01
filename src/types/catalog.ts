import type { Product } from '@/types/product';

export type CatalogSource = 'live' | 'backup';

export interface CatalogLoadResult {
  products: Product[];
  source: CatalogSource;
}

export function catalogIdsFromLoad(payload: CatalogLoadResult): Set<string> {
  return new Set(payload.products.map((product) => product.id));
}
