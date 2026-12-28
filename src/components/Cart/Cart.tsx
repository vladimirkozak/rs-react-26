import { Link } from 'react-router';
import { useAppSelector } from '../../store/hooks';
import { selectCartProducts, selectTotalPrice } from '../../store/selectors/cartSelectors';
import { CartItem } from './CartItem';

export function Cart() {
  const cartItems = useAppSelector((state) => state.cart.items);
  const status = useAppSelector((state) => state.products.status);
  const items = useAppSelector(selectCartProducts);
  const totalPrice = useAppSelector(selectTotalPrice);

  if (cartItems.length === 0) {
    return (
      <div>
        <h2>Cart</h2>
        <p>Your cart is empty</p>
        <Link to="/">Go to products</Link>
      </div>
    );
  }

  if (status === 'idle' || status === 'loading') {
    return <p>Loading...</p>;
  }

  if (status === 'failed') {
    return <p role="alert">Failed to load products</p>;
  }

  return (
    <div>
      <h2>Cart</h2>
      <ul>
        {items.map((product) => (
          <CartItem key={product.id} item={product} />
        ))}
      </ul>
      <p>Total: {totalPrice.toFixed(2)}</p>
    </div>
  );
}
