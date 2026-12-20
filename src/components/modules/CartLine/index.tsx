'use client';

// Types & Interfaces
import type { CartLine as Line } from '@/store/cart';

// Styles
import styles from './styles.module.scss';

// Utils
import { formatPrice } from '@/lib/format-price';

// Mocks
import { colorOptions, sizeOptions } from '@/mocks/catalog';

// Components
import Image from 'next/image';
import { Trash2 } from 'lucide-react';
import Counter from '@/components/common/Counter';

interface CartLineProps {
  line: Line;
  onQuantity: (quantity: number) => void;
  onRemove: () => void;
}

function CartLine(props: CartLineProps) {
  const { line, onQuantity, onRemove } = props;
  const color = colorOptions.find((item) => item.id === line.color)?.label;
  const size = sizeOptions.find((item) => item.id === line.size)?.label;

  return (
    <article className={styles.line}>
      <span className={styles.photo}>
        <Image src={line.image} alt='' fill sizes='124px' />
      </span>
      <div className={styles.meta}>
        <div>
          <h2>{line.name}</h2>
          <p>Размер: {size}</p>
          <p>Цвет: {color}</p>
          <strong>{formatPrice(line.price)}</strong>
        </div>
        <div className={styles.controls}>
          <button type='button' aria-label='Удалить' onClick={onRemove}>
            <Trash2 />
          </button>
          <Counter value={line.quantity} onChange={onQuantity} />
        </div>
      </div>
    </article>
  );
}

export default CartLine;
