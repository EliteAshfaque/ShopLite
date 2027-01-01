import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { fetchProducts } from '@/services/productService';
import type { CatalogLoadResult, CatalogSource } from '@/types/catalog';
import { getErrorMessage } from '@/utils/getErrorMessage';

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

interface ProductsState {
  items: CatalogLoadResult['products'];
  source: CatalogSource | null;
  status: RequestStatus;
  error: string | null;
}

const initialState: ProductsState = {
  items: [],
  source: null,
  status: 'idle',
  error: null,
};

export const loadProducts = createAsyncThunk(
  'products/load',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchProducts();
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.products;
        state.source = action.payload.source;
      })
      .addCase(loadProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error =
          typeof action.payload === 'string'
            ? action.payload
            : 'Unable to load products.';
      });
  },
});

export default productsSlice.reducer;
