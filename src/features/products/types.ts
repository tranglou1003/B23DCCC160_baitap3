export interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
  stock: number;
}

export type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export interface ProductsState {
  items: Product[];
  status: RequestStatus;
  error: string | null;
}

/** Type guard: kiểm tra dữ liệu JSON (unknown) đúng dạng Product[] – không cần dùng any */
function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === 'number' &&
    typeof v.title === 'string' &&
    typeof v.price === 'number' &&
    typeof v.category === 'string' &&
    typeof v.image === 'string' &&
    typeof v.stock === 'number'
  );
}

export function isProductList(value: unknown): value is Product[] {
  return Array.isArray(value) && value.every(isProduct);
}
