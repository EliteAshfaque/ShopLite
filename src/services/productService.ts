import { apiClient, PRODUCTS_URL } from '@/services/api';
import recoveredCatalog from '@/services/recoveredCatalog.json';
import type { Product } from '@/types/product';

interface ProductResponse {
  id: string | number;
  name: string;
  description: string;
  price: number;
  image: string;
}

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

export async function fetchProducts(): Promise<Product[]> {
  try {
    const response = await apiClient.get<unknown>(PRODUCTS_URL);
    return parseProductsResponse(response.data);
  } catch (error) {
    try {
      return parseProductsResponse(recoveredCatalog);
    } catch {
      throw error;
    }
  }
}
