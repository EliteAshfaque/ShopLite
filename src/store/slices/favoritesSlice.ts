import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { catalogIdsFromLoad } from '@/types/catalog';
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
      if (action.payload.source !== 'live') {
        return;
      }

      const catalogIds = catalogIdsFromLoad(action.payload);
      state.ids = state.ids.filter((id) => catalogIds.has(id));
    });
  },
});

export const { toggleFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
