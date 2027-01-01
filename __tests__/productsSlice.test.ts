import { configureStore } from '@reduxjs/toolkit';

import { fetchProducts } from '@/services/productService';
import productsReducer, { loadProducts } from '@/store/slices/productsSlice';
import type { Product } from '@/types/product';

jest.mock('@/services/productService', () => ({
  fetchProducts: jest.fn(),
}));

const catalog: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'Noise-cancelling headphones.',
    price: 59.99,
    image: 'https://example.com/headphones.jpg',
  },
];

describe('products slice', () => {
  beforeEach(() => {
    jest.mocked(fetchProducts).mockReset();
  });

  it('stores products when the request succeeds', async () => {
    jest.mocked(fetchProducts).mockResolvedValue({ products: catalog, source: 'live' });

    const store = configureStore({ reducer: { products: productsReducer } });
    await store.dispatch(loadProducts());

    expect(store.getState().products.items).toEqual(catalog);
    expect(store.getState().products.source).toBe('live');
    expect(store.getState().products.status).toBe('succeeded');
    expect(store.getState().products.error).toBeNull();
  });

  it('records backup catalog metadata when fallback data is used', async () => {
    jest.mocked(fetchProducts).mockResolvedValue({ products: catalog, source: 'backup' });

    const store = configureStore({ reducer: { products: productsReducer } });
    await store.dispatch(loadProducts());

    expect(store.getState().products.items).toEqual(catalog);
    expect(store.getState().products.source).toBe('backup');
    expect(store.getState().products.status).toBe('succeeded');
  });

  it('stores the error when the request fails', async () => {
    jest.mocked(fetchProducts).mockRejectedValue(new Error('Network error'));

    const store = configureStore({ reducer: { products: productsReducer } });
    await store.dispatch(loadProducts());

    expect(store.getState().products.items).toEqual([]);
    expect(store.getState().products.status).toBe('failed');
    expect(store.getState().products.error).toContain('Network error');
  });
});