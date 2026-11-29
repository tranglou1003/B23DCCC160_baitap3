import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchProducts, selectProductsState } from './productsSlice';
import { ProductCard } from './ProductCard';

// Phần 1: lấy sản phẩm bằng createAsyncThunk
export function ProductList() {
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector(selectProductsState);

  // tự tải lần đầu khi mở trang
  useEffect(() => {
    if (status === 'idle') {
      void dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  return (
    <section className="box">
      <h2>1. Danh sách sản phẩm (createAsyncThunk)</h2>

      <div className="buttons">
        <button type="button" disabled={status === 'loading'} onClick={() => dispatch(fetchProducts())}>
          Tải sản phẩm
        </button>
        <button
          type="button"
          disabled={status === 'loading'}
          onClick={() => dispatch(fetchProducts({ simulateError: true }))}
        >
          Thử lỗi API
        </button>
        <span>
          Trạng thái: <b className={`status-${status}`}>{status}</b>
        </span>
      </div>

      {status === 'loading' && <p>Đang tải dữ liệu...</p>}
      {status === 'failed' && (
        <p className="error">Lỗi: {error}. Bấm "Tải sản phẩm" để tải lại.</p>
      )}
      {status === 'succeeded' && (
        <div className="product-grid">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
