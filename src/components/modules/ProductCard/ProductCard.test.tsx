import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { products } from '@/mocks/catalog';
import { useCartStore } from '@/store/cart';
import ProductCard from './index';

beforeEach(() => {
  useCartStore.setState({
    lines: [],
    promoApplied: false,
    promoError: null,
  });
});

describe('ProductCard', () => {
  it('links to the product and does not change the cart', () => {
    const product = products[0];
    render(<ProductCard product={product} />);
    expect(screen.getByRole('link', { name: new RegExp(product.name) })).toHaveAttribute(
      'href',
      `/product/${product.slug}`,
    );
    expect(useCartStore.getState().lines).toEqual([]);
  });
});
