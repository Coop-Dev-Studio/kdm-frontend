'use client';

// Styles
import styles from './styles.module.scss';

// Hooks
import { useState } from 'react';

// Components
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';

function Newsletter() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <h2>Рассылка</h2>
      <Input label='Почта' type='email' name='email' required />
      <Button type='submit' variant='light'>
        Подписаться
      </Button>
      {sent ? <p>Остаёмся на этой странице.</p> : null}
    </form>
  );
}

export default Newsletter;
