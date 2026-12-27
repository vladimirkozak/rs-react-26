import { useAppDispatch } from '../../store/hooks';
import { addToCart } from '../../store/slices/cartSlice';
import type { Product } from '../../types/product';
import styles from './ProductCard.module.css';

export function ProductCard({ product }: { product: Product }) {
  const dispatch = useAppDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product.id));
  };

  return (
    <li>
      {product.title}
      <button type="button" className={styles.addButton} onClick={handleAddToCart}>
        add to cart
      </button>
    </li>
  );
}
