'use client';

// Hooks
import { useLayoutEffect } from 'react';
import { useCartStore } from '@/store/cart';
import { useFavoritesStore } from '@/store/favorites';

function StoreHydration() {
  useLayoutEffect(() => {
    void useCartStore.persist.rehydrate();
    void useFavoritesStore.persist.rehydrate();
  }, []);

  return null;
}

export default StoreHydration;
