import { useAppSelector } from '../../store/hooks';
import { selectCartProducts, selectTotalPrice } from '../../store/selectors/cartSelectors';
import { CartItem } from './CartItem';

export function Cart() {
  const items = useAppSelector(selectCartProducts);
  const totalPrice = useAppSelector(selectTotalPrice);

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
