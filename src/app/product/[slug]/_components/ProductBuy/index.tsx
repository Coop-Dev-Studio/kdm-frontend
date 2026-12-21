'use client';

// Types & Interfaces
import type { Product } from '@/types/catalog';

// Styles
import styles from './styles.module.scss';

// Hooks
import { useState } from 'react';
import { useCartStore } from '@/store/cart';

// Mocks
import { colorOptions, faqs, sizeOptions } from '@/mocks/catalog';
import { reviewsFor } from '@/mocks/reviews';

// Components
import Button from '@/components/common/Button';
import ColorSwatch from '@/components/common/ColorSwatch';
import Counter from '@/components/common/Counter';
import Price from '@/components/common/Price';
import Rating from '@/components/common/Rating';
import SizePill from '@/components/common/SizePill';
import Tabs from '@/components/common/Tabs';
import Accordion from '@/components/modules/Accordion';
import FavoriteButton from '@/components/modules/FavoriteButton';
import ProductCard from '@/components/modules/ProductCard';
import ProductGallery from '@/components/modules/ProductGallery';
import ReviewList from '@/components/modules/ReviewList';

interface ProductBuyProps {
  product: Product;
  related: Product[];
}

function ProductBuy(props: ProductBuyProps) {
  const { product, related } = props;
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[2] ?? product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState<{ color: string; size: string } | null>(null);
  const addLine = useCartStore((state) => state.addLine);
  const reviews = reviewsFor(product.id);
  const lead = product.description.split(/(?<=\.)\s+/).slice(0, 2).join(' ');

  return (
    <div className={styles.buy}>
      <ProductGallery images={product.images} name={product.name} />
      <div className={styles.info}>
        <div className={styles.titleRow}>
          <h1>{product.name}</h1>
          <FavoriteButton productId={product.id} />
        </div>
        <Rating value={product.rating} count={product.reviewCount} />
        <Price
          price={product.price}
          previousPrice={product.previousPrice}
          discountPercent={product.discountPercent}
        />
        <p className={styles.lead}>{lead}</p>
        <p className={styles.label}>Выберите цвет</p>
        <div className={styles.row}>
          {product.colors.map((id) => {
            const option = colorOptions.find((item) => item.id === id);
            if (!option) return null;
            return (
              <ColorSwatch
                key={id}
                label={option.label}
                hex={option.hex}
                pressed={color === id}
                onClick={() => setColor(id)}
              />
            );
          })}
        </div>
        <p className={styles.label}>Выберите размер</p>
        <div className={styles.row}>
          {product.sizes.slice(0, 6).map((id) => {
            const option = sizeOptions.find((item) => item.id === id);
            if (!option) return null;
            return (
              <SizePill
                key={id}
                label={option.label}
                pressed={size === id}
                onClick={() => setSize(id)}
              />
            );
          })}
        </div>
        <div className={styles.actions}>
          <Counter value={quantity} onChange={setQuantity} />
          <Button
            type='button'
            onClick={() => {
              const colorLabel =
                colorOptions.find((item) => item.id === color)?.label ?? color;
              const sizeLabel =
                sizeOptions.find((item) => item.id === size)?.label ?? size;
              addLine({
                productId: product.id,
                slug: product.slug,
                name: product.name,
                color,
                size,
                price: product.price,
                quantity,
                image: product.image,
              });
              setAdded({ color: colorLabel, size: sizeLabel });
            }}
          >
            В корзину
          </Button>
        </div>
        {added ? (
          <p className={styles.added}>
            Добавлено · {added.color} · {added.size}
          </p>
        ) : null}
      </div>
      <div className={styles.tabs}>
        <Tabs
          items={[
            {
              id: 'details',
              label: 'Описание товара',
              content: <p className={styles.details}>{product.description}</p>,
            },
            {
              id: 'reviews',
              label: 'Отзывы',
              content: (
                <ReviewList
                  items={reviews}
                  total={product.reviewCount}
                />
              ),
            },
            {
              id: 'faq',
              label: 'Вопросы',
              content: <Accordion items={faqs} />,
            },
          ]}
        />
      </div>
      {related.length > 0 ? (
        <section className={styles.related}>
          <h2>Вам также может понравиться</h2>
          <ul>
            {related.map((item) => (
              <li key={item.id}>
                <ProductCard product={item} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

export default ProductBuy;
