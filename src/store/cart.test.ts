import { beforeEach, describe, expect, it } from 'vitest';
import { PROMO_CODE } from '@/lib/summary';
import { useCartStore } from './cart';

const tee = {
  productId: 'p1',
  slug: 'futbolka-s-tesmoy',
  name: 'Футболка с тесьмой',
  color: 'black' as const,
  size: 'm' as const,
  price: 12000,
  quantity: 1,
  image: '/kdm/products/tee.jpg',
};

beforeEach(() => {
  localStorage.clear();
  useCartStore.setState({
    lines: [],
    promoApplied: false,
    promoError: null,
  });
});

describe('cart', () => {
  it('merges the same variant and splits another size', () => {
    const { addLine } = useCartStore.getState();
    addLine(tee);
    addLine({ ...tee, quantity: 2 });
    addLine({ ...tee, size: 'l' });
    const lines = useCartStore.getState().lines;
    expect(lines).toHaveLength(2);
    expect(lines[0]?.quantity).toBe(3);
    expect(useCartStore.getState().count()).toBe(4);
  });

  it('applies the mock promo and rejects another code', () => {
    useCartStore.getState().addLine(tee);
    const before = useCartStore.getState().summary().total;
    useCartStore.getState().applyPromo('нет');
    expect(useCartStore.getState().promoError).toBe('Такого промокода нет');
    expect(useCartStore.getState().summary().total).toBe(before);
    useCartStore.getState().applyPromo(PROMO_CODE);
    const summary = useCartStore.getState().summary();
    expect(summary.discount).toBe(2400);
    expect(summary.delivery).toBe(1500);
    expect(summary.total).toBe(12000 - 2400 + 1500);
  });

  it('restores lines after a reload', async () => {
    useCartStore.getState().addLine(tee);
    const saved = localStorage.getItem('kdm-cart');
    expect(saved).toContain('p1');
    useCartStore.setState({
      lines: [],
      promoApplied: false,
      promoError: null,
    });
    localStorage.setItem('kdm-cart', saved ?? '');
    await useCartStore.persist.rehydrate();
    const lines = useCartStore.getState().lines;
    expect(lines).toHaveLength(1);
    expect(lines[0]?.size).toBe('m');
  });
});
