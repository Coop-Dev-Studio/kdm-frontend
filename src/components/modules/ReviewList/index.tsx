// Types & Interfaces
import type { Review } from '@/types/catalog';

// Styles
import styles from './styles.module.scss';

// Components
import Rating from '@/components/common/Rating';

interface ReviewListProps {
  items: Review[];
  onWrite?: () => void;
}

function ReviewList(props: ReviewListProps) {
  const { items, onWrite } = props;

  return (
    <div className={styles.list}>
      <button type='button' onClick={onWrite}>
        Написать отзыв
      </button>
      {items.length === 0 ? <p>Отзывов пока нет.</p> : null}
      <ul>
        {items.map((review) => (
          <li key={review.id}>
            <strong>{review.author}</strong>
            <Rating value={review.rating} />
            <p>{review.text}</p>
            <time>{review.date}</time>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ReviewList;
