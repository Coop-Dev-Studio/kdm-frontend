import { beforeEach, describe, expect, it } from 'vitest';
import { useFavoritesStore } from './favorites';

beforeEach(() => {
  localStorage.clear();
  useFavoritesStore.setState({ ids: [] });
});

describe('favorites', () => {
  it('keeps one id and does not store a second copy', () => {
    const { toggle } = useFavoritesStore.getState();
    toggle('p1');
    toggle('p1');
    expect(useFavoritesStore.getState().ids).toEqual([]);
    toggle('p1');
    expect(useFavoritesStore.getState().ids).toEqual(['p1']);
    expect(useFavoritesStore.getState().ids.every((id) => typeof id === 'string')).toBe(
      true,
    );
  });

  it('restores the id after a reload', async () => {
    useFavoritesStore.getState().toggle('p1');
    const saved = localStorage.getItem('kdm-favorites');
    expect(saved).toContain('p1');
    useFavoritesStore.setState({ ids: [] });
    localStorage.setItem('kdm-favorites', saved ?? '');
    await useFavoritesStore.persist.rehydrate();
    expect(useFavoritesStore.getState().ids).toEqual(['p1']);
  });
});
