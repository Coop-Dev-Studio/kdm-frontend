import styles from './styles.module.scss';

export default function Badge({ children }: { children: string }) {
  return <span className={styles.badge}>{children}</span>;
}
