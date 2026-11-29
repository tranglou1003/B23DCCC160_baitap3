import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { formatCurrency } from '../../shared/formatCurrency';
import { addItem, selectCartQuantityById } from '../cart/cartSlice';
import type { Product } from './types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const inCart = useAppSelector((state) => selectCartQuantityById(state, product.id));
  const soldOut = inCart >= product.stock;

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p className="price">{formatCurrency(product.price)}</p>
      <p className="stock">Kho: {product.stock - inCart}</p>
      <button type="button" disabled={soldOut} onClick={() => dispatch(addItem(product))}>
        {soldOut ? 'Hết hàng' : 'Thêm vào giỏ'}
      </button>
    </div>
  );
}
