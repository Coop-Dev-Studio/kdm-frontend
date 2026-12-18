import Link from 'next/link';
import styles from './styles.module.scss';

export interface Crumb {
  label: string;
  href?: string;
}

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className={styles.nav} aria-label='Хлебные крошки'>
      {items.map((item, index) => (
        <span key={item.label}>
          {index > 0 ? <span aria-hidden> / </span> : null}
          {item.href ? <Link href={item.href}>{item.label}</Link> : item.label}
        </span>
      ))}
    </nav>
  );
}
