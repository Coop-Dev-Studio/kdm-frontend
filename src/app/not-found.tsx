// Styles
import styles from './not-found.module.scss';

// Components
import Link from 'next/link';

function NotFound() {
  return (
    <main className={styles.main}>
      <h1>Не найдено</h1>
      <p>Такой страницы нет.</p>
      <Link href='/'>На главную</Link>
    </main>
  );
}

export default NotFound;
