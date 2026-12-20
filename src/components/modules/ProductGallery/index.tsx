'use client';

// Styles
import clsx from 'clsx';
import styles from './styles.module.scss';

// Hooks
import { useState } from 'react';

// Components
import Image from 'next/image';

interface ProductGalleryProps {
  images: string[];
  name: string;
}

function ProductGallery(props: ProductGalleryProps) {
  const { images, name } = props;
  const shots = images.slice(0, 3);
  const [current, setCurrent] = useState(0);
  const src = shots[current] ?? shots[0];

  return (
    <div className={styles.gallery}>
      <ul className={styles.thumbs}>
        {shots.map((image, index) => (
          <li key={`${image}-${index}`}>
            <button
              type='button'
              className={clsx(styles.thumb, current === index && styles.selected)}
              aria-label={`Фото ${index + 1}`}
              aria-pressed={current === index}
              onClick={() => setCurrent(index)}
            >
              <Image src={image} alt='' fill sizes='160px' />
            </button>
          </li>
        ))}
      </ul>
      <div className={styles.main}>
        <Image src={src} alt={name} fill sizes='(max-width: 1023px) 100vw, 444px' />
      </div>
    </div>
  );
}

export default ProductGallery;
