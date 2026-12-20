// Styles
import styles from './styles.module.scss';

// Mocks
import { payments } from '@/mocks/catalog';

// Components
import Image from 'next/image';
import Link from 'next/link';
import Newsletter from '@/components/modules/Newsletter';

const columns = [
  { title: 'Компания', items: ['О KDM', 'Магазины', 'Работа'] },
  { title: 'Помощь', items: ['Доставка', 'Возврат', 'Таблица размеров'] },
  { title: 'Вопросы', items: ['Аккаунт', 'Заказ', 'Оплата'] },
];

function Footer() {
  return (
    <footer className={styles.footer}>
      <Newsletter />
      <div className={styles.panel}>
        <div className={`wrap ${styles.grid}`}>
          <div>
            <Link href='/' className={styles.logo}>
              <Image src='/kdm/wordmark.svg' alt='KDM' width={96} height={36} />
            </Link>
            <p>Одежда на каждый день. Цены в рублях, без скрытых доплат.</p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.items.map((item) => (
                  <li key={item}>
                    <button type='button'>{item}</button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={`wrap ${styles.bottom}`}>
          <p>KDM © 2026</p>
          <ul>
            {payments.map((pay) => (
              <li key={pay.name}>
                <Image src={pay.src} alt={pay.name} width={48} height={30} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
