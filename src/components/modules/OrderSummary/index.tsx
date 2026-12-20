'use client';

// Styles
import styles from './styles.module.scss';

// Hooks
import { useState } from 'react';
import { useCartStore } from '@/store/cart';

// Utils
import { formatPrice } from '@/lib/format-price';
import { summarize } from '@/lib/summary';

// Components
import Button from '@/components/common/Button';

function OrderSummary() {
  const [code, setCode] = useState('');
  const lines = useCartStore((state) => state.lines);
  const promoApplied = useCartStore((state) => state.promoApplied);
  const promoError = useCartStore((state) => state.promoError);
  const applyPromo = useCartStore((state) => state.applyPromo);
  const summary = summarize(lines, promoApplied);

  return (
    <aside className={styles.summary} aria-label='Итог'>
      <h2>Итог заказа</h2>
      <p>
        <span>Подытог</span>
        <span>{formatPrice(summary.subtotal)}</span>
      </p>
      <p>
        <span>Скидка</span>
        <span>-{formatPrice(summary.discount)}</span>
      </p>
      <p>
        <span>Доставка</span>
        <span>{formatPrice(summary.delivery)}</span>
      </p>
      <p>
        <span>Итого</span>
        <strong>{formatPrice(summary.total)}</strong>
      </p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          applyPromo(code);
        }}
      >
        <input
          aria-label='Промокод'
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder='Промокод'
        />
        <Button type='submit'>Применить</Button>
      </form>
      {promoError ? <p role='alert'>{promoError}</p> : null}
      <Button type='button'>Перейти к оформлению</Button>
    </aside>
  );
}

export default OrderSummary;
