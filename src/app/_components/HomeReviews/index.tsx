'use client';

import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Rating from '@/components/common/Rating';
import { homeReviews } from '@/mocks/catalog';
import styles from './styles.module.scss';

export default function HomeReviews() {
  const [ref, api] = useEmblaCarousel({ align: 'start', loop: true });

  return (
    <section className={styles.section}>
      <div className={styles.head}>
        <h2>Отзывы покупателей</h2>
        <div>
          <button type='button' aria-label='Предыдущий отзыв' onClick={() => api?.scrollPrev()}>
            <ChevronLeft />
          </button>
          <button type='button' aria-label='Следующий отзыв' onClick={() => api?.scrollNext()}>
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className={styles.viewport} ref={ref}>
        <ul className={styles.row}>
          {homeReviews.map((review) => (
            <li key={review.id}>
              <Rating value={review.rating} />
              <strong>{review.author}</strong>
              <p>{review.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
