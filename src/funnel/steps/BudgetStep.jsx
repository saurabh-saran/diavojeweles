import { budgetOptions } from '../funnelData.js';
import styles from '../FunnelForm.module.css';

export default function BudgetStep({ data, errors, onChange }) {
  return (
    <fieldset className={styles.optionGroup}>
      <legend className={styles.groupLegend}>Budget</legend>
      <div className={styles.choiceGrid}>
        {budgetOptions.map((item) => {
          const selected = data.budget === item;

          return (
            <label
              className={[styles.choice, selected ? styles.choiceSelected : '']
                .filter(Boolean)
                .join(' ')}
              key={item}
            >
              <input
                type="radio"
                name="budget"
                value={item}
                checked={selected}
                onChange={(event) => onChange('budget', event.target.value)}
              />
              <span>{item}</span>
            </label>
          );
        })}
      </div>
      {errors.budget ? (
        <p className={styles.groupError} role="alert">
          {errors.budget}
        </p>
      ) : null}
    </fieldset>
  );
}
