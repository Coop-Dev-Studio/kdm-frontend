'use client';

// Types & Interfaces
import type { ReactNode } from 'react';

// Styles
import styles from './styles.module.scss';

// Hooks
import { useState } from 'react';

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

interface TabsProps {
  items: TabItem[];
}

function Tabs(props: TabsProps) {
  const { items } = props;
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

export default Tabs;
