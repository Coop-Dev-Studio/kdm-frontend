'use client';

// Styles
import styles from './styles.module.scss';

// Hooks
import { useState } from 'react';
import { useCartStore } from '@/store/cart';
import { useFavoritesStore } from '@/store/favorites';

// Mocks
import { defaultCategory } from '@/mocks/catalog';

// Components
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Menu, Search, ShoppingCart, User, X } from 'lucide-react';

const shopHref = `/category/${defaultCategory}`;

function Header() {
  const [open, setOpen] = useState(false);
  const count = useCartStore((state) =>
    state.lines.reduce((sum, line) => sum + line.quantity, 0),
  );
  const favoriteCount = useFavoritesStore((state) => state.ids.length);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <button
          type='button'
          className={styles.menu}
          aria-expanded={open}
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <Link href='/' className={styles.logo}>
          <Image src='/kdm/wordmark.svg' alt='KDM' width={72} height={28} />
        </Link>
        <nav className={open ? styles.navOpen : styles.nav}>
          <Link href={shopHref}>Shop</Link>
          <button type='button'>On Sale</button>
          <button type='button'>New Arrivals</button>
          <button type='button'>Brands</button>
        </nav>
        <form
          className={styles.search}
          role='search'
          onSubmit={(event) => event.preventDefault()}
        >
          <Search size={18} aria-hidden />
          <input aria-label='Поиск' placeholder='Поиск' />
        </form>
        <div className={styles.actions}>
          <Link href='/favorites' className={styles.favorites} aria-label='Избранное'>
            <Heart />
            {favoriteCount > 0 ? <span>{favoriteCount}</span> : null}
          </Link>
          <Link href='/cart' className={styles.cart} aria-label='Корзина'>
            <ShoppingCart />
            {count > 0 ? <span>{count}</span> : null}
          </Link>
          <button type='button' aria-label='Аккаунт'>
            <User />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
