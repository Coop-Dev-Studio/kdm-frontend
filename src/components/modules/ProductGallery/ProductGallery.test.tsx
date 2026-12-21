import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import ProductGallery from './index';

const images = [
  '/kdm/products/tee.jpg',
  '/kdm/products/tee-2.jpg',
  '/kdm/products/tee-3.jpg',
];

describe('ProductGallery', () => {
  it('switches the main photo and stays on the page', async () => {
    const user = userEvent.setup();
    render(<ProductGallery name='Футболка с тесьмой' images={images} />);
    const thumbs = screen.getAllByRole('button', { name: /^Фото / });
    expect(thumbs).toHaveLength(3);
    expect(thumbs[0]).toHaveAttribute('aria-pressed', 'true');
    await user.click(thumbs[1]);
    expect(thumbs[1]).toHaveAttribute('aria-pressed', 'true');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('opens the main photo and closes it without leaving the page', async () => {
    const user = userEvent.setup();
    const path = window.location.pathname;
    render(<ProductGallery name='Футболка с тесьмой' images={images} />);
    expect(screen.queryByRole('dialog')).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Открыть снимок' }));
    const dialog = screen.getByRole('dialog', { name: 'Крупное фото' });
    expect(within(dialog).getByRole('img', { name: 'Футболка с тесьмой' })).toHaveAttribute(
      'src',
      images[0],
    );
    await user.click(screen.getByRole('button', { name: 'Закрыть' }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(window.location.pathname).toBe(path);

    await user.click(screen.getByRole('button', { name: 'Фото 2' }));
    expect(screen.queryByRole('dialog')).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Открыть снимок' }));
    expect(within(screen.getByRole('dialog')).getByRole('img')).toHaveAttribute(
      'src',
      images[1],
    );
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
