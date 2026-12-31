import { create } from 'axios';

export const PRODUCTS_URL = 'https://mocki.io/v1/c53fb45e-5085-487a-afac-0295f62fb86e';

export const apiClient = create({
  timeout: 15000,
  headers: {
    Accept: 'application/json',
  },
});
