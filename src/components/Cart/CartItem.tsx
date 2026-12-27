import { useAppDispatch } from '../../store/hooks';
import { decrementQuantity, incrementQuantity, removeFromCart } from '../../store/slices/cartSlice';
import type { CartProduct } from '../../types/cart';
import { Counter } from '../ui/Counter/Counter';
import styles from './CartItem.module.css';

export function CartItem({ item }: { item: CartProduct }) {
  const dispatch = useAppDispatch();

  return (
    <li>
      <span>{item.title}</span>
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
    </li>
  );
}
