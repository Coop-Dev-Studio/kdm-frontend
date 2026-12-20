// Types & Interfaces
import type { Product } from '@/types/catalog';

// Styles
import styles from './styles.module.scss';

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

  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      <ul className={styles.grid}>
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
      <Link className={styles.more} href={href}>
        Смотреть все
      </Link>
    </section>
  );
}

export default ProductRow;
