// Types & Interfaces
import type { Review } from '@/types/catalog';

// Styles
import styles from './styles.module.scss';

// Components
import { SlidersHorizontal } from 'lucide-react';
import Rating from '@/components/common/Rating';

interface ReviewListProps {
  items: Review[];
  total?: number;
  onWrite?: () => void;
}

function ReviewList(props: ReviewListProps) {
  const { items, total, onWrite } = props;
  const count = total ?? items.length;

  return (
    <div className={styles.list}>
      <div className={styles.head}>
        <h2>
          Все отзывы <span>({count})</span>
        </h2>
        <div className={styles.tools}>
          <button type='button' className={styles.filter} aria-label='Фильтр отзывов'>
            <SlidersHorizontal size={18} />
          </button>
          <button type='button' className={styles.write} onClick={onWrite}>
            Написать отзыв
          </button>
        </div>
      </div>
      {items.length === 0 ? <p>Отзывов пока нет.</p> : null}
      <ul>
        {items.map((review) => (
          <li key={review.id}>
            <Rating value={review.rating} />
            <strong>{review.author}</strong>
            <p>{review.text}</p>
            <time>{review.date}</time>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ReviewList;
