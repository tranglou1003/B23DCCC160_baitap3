import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '../features/cart/cartSlice';
import productsReducer from '../features/products/productsSlice';
import { productsApi } from '../features/products/productsApi';
import { loggerMiddleware } from './loggerMiddleware';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productsReducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  // getDefaultMiddleware() đã có sẵn thunk + kiểm tra immutable/serializable
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware, loggerMiddleware),
  // Redux DevTools được bật mặc định; đặt tên để dễ nhận ra trong extension
  devTools: { name: 'BT3 – Giỏ hàng Redux Toolkit' },
});

// Kiểu được suy ra tự động từ store, không viết tay
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
