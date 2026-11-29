import { useState } from 'react';
import { formatCurrency } from '../../shared/formatCurrency';
import { useGetProductsQuery } from './productsApi';

// Phần 3: thử lấy sản phẩm bằng RTK Query
export function ProductTable() {
  const [fail, setFail] = useState(false);
  const { currentData, isFetching, isError, refetch, fulfilledTimeStamp } = useGetProductsQuery(fail);

  const status = isFetching ? 'loading' : isError ? 'failed' : currentData ? 'succeeded' : 'idle';

  const handleReload = () => {
    if (fail) {
      setFail(false); // đổi tham số -> RTK Query tự gọi lại API (hoặc lấy từ cache)
    } else {
      void refetch();
    }
  };

  return (
    <section className="box">
      <h2>3. Danh sách sản phẩm (RTK Query)</h2>
      <p className="note">Phần này dùng cache riêng của RTK Query (state.productsApi), độc lập với phần 1.</p>

      <div className="buttons">
        <button type="button" disabled={isFetching} onClick={handleReload}>
          Tải lại (refetch)
        </button>
        <button type="button" disabled={isFetching} onClick={() => setFail(true)}>
          Thử lỗi API
        </button>
        <span>
          Trạng thái: <b className={`status-${status}`}>{status}</b>
        </span>
        {fulfilledTimeStamp && !isError && (
          <span className="note">Cập nhật lúc: {new Date(fulfilledTimeStamp).toLocaleTimeString('vi-VN')}</span>
        )}
      </div>

      {isFetching && <p>Đang tải dữ liệu...</p>}
      {!isFetching && isError && (
        <p className="error">Lỗi: không tải được dữ liệu. Bấm "Tải lại (refetch)" để tải lại.</p>
      )}
      {!isFetching && currentData && (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên sản phẩm</th>
              <th>Danh mục</th>
              <th>Giá</th>
              <th>Kho</th>
            </tr>
          </thead>
          <tbody>
            {currentData.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.title}</td>
                <td>{p.category}</td>
                <td>{formatCurrency(p.price)}</td>
                <td>{p.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
