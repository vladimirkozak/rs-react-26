import styles from './Counter.module.css';

interface CounterProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

export function Counter({ quantity, onIncrement, onDecrement }: CounterProps) {
  return (
    <div className={styles.counter}>
      <button
        type="button"
        className={styles.button}
        onClick={onDecrement}
        aria-label="Decrease quantity"
      >
        -
      </button>
      <span className={styles.value}>{quantity}</span>
      <button
        type="button"
        className={styles.button}
        onClick={onIncrement}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
