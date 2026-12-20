// Styles
import styles from './styles.module.scss';

// Mocks
import { defaultCategory } from '@/mocks/catalog';

// Components
import Image from 'next/image';
import Link from 'next/link';

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        <h1>Найди одежду, которая тебе подходит</h1>
        <p>Футболки, джинсы и рубашки. Цены в рублях.</p>
        <Link href={`/category/${defaultCategory}`}>Смотреть</Link>
        <ul className={styles.stats}>
          <li>
            <strong>200+</strong>
            <span>моделей</span>
          </li>
          <li>
            <strong>2 000+</strong>
            <span>отзывов</span>
          </li>
          <li>
            <strong>30 000+</strong>
            <span>покупателей</span>
          </li>
        </ul>
      </div>
      <div className={styles.photo}>
        <Image
          src='/kdm/hero.jpg'
          alt='Модели в одежде KDM'
          fill
          sizes='(max-width: 767px) 100vw, 50vw'
          preload
        />
      </div>
    </section>
  );
}

export default Hero;
