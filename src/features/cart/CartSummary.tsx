import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { formatCurrency } from '../../shared/formatCurrency';
import { clearCart, selectCartItems, selectCartTotalPrice, selectCartTotalQuantity } from './cartSlice';
import { CartItemRow } from './CartItemRow';

// Phần 2: giỏ hàng (cartSlice)
export function CartSummary() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const totalQuantity = useAppSelector(selectCartTotalQuantity);
  const totalPrice = useAppSelector(selectCartTotalPrice);

  return (
    <section className="box">
      <h2>2. Giỏ hàng (cartSlice)</h2>

      {items.length === 0 ? (
        <p>Giỏ hàng trống. Bấm "Thêm vào giỏ" ở phần 1.</p>
      ) : (
        <>
          <table>
            <thead>
              <tr>
                <th>Sản phẩm</th>
                <th>Đơn giá</th>
                <th>Số lượng</th>
                <th>Thành tiền</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <CartItemRow key={item.id} item={item} />
              ))}
            </tbody>
          </table>

          <div className="cart-footer">
            <button type="button" onClick={() => dispatch(clearCart())}>
              Xoá tất cả
            </button>
            <p>
              Tổng số lượng: <b>{totalQuantity}</b> &nbsp;|&nbsp; Tổng tiền:{' '}
              <b className="price">{formatCurrency(totalPrice)}</b>
            </p>
          </div>
        </>
      )}
    </section>
  );
}
