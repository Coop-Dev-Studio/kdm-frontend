// Styles
import styles from './styles.module.scss';

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function Checkbox(props: CheckboxProps) {
  const { label, checked, onChange } = props;

  return (
    <label className={styles.label}>
      <input
        type='checkbox'
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      {label}
    </label>
  );
}

export default Checkbox;
