import { useAppSelector } from '../../../store/hooks';
import { selectTotalCount, selectTotalPrice } from '../../../store/selectors/cartSelectors';
import styles from './CartSummary.module.css';

export function CartSummary() {
  const totalCount = useAppSelector(selectTotalCount);
  const totalPrice = useAppSelector(selectTotalPrice);

  return (
    <div className={styles.summary} aria-label="Cart summary">
      <span>Items: {totalCount}</span>
      <span className={styles.divider} aria-hidden="true">
        ·
      </span>
      <span className={styles.total}>Total: ${totalPrice.toFixed(2)}</span>
    </div>
  );
}
