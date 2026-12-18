'use client';

import Image from 'next/image';
import { useState } from 'react';
import styles from './styles.module.scss';

export default function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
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
