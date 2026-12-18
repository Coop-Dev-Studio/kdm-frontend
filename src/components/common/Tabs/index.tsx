'use client';

import { useState, type ReactNode } from 'react';
import styles from './styles.module.scss';

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

export default function Tabs({ items }: { items: TabItem[] }) {
  const [current, setCurrent] = useState(items[0]?.id ?? '');
  const active = items.find((item) => item.id === current) ?? items[0];

  return (
    <div>
      <div className={styles.list} role='tablist'>
        {items.map((item) => (
          <button
            key={item.id}
            type='button'
            role='tab'
            aria-selected={item.id === active?.id}
            onClick={() => setCurrent(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div role='tabpanel'>{active?.content}</div>
    </div>
  );
}
