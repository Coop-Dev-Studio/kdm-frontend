// Types & Interfaces
import type { Product } from '@/types/catalog';

// Styles
import styles from './styles.module.scss';

// Components
import Image from 'next/image';
import Link from 'next/link';
import Price from '@/components/common/Price';
import Rating from '@/components/common/Rating';

interface ProductCardProps {
  product: Product;
}

function ProductCard(props: ProductCardProps) {
  const { product } = props;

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

export default ProductCard;
