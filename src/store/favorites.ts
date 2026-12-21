import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface FavoritesState {
  ids: string[];
  toggle: (id: string) => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (id) => {
        set((state) => {
          if (state.ids.includes(id)) {
            return { ids: state.ids.filter((item) => item !== id) };
          }
          return { ids: [...state.ids, id] };
        });
      },
    }),
    {
      name: 'kdm-favorites',
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);
