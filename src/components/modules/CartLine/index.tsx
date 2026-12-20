'use client';

// Types & Interfaces
import type { CartLine as Line } from '@/store/cart';

// Styles
import styles from './styles.module.scss';

// Utils
import { formatPrice } from '@/lib/format-price';

// Config / Content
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
      <Image src={line.image} alt='' width={96} height={96} />
      <div>
        <h2>{line.name}</h2>
        <p>
          Размер: {size}. Цвет: {color}.
        </p>
        <p>{formatPrice(line.price)}</p>
      </div>
      <Counter value={line.quantity} onChange={onQuantity} />
      <button type='button' aria-label='Удалить' onClick={onRemove}>
        <Trash2 />
      </button>
    </article>
  );
}

export default CartLine;
