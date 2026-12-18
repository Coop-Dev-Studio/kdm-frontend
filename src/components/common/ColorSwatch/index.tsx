import clsx from 'clsx';
import styles from './styles.module.scss';

interface ColorSwatchProps {
  label: string;
  hex: string;
  pressed: boolean;
  onClick: () => void;
}

export default function ColorSwatch(props: ColorSwatchProps) {
  const { label, hex, pressed, onClick } = props;

  return (
    <button
      type='button'
      className={clsx(styles.swatch, pressed && styles.pressed)}
      style={{ background: hex }}
      aria-label={label}
      aria-pressed={pressed}
      onClick={onClick}
    />
  );
}
