import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { products, styles } from '@/mocks/catalog';
import CategoryView from './index';

const casual = styles[0];
const list = products.filter((product) => product.style === 'casual');

describe('CategoryView', () => {
  it('waits for apply, then filters, empties, and pages', async () => {
    const user = userEvent.setup();
    render(<CategoryView style={casual} products={list} />);
    expect(screen.getAllByTestId('product-card')).toHaveLength(9);

    await user.click(screen.getByRole('checkbox', { name: 'Худи' }));
    expect(screen.getAllByTestId('product-card')).toHaveLength(9);
    await user.click(screen.getByRole('button', { name: 'Применить' }));
    expect(screen.getAllByTestId('product-card')).toHaveLength(1);

    await user.click(screen.getByRole('checkbox', { name: 'Худи' }));
    await user.click(screen.getByRole('checkbox', { name: 'Деловой' }));
    await user.click(screen.getByRole('button', { name: 'Применить' }));
    expect(screen.getAllByText('Ничего не найдено').length).toBeGreaterThan(0);
    expect(screen.queryByTestId('product-card')).toBeNull();

    await user.click(screen.getByRole('checkbox', { name: 'Деловой' }));
    await user.click(screen.getByRole('button', { name: 'Применить' }));
    await user.click(screen.getByRole('button', { name: '2' }));
    expect(screen.getAllByTestId('product-card')).toHaveLength(list.length - 9);
  });
});
