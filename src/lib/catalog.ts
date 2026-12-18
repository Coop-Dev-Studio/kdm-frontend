import type {
  CatalogFilters,
  Product,
  SortId,
} from '@/types/catalog';

export const PAGE_SIZE = 9;
export const PRICE_MIN = 0;
export const PRICE_MAX = 50000;

export function emptyFilters(): CatalogFilters {
  return {
    categories: [],
    colors: [],
    sizes: [],
    styles: [],
    priceMin: PRICE_MIN,
    priceMax: PRICE_MAX,
  };
}

export function applyFilters(products: Product[], filters: CatalogFilters) {
  return products.filter((product) => {
    if (product.price < filters.priceMin || product.price > filters.priceMax) {
      return false;
    }
    if (
      filters.categories.length > 0 &&
      !filters.categories.includes(product.category)
    ) {
      return false;
    }
    if (filters.styles.length > 0 && !filters.styles.includes(product.style)) {
      return false;
    }
    if (
      filters.colors.length > 0 &&
      !product.colors.some((color) => filters.colors.includes(color))
    ) {
      return false;
    }
    if (
      filters.sizes.length > 0 &&
      !product.sizes.some((size) => filters.sizes.includes(size))
    ) {
      return false;
    }
    return true;
  });
}

export function sortProducts(products: Product[], sort: SortId) {
  const copy = [...products];
  if (sort === 'price-asc') {
    copy.sort((a, b) => a.price - b.price);
  }
  if (sort === 'price-desc') {
    copy.sort((a, b) => b.price - a.price);
  }
  if (sort === 'popular') {
    copy.sort(
      (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
    );
  }
  return copy;
}

export function pageOf<T>(items: T[], page: number, pageSize = PAGE_SIZE) {
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(Math.max(page, 1), pageCount);
  const start = (current - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    page: current,
    pageCount,
    total: items.length,
    from: items.length === 0 ? 0 : start + 1,
    to: Math.min(start + pageSize, items.length),
  };
}
