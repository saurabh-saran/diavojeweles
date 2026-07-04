import styles from './Input.module.css';

export default function Input({
  className = '',
  error,
  hint,
  id,
  label,
  multiline = false,
  ...props
}) {
  const Field = multiline ? 'textarea' : 'input';
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [
    hint ? hintId : null,
    error ? errorId : null,
    props['aria-describedby'],
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={[styles.field, className].filter(Boolean).join(' ')}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <Field
        className={[styles.control, multiline ? styles.textarea : ''].filter(Boolean).join(' ')}
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy || undefined}
        {...props}
      />
      {hint ? (
        <p className={styles.hint} id={hintId}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className={styles.error} id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
