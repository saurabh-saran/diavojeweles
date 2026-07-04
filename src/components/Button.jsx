import styles from './Button.module.css';

export default function Button({
  children,
  className = '',
  variant = 'primary',
  ...props
}) {
  const classNames = [styles.button, styles[variant], className]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={classNames} {...props}>
      {children}
    </button>
  );
}
