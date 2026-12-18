import { Star } from 'lucide-react';
import styles from './styles.module.scss';

const STAR_COUNT = 5;

function fillAt(value: number, index: number) {
  return Math.min(1, Math.max(0, value - index));
}

export default function Rating({
  value,
  count,
}: {
  value: number;
  count?: number;
}) {
  return (
    <p className={styles.rating}>
      <span className={styles.stars} aria-hidden>
        {Array.from({ length: STAR_COUNT }, (_, index) => {
          const fill = fillAt(value, index);
          return (
            <span className={styles.star} data-fill={fill} data-testid='star' key={index}>
              <Star size={16} className={styles.empty} />
              <span className={styles.clip} style={{ width: `${fill * 100}%` }}>
                <Star size={16} fill='currentColor' />
              </span>
            </span>
          );
        })}
      </span>
      <span>
        {value}/5{count !== undefined ? ` (${count})` : ''}
      </span>
    </p>
  );
}
