import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { products } from '@/mocks/catalog';
import { useCartStore } from '@/store/cart';
import { useFavoritesStore } from '@/store/favorites';
import ProductCard from './index';

beforeEach(() => {
  useCartStore.setState({
    lines: [],
    promoApplied: false,
    promoError: null,
  });
  useFavoritesStore.setState({ ids: [] });
});

describe('ProductCard', () => {
  it('links to the product and does not change the cart', async () => {
    const user = userEvent.setup();
    const product = products[0];
    render(<ProductCard product={product} />);
    const link = screen.getByRole('link', { name: new RegExp(product.name) });
    expect(link).toHaveAttribute('href', `/product/${product.slug}`);
    await user.click(screen.getByRole('button', { name: 'В избранное' }));
    expect(useFavoritesStore.getState().ids).toEqual([product.id]);
    expect(screen.getByRole('button', { name: 'В избранном' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(link).toHaveAttribute('href', `/product/${product.slug}`);
    expect(useCartStore.getState().lines).toEqual([]);
  });
});
