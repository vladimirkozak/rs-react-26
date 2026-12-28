import { useAppSelector } from '../../../store/hooks';
import { selectTotalCount, selectTotalPrice } from '../../../store/selectors/cartSelectors';

export function CartSummary() {
  const totalCount = useAppSelector(selectTotalCount);
  const totalPrice = useAppSelector(selectTotalPrice);

  return (
    <div aria-label="Cart summary">
      <span>Items: {totalCount}</span>
      {' · '}
      <span>Total: {totalPrice.toFixed(2)}</span>
    </div>
  );
}
