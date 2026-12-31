import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { loadProducts } from '@/store/slices/productsSlice';

interface FavoritesState {
  ids: string[];
}

const initialState: FavoritesState = {
  ids: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const productId = action.payload;

      if (state.ids.includes(productId)) {
        state.ids = state.ids.filter((id) => id !== productId);
      } else {
        state.ids.push(productId);
      }
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.ids = state.ids.filter((id) => id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loadProducts.fulfilled, (state, action) => {
      const catalogIds = new Set(action.payload.map((product) => product.id));
      state.ids = state.ids.filter((id) => catalogIds.has(id));
    });
  },
});

export const { toggleFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
