import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import NotFound from './not-found';

describe('NotFound', () => {
  it('says the page was not found in Russian', () => {
    render(<NotFound />);
    expect(screen.getByRole('heading', { name: 'Не найдено' })).toBeInTheDocument();
  });
});
