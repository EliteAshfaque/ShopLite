import favoritesReducer, {
  removeFavorite,
  toggleFavorite,
} from '@/store/slices/favoritesSlice';
import { loadProducts } from '@/store/slices/productsSlice';
import type { Product } from '@/types/product';

const catalog: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'Noise-cancelling headphones.',
    price: 59.99,
    image: 'https://example.com/headphones.jpg',
  },
];

describe('favorites slice', () => {
  it('adds a product to favorites', () => {
    const state = favoritesReducer(undefined, toggleFavorite('1'));

    expect(state.ids).toEqual(['1']);
  });

  it('removes a product from favorites', () => {
    const added = favoritesReducer(undefined, toggleFavorite('1'));
    const removed = favoritesReducer(added, removeFavorite('1'));

    expect(removed.ids).toEqual([]);
  });

  it('toggles a product off when it is already a favorite', () => {
    const added = favoritesReducer(undefined, toggleFavorite('2'));
    const removed = favoritesReducer(added, toggleFavorite('2'));

    expect(removed.ids).toEqual([]);
  });

  it('removes favorite ids that are no longer in the live catalog', () => {
    const added = favoritesReducer(undefined, toggleFavorite('99'));
    const synced = favoritesReducer(
      added,
      loadProducts.fulfilled({ products: catalog, source: 'live' }, '', undefined),
    );

    expect(synced.ids).toEqual([]);
  });

  it('keeps favorite ids when the catalog came from backup data', () => {
    const added = favoritesReducer(undefined, toggleFavorite('99'));
    const synced = favoritesReducer(
      added,
      loadProducts.fulfilled({ products: catalog, source: 'backup' }, '', undefined),
    );

    expect(synced.ids).toEqual(['99']);
  });
});