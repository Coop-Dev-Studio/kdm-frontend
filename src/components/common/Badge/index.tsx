// Styles
import styles from './styles.module.scss';

interface BadgeProps {
  children: string;
}

function Badge(props: BadgeProps) {
  const { children } = props;

  return <span className={styles.badge}>{children}</span>;
}

export default Badge;
