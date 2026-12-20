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
        <span className={styles.photo}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes='(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 295px'
          />
        </span>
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
