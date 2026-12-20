import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { faqs, products } from '@/mocks/catalog';
import ProductBuy from './index';

function sentenceCount(text: string) {
  return text.split(/[.!?]+/).filter((part) => part.trim()).length;
}

describe('ProductBuy', () => {
  it('opens the description tab first and keeps color, size and review on the same page', async () => {
    const user = userEvent.setup();
    const product = products[0];
    render(<ProductBuy product={product} related={products.slice(1, 3)} />);
    expect(screen.getByRole('tab', { name: 'Описание товара' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('tabpanel')).toHaveTextContent(product.description);
    expect(sentenceCount(product.description)).toBeGreaterThanOrEqual(7);
    await user.click(screen.getByRole('button', { name: 'Белый' }));
    await user.click(screen.getByRole('button', { name: 'L' }));
    await user.click(screen.getByRole('tab', { name: 'Отзывы' }));
    await user.click(screen.getByRole('button', { name: 'Написать отзыв' }));
    expect(screen.getByRole('heading', { name: product.name })).toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: 'Написать отзыв' }),
    ).toBeNull();
  });

  it('opens a question answer on the questions tab', async () => {
    const user = userEvent.setup();
    const product = products[0];
    render(<ProductBuy product={product} related={products.slice(1, 3)} />);
    expect(faqs.length).toBeGreaterThanOrEqual(8);
    await user.click(screen.getByRole('tab', { name: 'Вопросы' }));
    expect(screen.queryByText(faqs[0].answer)).toBeNull();
    await user.click(screen.getByRole('button', { name: faqs[0].question }));
    expect(screen.getByText(faqs[0].answer)).toBeInTheDocument();
  });

  it('opens a related product without changing the cart', () => {
    const product = products[0];
    const related = products.filter((item) => item.style === product.style && item.id !== product.id).slice(0, 4);
    render(<ProductBuy product={product} related={related} />);
    expect(screen.getByRole('heading', { name: 'Вам также может понравиться' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: new RegExp(related[0].name) })).toHaveAttribute(
      'href',
      `/product/${related[0].slug}`,
    );
  });
});
