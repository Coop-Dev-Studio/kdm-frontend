'use client';

// Styles
import styles from './page.module.scss';

// Hooks
import { useCartStore } from '@/store/cart';

// Mocks
import { defaultCategory } from '@/mocks/catalog';

// Components
import Link from 'next/link';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import CartLine from '@/components/modules/CartLine';
import OrderSummary from '@/components/modules/OrderSummary';

function CartPage() {
  const lines = useCartStore((state) => state.lines);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeLine = useCartStore((state) => state.removeLine);

  return (
    <main className={`wrap ${styles.page}`}>
      <Breadcrumbs
        items={[{ label: 'Главная', href: '/' }, { label: 'Корзина' }]}
      />
      <h1>Ваша корзина</h1>
      {lines.length === 0 ? (
        <div className={styles.empty}>
          <p>Корзина пуста</p>
          <Link href={`/category/${defaultCategory}`}>В каталог</Link>
        </div>
      ) : (
        <div className={styles.layout}>
          <div className={styles.lines}>
            {lines.map((line) => (
              <CartLine
                key={line.lineId}
                line={line}
                onQuantity={(quantity) => setQuantity(line.lineId, quantity)}
                onRemove={() => removeLine(line.lineId)}
              />
            ))}
          </div>
          <OrderSummary />
        </div>
      )}
    </main>
  );
}

export default CartPage;
