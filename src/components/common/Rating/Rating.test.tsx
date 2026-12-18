import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Rating from './index';

describe('Rating', () => {
  it('draws four full stars and one half for 4.5', () => {
    render(<Rating value={4.5} />);
    const fills = screen.getAllByTestId('star').map((star) => star.dataset.fill);
    expect(fills).toEqual(['1', '1', '1', '1', '0.5']);
    expect(screen.getByText('4.5/5')).toBeInTheDocument();
  });
});
