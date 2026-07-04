import { jewelleryPreferences } from '../funnelData.js';
import styles from '../FunnelForm.module.css';

export default function PreferenceStep({ data, errors, onChange }) {
  return (
    <fieldset className={styles.optionGroup}>
      <legend className={styles.groupLegend}>Jewellery Preference</legend>
      <div className={styles.choiceGrid}>
        {jewelleryPreferences.map((item) => {
          const selected = data.jewelleryPreference === item;

          return (
            <label
              className={[styles.choice, selected ? styles.choiceSelected : '']
                .filter(Boolean)
                .join(' ')}
              key={item}
            >
              <input
                type="radio"
                name="jewelleryPreference"
                value={item}
                checked={selected}
                onChange={(event) => onChange('jewelleryPreference', event.target.value)}
              />
              <span>{item}</span>
            </label>
          );
        })}
      </div>
      {errors.jewelleryPreference ? (
        <p className={styles.groupError} role="alert">
          {errors.jewelleryPreference}
        </p>
      ) : null}
    </fieldset>
  );
}
