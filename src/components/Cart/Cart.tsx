import { useAppSelector } from '../../store/hooks';
import { CartItem } from './CartItem';

export function Cart() {
  const { items } = useAppSelector((state) => state.cart);

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      <h2>Cart</h2>
      <ul>
        {items.map((product) => (
          <CartItem key={product.id} product={product} />
        ))}
      </ul>
      <p>Total: {totalPrice.toFixed(2)}</p>
    </div>
  );
}
