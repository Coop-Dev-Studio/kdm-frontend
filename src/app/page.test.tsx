import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HomePage from './page';

describe('HomePage', () => {
  it('keeps arrivals, hits and reviews without brands or styles', () => {
    render(<HomePage />);
    expect(screen.getByRole('heading', { name: 'Новинки' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Хиты' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Отзывы покупателей' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Стили' })).toBeNull();
    expect(screen.queryByText('Versace')).toBeNull();
    expect(screen.queryByText(/скидка на первый заказ/i)).toBeNull();
    expect(screen.getAllByRole('link', { name: 'Смотреть все' })[0]).toHaveAttribute(
      'href',
      '/category/casual',
    );
  });
});
