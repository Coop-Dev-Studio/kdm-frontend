import { formatPrice } from '@/lib/format-price';
import styles from './styles.module.scss';

interface PriceProps {
  price: number;
  previousPrice?: number;
  discountPercent?: number;
}

export default function Price(props: PriceProps) {
  const { price, previousPrice, discountPercent } = props;
  const discounted = Boolean(discountPercent && previousPrice);

  return (
    <p className={styles.price}>
      <span>{formatPrice(price)}</span>
      {discounted ? (
        <>
          <s>{formatPrice(previousPrice ?? 0)}</s>
          <span className={styles.percent}>-{discountPercent}%</span>
        </>
      ) : null}
    </p>
  );
}
