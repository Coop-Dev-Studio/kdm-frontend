// Styles
import styles from './styles.module.scss';

// Components
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export interface Crumb {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: Crumb[];
}

function Breadcrumbs(props: BreadcrumbsProps) {
  const { items } = props;

  return (
    <nav className={styles.nav} aria-label='Хлебные крошки'>
      {items.map((item, index) => (
        <span className={styles.item} key={item.label}>
          {index > 0 ? <ChevronRight size={14} aria-hidden /> : null}
          {item.href ? <Link href={item.href}>{item.label}</Link> : item.label}
        </span>
      ))}
    </nav>
  );
}

export default Breadcrumbs;
