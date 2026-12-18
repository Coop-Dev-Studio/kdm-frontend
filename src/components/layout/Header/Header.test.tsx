import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { useCartStore } from '@/store/cart';
import Header from './index';

beforeEach(() => {
  useCartStore.setState({
    lines: [],
    promoApplied: false,
    promoError: null,
  });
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
    expect(screen.queryByText('2')).toBeNull();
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
    expect(await screen.findByText('2')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Аккаунт' }));
    expect(screen.getByRole('link', { name: 'KDM' })).toBeInTheDocument();
    useCartStore.setState({ lines: [], promoApplied: false, promoError: null });
    await waitFor(() => {
      expect(screen.queryByText('2')).toBeNull();
    });
  });
});
