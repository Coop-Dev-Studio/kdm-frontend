import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Price from './index';

function textOf(amount: string) {
  return screen.getByText((_, node) => {
    if (!node || node.children.length > 0) return false;
    const value = (node.textContent ?? '').replace(/\u00a0|\u202f/g, ' ');
    return value.includes(amount);
  });
}

describe('Price', () => {
  it('shows the current price, the previous price and the percent', () => {
    render(
      <Price price={24000} previousPrice={30000} discountPercent={20} />,
    );
    expect(textOf('24 000')).toBeInTheDocument();
    expect(textOf('30 000')).toBeInTheDocument();
    expect(screen.getByText('-20%')).toBeInTheDocument();
  });

  it('shows only the current price without a discount', () => {
    render(<Price price={12000} />);
    expect(textOf('12 000')).toBeInTheDocument();
    expect(screen.queryByText(/-\d+%/)).toBeNull();
  });
});
