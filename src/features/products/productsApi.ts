import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Product } from './types';

// Thử dùng RTK Query để lấy danh sách sản phẩm
// tham số fail = true thì gọi API lỗi (để thử trạng thái lỗi)
export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], boolean>({
      query: (fail) => (fail ? 'products?fail=1' : 'products'),
    }),
  }),
});

export const { useGetProductsQuery } = productsApi;
