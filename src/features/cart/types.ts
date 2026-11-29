import type { Product } from '../products/types';

/** 1 dòng trong giỏ: thông tin sản phẩm cần hiển thị + số lượng */
export interface CartItem extends Pick<Product, 'id' | 'title' | 'price' | 'image' | 'stock'> {
  quantity: number;
}

export interface CartState {
  items: CartItem[];
}

export interface UpdateQuantityPayload {
  id: number;
  quantity: number;
}
