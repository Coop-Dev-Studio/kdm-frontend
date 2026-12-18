import { describe, expect, it } from 'vitest';
import { products } from '@/mocks/catalog';
import {
  applyFilters,
  emptyFilters,
  pageOf,
  sortProducts,
} from './catalog';

const sample = products.filter((product) => product.style === 'casual');

describe('catalog', () => {
  it('keeps the list until filters are the applied ones', () => {
    const draft = { ...emptyFilters(), categories: ['hoodies' as const] };
    expect(applyFilters(sample, emptyFilters())).toHaveLength(sample.length);
    expect(applyFilters(sample, draft).map((item) => item.category)).toEqual([
      'hoodies',
    ]);
  });

  it('returns an empty result', () => {
    const filters = { ...emptyFilters(), styles: ['formal' as const] };
    expect(applyFilters(sample, filters)).toEqual([]);
  });

  it('slices by nine', () => {
    const sorted = sortProducts(sample, 'popular');
    const first = pageOf(sorted, 1);
    const second = pageOf(sorted, 2);
    expect(first.items).toHaveLength(9);
    expect(first.from).toBe(1);
    expect(first.to).toBe(9);
    expect(second.items).toHaveLength(sample.length - 9);
    expect(second.from).toBe(10);
  });

  it('stores russian names, slugs and ruble prices', () => {
    expect(products.length).toBeGreaterThan(0);
    for (const product of products) {
      expect(product.slug.length).toBeGreaterThan(0);
      expect(product.name).toMatch(/[А-Яа-яЁё]/);
      expect(Number.isInteger(product.price)).toBe(true);
      expect(product.image.includes('/shop')).toBe(false);
    }
  });
});
