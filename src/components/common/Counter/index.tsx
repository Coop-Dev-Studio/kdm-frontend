// Styles
import styles from './styles.module.scss';

interface CounterProps {
  value: number;
  onChange: (value: number) => void;
}

function Counter(props: CounterProps) {
  const { value, onChange } = props;

  return (
    <div className={styles.counter}>
      <button
        type='button'
        aria-label='Уменьшить'
        onClick={() => onChange(Math.max(1, value - 1))}
      >
        −
      </button>
      <span>{value}</span>
      <button
        type='button'
        aria-label='Увеличить'
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  );
}

export default Counter;
