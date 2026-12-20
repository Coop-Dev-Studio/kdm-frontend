// Styles
import clsx from 'clsx';
import styles from './styles.module.scss';

interface SizePillProps {
  label: string;
  pressed: boolean;
  onClick: () => void;
}

function SizePill(props: SizePillProps) {
  const { label, pressed, onClick } = props;

  return (
    <button
      type='button'
      className={clsx(styles.pill, pressed && styles.pressed)}
      aria-pressed={pressed}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export default SizePill;
