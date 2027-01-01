import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { catalogIdsFromLoad } from '@/types/catalog';
import { loadProducts } from '@/store/slices/productsSlice';

export interface CartItem {
  productId: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<string>) => {
      const productId = action.payload;
      const item = state.items.find((entry) => entry.productId === productId);

      if (item) {
        item.quantity += 1;
        return;
      }

      state.items.push({ productId, quantity: 1 });
    },
    setQuantity: (
      state,
      action: PayloadAction<{ productId: string; quantity: number }>,
    ) => {
      const { productId, quantity } = action.payload;

      if (quantity <= 0) {
        state.items = state.items.filter((item) => item.productId !== productId);
        return;
      }

      const item = state.items.find((entry) => entry.productId === productId);

      if (item) {
        item.quantity = quantity;
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.productId !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loadProducts.fulfilled, (state, action) => {
      if (action.payload.source !== 'live') {
        return;
      }

      const catalogIds = catalogIdsFromLoad(action.payload);
      state.items = state.items.filter((item) => catalogIds.has(item.productId));
    });
  },
});

export const { addToCart, setQuantity, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
