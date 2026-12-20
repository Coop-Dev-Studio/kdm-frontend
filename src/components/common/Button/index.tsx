// Types & Interfaces
import type { ButtonHTMLAttributes, ReactNode } from 'react';

// Styles
import clsx from 'clsx';
import styles from './styles.module.scss';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'light';
}

function Button(props: ButtonProps) {
  const { children, variant = 'primary', className, type = 'button', ...rest } =
    props;

  return (
    <button
      type={type}
      className={clsx(styles.button, styles[variant], className)}
      {...rest}
    >
      {children}
    </button>
  );
}

export default Button;
