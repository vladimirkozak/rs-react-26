import { useAppDispatch } from '../../store/hooks';
import { decrementQuantity, incrementQuantity, removeFromCart } from '../../store/slices/cartSlice';
import type { CartProduct } from '../../types/cart';
import { Counter } from '../ui/Counter/Counter';
import styles from './CartItem.module.css';

export function CartItem({ item }: { item: CartProduct }) {
  const dispatch = useAppDispatch();

  return (
    <li className={styles.item}>
      <div className={styles.info}>
        <div className={styles.imageWrapper}>
          <img className={styles.image} src={item.image} alt={item.title} />
        </div>
        <div className={styles.details}>
          <span className={styles.title}>{item.title}</span>
          <span className={styles.price}>${item.price.toFixed(2)}</span>
        </div>
      </div>

      <div className={styles.actions}>
        <Counter
          quantity={item.quantity}
          onIncrement={() => dispatch(incrementQuantity(item.id))}
          onDecrement={() => dispatch(decrementQuantity(item.id))}
        />
        <button
          type="button"
          className={styles.removeButton}
          onClick={() => dispatch(removeFromCart(item.id))}
        >
          Remove
        </button>
      </div>
    </li>
  );
}
