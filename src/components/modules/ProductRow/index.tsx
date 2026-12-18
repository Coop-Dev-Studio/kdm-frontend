'use client';

import useEmblaCarousel from 'embla-carousel-react';
import Link from 'next/link';
import ProductCard from '@/components/modules/ProductCard';
import type { Product } from '@/types/catalog';
import styles from './styles.module.scss';

interface ProductRowProps {
  title: string;
  products: Product[];
  href: string;
}

export default function ProductRow(props: ProductRowProps) {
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
