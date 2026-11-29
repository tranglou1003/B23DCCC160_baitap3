import { useAppDispatch } from '../../app/hooks';
import { formatCurrency } from '../../shared/formatCurrency';
import { removeItem, updateQuantity } from './cartSlice';
import type { CartItem } from './types';

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const dispatch = useAppDispatch();

  const changeQuantity = (quantity: number) => {
    dispatch(updateQuantity({ id: item.id, quantity }));
  };

  return (
    <tr>
      <td>
        <div className="cart-product">
          <img src={item.image} alt={item.title} />
          {item.title}
        </div>
      </td>
      <td>{formatCurrency(item.price)}</td>
      <td>
        <button type="button" onClick={() => changeQuantity(item.quantity - 1)}>
          −
        </button>
        <input
          type="number"
          className="qty-input"
          min={1}
          max={item.stock}
          value={item.quantity}
          onChange={(e) => {
            const value = e.target.valueAsNumber;
            if (Number.isNaN(value) || value < 1) return;
            changeQuantity(value);
          }}
        />
        <button
          type="button"
          disabled={item.quantity >= item.stock}
          onClick={() => changeQuantity(item.quantity + 1)}
        >
          +
        </button>
      </td>
      <td>{formatCurrency(item.price * item.quantity)}</td>
      <td>
        <button type="button" className="btn-remove" onClick={() => dispatch(removeItem(item.id))}>
          Xoá
        </button>
      </td>
    </tr>
  );
}
