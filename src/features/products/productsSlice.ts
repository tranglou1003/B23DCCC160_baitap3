import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';
import { isProductList } from './types';
import type { Product, ProductsState } from './types';

export interface FetchProductsArg {
  /** true: gọi /api/products?fail=1 để thử nhánh rejected */
  simulateError?: boolean;
}

/**
 * createAsyncThunk<ReturnType, ArgType, ThunkApiConfig>
 * Tự sinh 3 action: products/fetchAll/pending | fulfilled | rejected
 */
export const fetchProducts = createAsyncThunk<
  Product[],
  FetchProductsArg | undefined,
  { state: RootState; rejectValue: string }
>(
  'products/fetchAll',
  async (arg, { rejectWithValue }) => {
    const url = arg?.simulateError ? '/api/products?fail=1' : '/api/products';
    try {
      const res = await fetch(url);
      if (!res.ok) {
        return rejectWithValue(`Không tải được danh sách sản phẩm (HTTP ${res.status})`);
      }
      const data: unknown = await res.json();
      if (!isProductList(data)) {
        return rejectWithValue('Dữ liệu sản phẩm trả về không hợp lệ');
      }
      return data;
    } catch (err) {
      return rejectWithValue(err instanceof Error ? err.message : 'Lỗi mạng không xác định');
    }
  },
  {
    // Không gọi trùng khi đang tải (ví dụ StrictMode chạy effect 2 lần)
    condition: (_arg, { getState }) => getState().products.status !== 'loading',
  },
);

const initialState: ProductsState = {
  items: [],
  status: 'idle',
  error: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload; // đã được suy ra kiểu Product[]
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? action.error.message ?? 'Đã xảy ra lỗi';
      });
  },
});

// Selector
export const selectProductsState = (state: RootState) => state.products;

export default productsSlice.reducer;
