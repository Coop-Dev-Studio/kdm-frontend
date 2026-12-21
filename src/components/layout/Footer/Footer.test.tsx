import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Footer from './index';

describe('Footer', () => {
  it('keeps the newsletter on the page', async () => {
    const user = userEvent.setup();
    render(<Footer />);
    expect(screen.getByRole('heading', { name: 'Компания' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Visa' })).toBeInTheDocument();
    await user.type(screen.getByLabelText('Почта'), 'a@kdm.test');
    await user.click(screen.getByRole('button', { name: 'Подписаться' }));
    expect(screen.getByText('Остаёмся на этой странице.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'О KDM' })).toHaveAttribute('href', '/about');
    expect(screen.getByRole('button', { name: 'Доставка' })).toBeInTheDocument();
  });
});