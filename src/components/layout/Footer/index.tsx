// Styles
import styles from './styles.module.scss';

// Config / Content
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
      <div className={`wrap ${styles.grid}`}>
        <div>
          <Link href='/'>
            <Image
              className={styles.logo}
              src='/kdm/wordmark.svg'
              alt='KDM'
              width={72}
              height={28}
            />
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
        <Newsletter />
      </div>
      <div className={`wrap ${styles.bottom}`}>
        <p>KDM © 2026</p>
        <ul>
          {payments.map((pay) => (
            <li key={pay.name}>
              <Image src={pay.src} alt={pay.name} width={48} height={32} />
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
