import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Tabs from './index';

describe('Tabs', () => {
  it('shows the selected panel', async () => {
    const user = userEvent.setup();
    render(
      <Tabs
        items={[
          { id: 'details', label: 'Детали', content: 'Состав хлопок' },
          { id: 'reviews', label: 'Отзывы', content: 'Текст отзыва' },
        ]}
      />,
    );
    expect(screen.getByText('Состав хлопок')).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Отзывы' }));
    expect(screen.getByText('Текст отзыва')).toBeInTheDocument();
    expect(screen.queryByText('Состав хлопок')).not.toBeInTheDocument();
  });
});
