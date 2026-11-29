import { useAppSelector } from './app/hooks';
import { CartSummary } from './features/cart/CartSummary';
import { selectCartTotalQuantity } from './features/cart/cartSlice';
import { ProductList } from './features/products/ProductList';
import { ProductTable } from './features/products/ProductTable';

export default function App() {
  const cartCount = useAppSelector(selectCartTotalQuantity);

  return (
    <div className="container">
      <header className="header">
        <h1>Cửa hàng mini</h1>
        <span>Giỏ hàng: {cartCount} sản phẩm</span>
      </header>

      <ProductList />
      <CartSummary />
      <ProductTable />
    </div>
  );
}
