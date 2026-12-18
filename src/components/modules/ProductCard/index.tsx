import Image from 'next/image';
import Link from 'next/link';
import Price from '@/components/common/Price';
import Rating from '@/components/common/Rating';
import type { Product } from '@/types/catalog';
import styles from './styles.module.scss';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className={styles.card} data-testid='product-card'>
      <Link href={`/product/${product.slug}`}>
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={400}
        />
        <h3>{product.name}</h3>
        <Rating value={product.rating} />
        <Price
          price={product.price}
          previousPrice={product.previousPrice}
          discountPercent={product.discountPercent}
        />
      </Link>
    </article>
  );
}
