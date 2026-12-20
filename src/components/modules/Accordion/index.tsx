'use client';

// Styles
import styles from './styles.module.scss';

// Hooks
import { useState } from 'react';

// Components
import { ChevronDown } from 'lucide-react';

export interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

function Accordion(props: AccordionProps) {
  const { items } = props;
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className={styles.accordion}>
      {items.map((item) => {
        const expanded = open === item.question;
        return (
          <div className={styles.item} key={item.question}>
            <button
              type='button'
              className={styles.trigger}
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : item.question)}
            >
              {item.question}
              <ChevronDown size={18} aria-hidden />
            </button>
            {expanded ? <p className={styles.answer}>{item.answer}</p> : null}
          </div>
        );
      })}
    </div>
  );
}

export default Accordion;
