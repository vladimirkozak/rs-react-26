import { Link } from 'react-router';
import { useAppSelector } from '../../store/hooks';
import { selectCartProducts, selectTotalPrice } from '../../store/selectors/cartSelectors';
import { CartItem } from './CartItem';
import styles from './Cart.module.css';

export function Cart() {
  const cartItems = useAppSelector((state) => state.cart.items);
  const status = useAppSelector((state) => state.products.status);
  const items = useAppSelector(selectCartProducts);
  const totalPrice = useAppSelector(selectTotalPrice);

  if (cartItems.length === 0) {
    return (
      <div className={styles.container}>
        <h2 className={styles.heading}>Cart</h2>
        <div className={styles.empty}>
          <p>Your cart is empty</p>
          <Link to="/" className={styles.backLink}>
            Go to products
          </Link>
        </div>
      </div>
    );
  }

  if (status === 'idle' || status === 'loading') {
    return <p className={styles.status}>Loading...</p>;
  }

  if (status === 'failed') {
    return (
      <p role="alert" className={styles.status}>
        Failed to load products
      </p>
    );
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Cart</h2>
      <ul className={styles.list}>
        {items.map((product) => (
          <CartItem key={product.id} item={product} />
        ))}
      </ul>
      <div className={styles.footer}>
        <p className={styles.total}>Total: ${totalPrice.toFixed(2)}</p>
      </div>
    </div>
  );
}
