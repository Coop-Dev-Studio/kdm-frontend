'use client';

// Styles
import styles from './styles.module.scss';

// Hooks
import { useState } from 'react';

// Components
import { Mail } from 'lucide-react';
import Button from '@/components/common/Button';

function Newsletter() {
  const [sent, setSent] = useState(false);

  return (
    <section className={styles.banner} aria-label='Рассылка'>
      <h2>Будь в курсе наших лучших предложений</h2>
      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          setSent(true);
        }}
      >
        <label className={styles.field}>
          <Mail size={20} aria-hidden />
          <span className={styles.sr}>Почта</span>
          <input
            aria-label='Почта'
            type='email'
            name='email'
            placeholder='Введите адрес почты'
            required
          />
        </label>
        <Button type='submit' variant='light'>
          Подписаться
        </Button>
        {sent ? <p>Остаёмся на этой странице.</p> : null}
      </form>
    </section>
  );
}

export default Newsletter;
