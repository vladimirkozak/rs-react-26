import { ProductCard } from '../ProductCard/ProductCard';
import { useAppSelector } from '../../store/hooks';
import styles from './ProductList.module.css';

export function ProductList() {
  const { items, status, error } = useAppSelector((state) => state.products);

  if (status === 'loading') {
    return <p className={styles.status}>Loading...</p>;
  }

  if (status === 'failed') {
    return <p className={styles.status}>Error: {error}</p>;
  }

  return (
    <ul className={styles.list}>
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </ul>
  );
}
