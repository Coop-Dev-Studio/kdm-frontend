import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { products } from '@/mocks/catalog';
import ProductBuy from './index';

describe('ProductBuy', () => {
  it('keeps color, size and review on the same page', async () => {
    const user = userEvent.setup();
    const product = products[0];
    render(<ProductBuy product={product} />);
    await user.click(screen.getByRole('button', { name: 'Белый' }));
    await user.click(screen.getByRole('button', { name: 'L' }));
    await user.click(screen.getByRole('tab', { name: 'Отзывы' }));
    await user.click(screen.getByRole('button', { name: 'Написать отзыв' }));
    expect(screen.getByRole('heading', { name: product.name })).toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: 'Написать отзыв' }),
    ).toBeNull();
  });
});
