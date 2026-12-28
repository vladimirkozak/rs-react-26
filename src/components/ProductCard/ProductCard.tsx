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
    <li className={styles.card}>
      <div className={styles.imageWrapper}>
        <img className={styles.image} src={product.image} alt={product.title} />
      </div>
      <h3 className={styles.title}>{product.title}</h3>
      <div className={styles.footer}>
        <span className={styles.price}>${product.price.toFixed(2)}</span>
        <button type="button" className={styles.addButton} onClick={handleAddToCart}>
          add to cart
        </button>
      </div>
    </li>
  );
}
