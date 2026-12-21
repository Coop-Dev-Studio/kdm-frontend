'use client';

// Styles
import clsx from 'clsx';
import styles from './styles.module.scss';

// Hooks
import { useFavoritesStore } from '@/store/favorites';

// Components
import { Heart } from 'lucide-react';

interface FavoriteButtonProps {
  productId: string;
}

function FavoriteButton(props: FavoriteButtonProps) {
  const { productId } = props;
  const active = useFavoritesStore((state) => state.ids.includes(productId));
  const toggle = useFavoritesStore((state) => state.toggle);

  return (
    <button
      type='button'
      className={clsx(styles.button, active && styles.active)}
      aria-pressed={active}
      aria-label={active ? 'В избранном' : 'В избранное'}
      onClick={() => toggle(productId)}
    >
      <Heart size={18} aria-hidden fill={active ? 'currentColor' : 'none'} />
    </button>
  );
}

export default FavoriteButton;
