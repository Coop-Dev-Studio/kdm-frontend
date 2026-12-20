// Styles
import styles from './styles.module.scss';

// Utils
import { formatPrice } from '@/lib/format-price';

interface PriceProps {
  price: number;
  previousPrice?: number;
  discountPercent?: number;
}

function Price(props: PriceProps) {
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

export default Price;
