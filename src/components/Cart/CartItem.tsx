import { useAppDispatch } from '../../store/hooks';
import { decrementQuantity, incrementQuantity, removeFromCart } from '../../store/slices/cartSlice';
import type { CartItem as CartItemType } from '../../types/cart';
import { Counter } from '../ui/Counter/Counter';
import styles from './CartItem.module.css';

export function CartItem({ product }: { product: CartItemType }) {
  const dispatch = useAppDispatch();

  return (
    <li>
      <span>{product.title}</span>
      <Counter
        quantity={product.quantity}
        onIncrement={() => dispatch(incrementQuantity(product))}
        onDecrement={() => dispatch(decrementQuantity(product))}
      />
      <button
        type="button"
        className={styles.removeButton}
        onClick={() => dispatch(removeFromCart(product))}
      >
        Remove
      </button>
    </li>
  );
}
