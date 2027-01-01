import { apiClient, PRODUCTS_NETWORK_FALLBACK_URL, PRODUCTS_URL } from '@/services/api';
import recoveredCatalog from '@/services/recoveredCatalog.json';
import type { CatalogLoadResult } from '@/types/catalog';
import type { Product } from '@/types/product';
import { isDeviceOffline } from '@/utils/networkStatus';

interface ProductResponse {
  id: string | number;
  name: string;
  description: string;
  price: number;
  image: string;
}

const LIVE_CATALOG_URLS = [PRODUCTS_URL, PRODUCTS_NETWORK_FALLBACK_URL] as const;

function isProduct(value: unknown): value is ProductResponse {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const product = value as Record<string, unknown>;

  return (
    (typeof product.id === 'string' || typeof product.id === 'number') &&
    typeof product.name === 'string' &&
    typeof product.description === 'string' &&
    typeof product.price === 'number' &&
    typeof product.image === 'string'
  );
}

export function parseProductsResponse(data: unknown): Product[] {
  if (!Array.isArray(data)) {
    throw new Error('The product catalog response was not in the expected format.');
  }

  const products = data.filter(isProduct).map((product) => ({
    id: String(product.id),
    name: product.name,
    description: product.description,
    price: product.price,
    image: product.image,
  }));

  if (products.length === 0) {
    throw new Error('No products were returned by the catalog.');
  }

  return products;
}

async function fetchLiveCatalog(): Promise<Product[]> {
  let lastError: unknown;

  for (const url of LIVE_CATALOG_URLS) {
    try {
      const response = await apiClient.get<unknown>(url);
      return parseProductsResponse(response.data);
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError ?? new Error('Unable to load the product catalog.');
}

export async function fetchProducts(): Promise<CatalogLoadResult> {
  if (await isDeviceOffline()) {
    return {
      products: parseProductsResponse(recoveredCatalog),
      source: 'backup',
    };
  }

  try {
    return {
      products: await fetchLiveCatalog(),
      source: 'live',
    };
  } catch {
    return {
      products: parseProductsResponse(recoveredCatalog),
      source: 'backup',
    };
  }
}
