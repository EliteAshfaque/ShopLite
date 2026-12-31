import { useAppSelector } from '@/store/hooks';

export function useCartItemCount() {
  return useAppSelector((state) =>
    state.cart.items.reduce((count, item) => count + item.quantity, 0),
  );
}
