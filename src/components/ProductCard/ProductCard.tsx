import { useAppDispatch } from '../../store/hooks';
import { addToCart } from '../../store/slices/cartSlice';
import type { Product } from '../../types/product';

export function ProductCard({ product }: { product: Product }) {
  const dispatch = useAppDispatch();

  const handleAppToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <li>
      {product.title}
      <button onClick={handleAppToCart}>add to cart</button>
    </li>
  );
}
