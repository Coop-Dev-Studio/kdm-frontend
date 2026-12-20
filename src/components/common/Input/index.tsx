// Types & Interfaces
import type { InputHTMLAttributes } from 'react';

// Styles
import styles from './styles.module.scss';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

function Input(props: InputProps) {
  const { label, id, ...rest } = props;
  const inputId = id ?? label;

  return (
    <label className={styles.label} htmlFor={inputId}>
      <span>{label}</span>
      <input id={inputId} className={styles.input} {...rest} />
    </label>
  );
}

export default Input;
