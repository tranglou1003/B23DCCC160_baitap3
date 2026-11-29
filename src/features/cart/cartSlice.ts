import { createSelector, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';
import type { Product } from '../products/types';
import type { CartState, UpdateQuantityPayload } from './types';

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    /** Thêm 1 sản phẩm; nếu đã có trong giỏ thì tăng số lượng (không vượt tồn kho) */
    addItem(state, action: PayloadAction<Product>) {
      const { id, title, price, image, stock } = action.payload;
      const existing = state.items.find((item) => item.id === id);
      if (existing) {
        if (existing.quantity < existing.stock) existing.quantity += 1;
        return;
      }
      if (stock > 0) {
        state.items.push({ id, title, price, image, stock, quantity: 1 });
      }
    },

    /** Xoá hẳn 1 sản phẩm khỏi giỏ theo id */
    removeItem(state, action: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    /** Cập nhật số lượng; <= 0 thì xoá khỏi giỏ, > tồn kho thì giới hạn bằng tồn kho */
    updateQuantity(state, action: PayloadAction<UpdateQuantityPayload>) {
      const { id, quantity } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (!item || !Number.isFinite(quantity)) return;

      const next = Math.floor(quantity);
      if (next <= 0) {
        state.items = state.items.filter((i) => i.id !== id);
      } else {
        item.quantity = Math.min(next, item.stock);
      }
    },

    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;

// ===== Selectors =====
// Tổng số lượng / tổng tiền là dữ liệu suy ra -> tính bằng selector (memoized)
// thay vì lưu trùng trong state, tránh lệch dữ liệu.
export const selectCartItems = (state: RootState) => state.cart.items;

export const selectCartTotalQuantity = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.quantity, 0),
);

export const selectCartTotalPrice = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0),
);

export const selectCartQuantityById = (state: RootState, id: number): number =>
  state.cart.items.find((item) => item.id === id)?.quantity ?? 0;

export default cartSlice.reducer;
