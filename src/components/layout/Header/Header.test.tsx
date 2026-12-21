import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { useCartStore } from '@/store/cart';
import { useFavoritesStore } from '@/store/favorites';
import Header from './index';

beforeEach(() => {
  useCartStore.setState({
    lines: [],
    promoApplied: false,
    promoError: null,
  });
  useFavoritesStore.setState({ ids: [] });
});

describe('Header', () => {
  it('shows KDM, Shop and inert nav items', () => {
    render(<Header />);
    expect(screen.getByRole('link', { name: 'KDM' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Shop' })).toHaveAttribute(
      'href',
      '/category/casual',
    );
    for (const name of ['On Sale', 'New Arrivals', 'Brands']) {
      expect(screen.getByRole('button', { name })).toBeInTheDocument();
    }
  });

  it('grows the cart count and hides it when the cart is empty', async () => {
    const user = userEvent.setup();
    render(<Header />);
    const cart = screen.getByRole('link', { name: 'Корзина' });
    expect(within(cart).queryByText('2')).toBeNull();
    useCartStore.getState().addLine({
      productId: 'p1',
      slug: 'futbolka-s-tesmoy',
      name: 'Футболка с тесьмой',
      color: 'black',
      size: 'm',
      price: 12000,
      quantity: 2,
      image: '/kdm/products/tee.jpg',
    });
    expect(await within(cart).findByText('2')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Аккаунт' }));
    expect(screen.getByRole('link', { name: 'KDM' })).toBeInTheDocument();
    useCartStore.setState({ lines: [], promoApplied: false, promoError: null });
    await waitFor(() => {
      expect(within(cart).queryByText('2')).toBeNull();
    });
  });

  it('links favorites, counts two products, and keeps search on the page', async () => {
    const user = userEvent.setup();
    render(<Header />);
    const favorites = screen.getByRole('link', { name: 'Избранное' });
    expect(favorites).toHaveAttribute('href', '/favorites');
    expect(within(favorites).queryByText('2')).toBeNull();
    useFavoritesStore.getState().toggle('p1');
    useFavoritesStore.getState().toggle('p2');
    expect(await within(favorites).findByText('2')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Аккаунт' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'On Sale' })).toBeInTheDocument();
    const path = window.location.pathname;
    await user.type(screen.getByRole('textbox', { name: 'Поиск' }), 'футболка{Enter}');
    expect(window.location.pathname).toBe(path);
  });
});
