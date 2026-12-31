import { useAppSelector } from '@/store/hooks';

export function useFavoriteIds() {
  return useAppSelector((state) => state.favorites.ids);
}
