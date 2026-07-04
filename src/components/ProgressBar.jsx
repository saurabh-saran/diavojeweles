import styles from './ProgressBar.module.css';

export default function ProgressBar({ currentStep, steps }) {
  const progressPercent = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className={styles.wrapper}>
      <div className={styles.meta}>
        <span>Step {currentStep + 1} of {steps.length}</span>
        <strong>{steps[currentStep].label}</strong>
      </div>
      <div
        className={styles.track}
        role="progressbar"
        aria-label="Funnel progress"
        aria-valuemin={1}
        aria-valuemax={steps.length}
        aria-valuenow={currentStep + 1}
      >
        <span className={styles.fill} style={{ width: `${progressPercent}%` }} />
      </div>
      <ol className={styles.steps} aria-label="Form steps">
        {steps.map((step, index) => (
          <li
            className={[
              styles.step,
              index < currentStep ? styles.complete : '',
              index === currentStep ? styles.active : '',
            ]
              .filter(Boolean)
              .join(' ')}
            key={step.id}
            aria-current={index === currentStep ? 'step' : undefined}
          >
            <span className={styles.dot}>{index + 1}</span>
            <span className={styles.label}>{step.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
