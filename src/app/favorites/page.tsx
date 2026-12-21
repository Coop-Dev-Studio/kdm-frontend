'use client';

// Styles
import styles from './page.module.scss';

// Hooks
import { useFavoritesStore } from '@/store/favorites';

// Mocks
import { defaultCategory, products } from '@/mocks/catalog';

// Components
import Link from 'next/link';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import ProductCard from '@/components/modules/ProductCard';

function FavoritesPage() {
  const ids = useFavoritesStore((state) => state.ids);
  const items = products.filter((product) => ids.includes(product.id));

  return (
    <main className={`wrap ${styles.page}`}>
      <Breadcrumbs
        items={[{ label: 'Главная', href: '/' }, { label: 'Избранное' }]}
      />
      <h1>Избранное</h1>
      {items.length === 0 ? (
        <div className={styles.empty}>
          <p>В избранном пусто</p>
          <Link href={`/category/${defaultCategory}`}>В каталог</Link>
        </div>
      ) : (
        <ul className={styles.grid}>
          {items.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default FavoritesPage;
