import cartReducer, {
  addToCart,
  removeFromCart,
  setQuantity,
} from '@/store/slices/cartSlice';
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

describe('cart slice', () => {
  it('adds a product to the cart', () => {
    const state = cartReducer(undefined, addToCart('1'));

    expect(state.items).toEqual([{ productId: '1', quantity: 1 }]);
  });

  it('increments quantity when the same product is added again', () => {
    const once = cartReducer(undefined, addToCart('1'));
    const twice = cartReducer(once, addToCart('1'));

    expect(twice.items).toEqual([{ productId: '1', quantity: 2 }]);
  });

  it('removes a product from the cart', () => {
    const added = cartReducer(undefined, addToCart('1'));
    const removed = cartReducer(added, removeFromCart('1'));

    expect(removed.items).toEqual([]);
  });

  it('removes a product when quantity is set to zero', () => {
    const added = cartReducer(undefined, addToCart('1'));
    const updated = cartReducer(added, setQuantity({ productId: '1', quantity: 0 }));

    expect(updated.items).toEqual([]);
  });

  it('drops cart lines that are no longer in the live catalog', () => {
    const added = cartReducer(undefined, addToCart('99'));
    const synced = cartReducer(
      added,
      loadProducts.fulfilled({ products: catalog, source: 'live' }, '', undefined),
    );

    expect(synced.items).toEqual([]);
  });

  it('keeps cart lines when the catalog came from backup data', () => {
    const added = cartReducer(undefined, addToCart('99'));
    const synced = cartReducer(
      added,
      loadProducts.fulfilled({ products: catalog, source: 'backup' }, '', undefined),
    );

    expect(synced.items).toEqual([{ productId: '99', quantity: 1 }]);
  });
});