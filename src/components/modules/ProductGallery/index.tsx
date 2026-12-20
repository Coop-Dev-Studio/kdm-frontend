'use client';

// Styles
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
  const [current, setCurrent] = useState(0);
  const src = images[current] ?? images[0];

  return (
    <div className={styles.gallery}>
      <ul>
        {images.map((image, index) => (
          <li key={`${image}-${index}`}>
            <button type='button' onClick={() => setCurrent(index)}>
              <Image src={image} alt='' width={80} height={80} />
            </button>
          </li>
        ))}
      </ul>
      <Image src={src} alt={name} width={600} height={600} />
    </div>
  );
}

export default ProductGallery;
