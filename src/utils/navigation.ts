import { router } from 'expo-router';

export function openProduct(productId: string) {
  router.push(`/product/${productId}`);
}

export function goBackOrHome() {
  if (router.canGoBack()) {
    router.back();
    return;
  }

  router.replace('/');
}
