import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import ProductGallery from './index';

describe('ProductGallery', () => {
  it('switches the main photo and stays on the page', async () => {
    const user = userEvent.setup();
    render(
      <ProductGallery
        name='Футболка с тесьмой'
        images={[
          '/kdm/products/tee.jpg',
          '/kdm/products/tee.jpg',
          '/kdm/products/tee.jpg',
        ]}
      />,
    );
    const thumbs = screen.getAllByRole('button', { name: /Фото/ });
    expect(thumbs).toHaveLength(3);
    expect(thumbs[0]).toHaveAttribute('aria-pressed', 'true');
    await user.click(thumbs[1]);
    expect(thumbs[1]).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('img', { name: 'Футболка с тесьмой' })).toBeInTheDocument();
  });
});
