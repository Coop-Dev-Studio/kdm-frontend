'use client';

// Types & Interfaces
import type { Product, SortId, Style } from '@/types/catalog';

// Styles
import styles from './styles.module.scss';

// Hooks
import { useMemo, useState } from 'react';

// Utils
import {
  applyFilters,
  emptyFilters,
  pageOf,
  sortProducts,
} from '@/lib/catalog';

// Components
import { SlidersHorizontal, X } from 'lucide-react';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import Pagination from '@/components/common/Pagination';
import FilterGroup from '@/components/modules/FilterGroup';
import ProductCard from '@/components/modules/ProductCard';

interface CategoryViewProps {
  style: Style;
  products: Product[];
}

function CategoryView(props: CategoryViewProps) {
  const { style, products } = props;
  const [draft, setDraft] = useState(emptyFilters);
  const [applied, setApplied] = useState(emptyFilters);
  const [sort, setSort] = useState<SortId>('popular');
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(
    () => sortProducts(applyFilters(products, applied), sort),
    [products, applied, sort],
  );
  const paged = pageOf(filtered, page);

  return (
    <main className={`wrap ${styles.page}`}>
      <Breadcrumbs
        items={[
          { label: 'Главная', href: '/' },
          { label: style.name },
        ]}
      />
      <div className={styles.layout}>
        <div className={filtersOpen ? styles.panelOpen : styles.panel}>
          {filtersOpen ? (
            <button
              type='button'
              aria-label='Закрыть фильтры'
              onClick={() => setFiltersOpen(false)}
            >
              <X />
            </button>
          ) : null}
          <FilterGroup
            value={draft}
            onChange={setDraft}
            onApply={() => {
              setApplied(draft);
              setPage(1);
              setFiltersOpen(false);
            }}
          />
        </div>
        <section>
          <div className={styles.toolbar}>
            <h1>{style.name}</h1>
            <p>
              {paged.total === 0
                ? 'Ничего не найдено'
                : `Показано ${paged.from}–${paged.to} из ${paged.total}`}
            </p>
            <label>
              Сортировка
              <select
                aria-label='Сортировка'
                value={sort}
                onChange={(event) => setSort(event.target.value as SortId)}
              >
                <option value='popular'>Популярные</option>
                <option value='price-asc'>Сначала дешевле</option>
                <option value='price-desc'>Сначала дороже</option>
              </select>
            </label>
            <button
              type='button'
              className={styles.openFilters}
              aria-label='Фильтры'
              onClick={() => setFiltersOpen(true)}
            >
              <SlidersHorizontal size={18} />
            </button>
          </div>
          {paged.total === 0 ? (
            <p>Ничего не найдено</p>
          ) : (
            <ul className={styles.grid}>
              {paged.items.map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
          )}
          <div className={styles.pager}>
            <Pagination
              page={paged.page}
              pageCount={paged.pageCount}
              onPage={setPage}
            />
          </div>
        </section>
      </div>
    </main>
  );
}

export default CategoryView;
