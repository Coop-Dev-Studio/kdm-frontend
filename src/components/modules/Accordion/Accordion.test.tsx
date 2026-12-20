import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Accordion from './index';

describe('Accordion', () => {
  it('opens one answer and closes it on a second click', async () => {
    const user = userEvent.setup();
    render(
      <Accordion
        items={[
          { question: 'Как выбрать размер?', answer: 'Сверьте обхват груди.' },
          { question: 'Можно ли вернуть вещь?', answer: 'Да, в течение 14 дней.' },
        ]}
      />,
    );
    expect(screen.queryByText('Сверьте обхват груди.')).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Как выбрать размер?' }));
    expect(screen.getByText('Сверьте обхват груди.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Как выбрать размер?' }));
    expect(screen.queryByText('Сверьте обхват груди.')).toBeNull();
  });
});
