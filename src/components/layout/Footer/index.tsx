// Styles
import styles from './styles.module.scss';

// Mocks
import { payments } from '@/mocks/catalog';

// Components
import Image from 'next/image';
import Link from 'next/link';
import Newsletter from '@/components/modules/Newsletter';

const columns: { title: string; items: { label: string; href?: string }[] }[] = [
  {
    title: 'Компания',
    items: [
      { label: 'О KDM', href: '/about' },
      { label: 'Магазины' },
      { label: 'Работа' },
    ],
  },
  {
    title: 'Помощь',
    items: [
      { label: 'Доставка' },
      { label: 'Возврат' },
      { label: 'Таблица размеров' },
    ],
  },
  {
    title: 'Вопросы',
    items: [{ label: 'Аккаунт' }, { label: 'Заказ' }, { label: 'Оплата' }],
  },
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
                  <li key={item.label}>
                    {item.href ? (
                      <Link href={item.href}>{item.label}</Link>
                    ) : (
                      <button type='button'>{item.label}</button>
                    )}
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
