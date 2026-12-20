// Styles
import clsx from 'clsx';
import styles from './styles.module.scss';

// Components
import { Check } from 'lucide-react';

interface ColorSwatchProps {
  label: string;
  hex: string;
  pressed: boolean;
  onClick: () => void;
}

function ColorSwatch(props: ColorSwatchProps) {
  const { label, hex, pressed, onClick } = props;
  const light = hex.toLowerCase() === '#ffffff' || hex.toLowerCase() === '#f0d5a8';

  return (
    <button
      type='button'
      className={clsx(styles.swatch, pressed && styles.pressed)}
      style={{ background: hex }}
      aria-label={label}
      aria-pressed={pressed}
      onClick={onClick}
    >
      {pressed ? (
        <Check size={16} className={light ? styles.checkDark : styles.check} />
      ) : null}
    </button>
  );
}

export default ColorSwatch;
