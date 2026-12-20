// Styles
import styles from './styles.module.scss';

interface RangeProps {
  min: number;
  max: number;
  valueMin: number;
  valueMax: number;
  onChange: (next: { min: number; max: number }) => void;
}

function Range(props: RangeProps) {
  const { min, max, valueMin, valueMax, onChange } = props;

  return (
    <div className={styles.range}>
      <label>
        От
        <input
          type='range'
          min={min}
          max={max}
          value={valueMin}
          aria-label='Цена от'
          onChange={(event) =>
            onChange({
              min: Math.min(Number(event.target.value), valueMax),
              max: valueMax,
            })
          }
        />
      </label>
      <label>
        До
        <input
          type='range'
          min={min}
          max={max}
          value={valueMax}
          aria-label='Цена до'
          onChange={(event) =>
            onChange({
              min: valueMin,
              max: Math.max(Number(event.target.value), valueMin),
            })
          }
        />
      </label>
    </div>
  );
}

export default Range;
