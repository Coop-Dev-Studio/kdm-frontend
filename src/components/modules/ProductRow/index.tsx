'use client';

// Types & Interfaces
import type { Product } from '@/types/catalog';

// Styles
import styles from './styles.module.scss';

// Hooks
import useEmblaCarousel from 'embla-carousel-react';

// Components
import Link from 'next/link';
import ProductCard from '@/components/modules/ProductCard';

interface ProductRowProps {
  title: string;
  products: Product[];
  href: string;
}

function ProductRow(props: ProductRowProps) {
  const { title, products, href } = props;
  const [ref] = useEmblaCarousel({ align: 'start', containScroll: 'trimSnaps' });

  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      <div className={styles.viewport} ref={ref}>
        <div className={styles.row}>
          {products.map((product) => (
            <div className={styles.slide} key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
      <Link className={styles.more} href={href}>
        Смотреть все
      </Link>
    </section>
  );
}

export default ProductRow;
