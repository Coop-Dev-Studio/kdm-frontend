// Styles
import styles from './styles.module.scss';

// Components
import Link from 'next/link';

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
        <span key={item.label}>
          {index > 0 ? <span aria-hidden> / </span> : null}
          {item.href ? <Link href={item.href}>{item.label}</Link> : item.label}
        </span>
      ))}
    </nav>
  );
}

export default Breadcrumbs;
