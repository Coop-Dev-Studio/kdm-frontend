import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useCartStore } from '@/store/cart';
import CartPage from './page';

beforeEach(() => {
  useCartStore.setState({
    lines: [],
    promoApplied: false,
    promoError: null,
  });
});

describe('CartPage', () => {
  it('hides the summary when the cart is empty', () => {
    render(<CartPage />);
    expect(screen.getByText('Корзина пуста')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'В каталог' })).toHaveAttribute(
      'href',
      '/category/casual',
    );
    expect(screen.queryByRole('complementary', { name: 'Итог' })).toBeNull();
  });

  it('keeps checkout on the cart page', () => {
    useCartStore.getState().addLine({
      productId: 'p1',
      slug: 'futbolka-s-tesmoy',
      name: 'Футболка с тесьмой',
      color: 'black',
      size: 'm',
      price: 12000,
      quantity: 1,
      image: '/kdm/products/tee.jpg',
    });
    render(<CartPage />);
    expect(
      screen.getByRole('button', { name: 'Перейти к оформлению' }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Перейти к оформлению' })).toBeNull();
  });
});
