'use client';

// Styles
import clsx from 'clsx';
import styles from './styles.module.scss';

// Hooks
import { useRef, useState } from 'react';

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
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openShot = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    dialog.querySelector<HTMLButtonElement>('button')?.focus();
  };

  const closeShot = () => {
    dialogRef.current?.close();
  };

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
      <button
        type='button'
        className={styles.main}
        aria-label='Открыть снимок'
        onClick={openShot}
      >
        {src ? (
          <Image src={src} alt='' fill sizes='(max-width: 1023px) 100vw, 444px' />
        ) : null}
      </button>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label='Крупное фото'
        onKeyDown={(event) => {
          if (event.key !== 'Escape') return;
          event.preventDefault();
          closeShot();
        }}
      >
        {src ? (
          <div className={styles.shot}>
            <Image src={src} alt={name} fill sizes='90vw' />
          </div>
        ) : null}
        <button
          type='button'
          className={styles.close}
          onClick={closeShot}
        >
          Закрыть
        </button>
      </dialog>
    </div>
  );
}

export default ProductGallery;
