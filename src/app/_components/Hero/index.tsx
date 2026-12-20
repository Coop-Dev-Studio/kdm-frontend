// Styles
import styles from './styles.module.scss';

// Config / Content
import { defaultCategory } from '@/mocks/catalog';

// Components
import Image from 'next/image';
import Link from 'next/link';

function Hero() {
  return (
    <section className={styles.hero}>
      <div>
        <h1>Найди одежду, которая тебе подходит</h1>
        <p>Футболки, джинсы и рубашки. Цены в рублях.</p>
        <Link href={`/category/${defaultCategory}`}>Смотреть</Link>
        <ul>
          <li>
            <strong>200+</strong> моделей
          </li>
          <li>
            <strong>2 000+</strong> отзывов
          </li>
          <li>
            <strong>30 000+</strong> покупателей
          </li>
        </ul>
      </div>
      <Image
        src='/kdm/hero.jpg'
        alt='Модели в одежде KDM'
        width={600}
        height={700}
      />
    </section>
  );
}

export default Hero;
