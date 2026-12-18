import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Counter from './index';

describe('Counter', () => {
  it('does not go below 1', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Counter value={1} onChange={onChange} />);
    await user.click(screen.getByRole('button', { name: 'Уменьшить' }));
    expect(onChange).toHaveBeenCalledWith(1);
  });
});
