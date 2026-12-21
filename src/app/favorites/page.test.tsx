import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { products } from '@/mocks/catalog';
import { useFavoritesStore } from '@/store/favorites';
import FavoritesPage from './page';

beforeEach(() => {
  window.history.pushState({}, '', '/favorites');
  useFavoritesStore.setState({ ids: [] });
});

describe('FavoritesPage', () => {
  it('shows an empty state without a product grid', () => {
    render(<FavoritesPage />);
    expect(screen.getByText('В избранном пусто')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'В каталог' })).toHaveAttribute(
      'href',
      '/category/casual',
    );
    expect(screen.queryByTestId('product-card')).toBeNull();
    expect(screen.queryByRole('list')).toBeNull();
  });

  it('shows a saved product and stays on the page when the heart is cleared', async () => {
    const user = userEvent.setup();
    const product = products[0];
    useFavoritesStore.setState({ ids: [product.id] });
    render(<FavoritesPage />);
    expect(screen.getByRole('link', { name: new RegExp(product.name) })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'В избранном' }));
    expect(screen.queryByTestId('product-card')).toBeNull();
    expect(window.location.pathname).toBe('/favorites');
  });
});
