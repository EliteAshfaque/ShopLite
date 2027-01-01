import { create } from 'axios';

export const PRODUCTS_URL = 'https://mocki.io/v1/c53fb45e-5085-487a-afac-0295f62fb86e';

/** Used when the assignment mock endpoint is down but the device still has network. */
export const PRODUCTS_NETWORK_FALLBACK_URL =
  'https://raw.githubusercontent.com/EliteAshfaque/ShopLite/main/src/services/recoveredCatalog.json';

export const apiClient = create({
  timeout: 8000,
  headers: {
    Accept: 'application/json',
  },
});
