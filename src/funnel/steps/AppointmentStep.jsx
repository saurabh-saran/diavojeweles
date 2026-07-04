import Input from '../../components/Input.jsx';
import { getTodayString } from '../validation.js';
import styles from '../FunnelForm.module.css';

export default function AppointmentStep({ data, errors, onChange }) {
  return (
    <div className={styles.fieldGrid}>
      <Input
        id="preferredDate"
        label="Preferred Date"
        type="date"
        min={getTodayString()}
        value={data.preferredDate}
        error={errors.preferredDate}
        onChange={(event) => onChange('preferredDate', event.target.value)}
      />
      <Input
        id="preferredTime"
        label="Preferred Time"
        type="time"
        value={data.preferredTime}
        error={errors.preferredTime}
        onChange={(event) => onChange('preferredTime', event.target.value)}
      />
      <Input
        id="city"
        label="City"
        autoComplete="address-level2"
        value={data.city}
        error={errors.city}
        onChange={(event) => onChange('city', event.target.value)}
        placeholder="Delhi NCR"
      />
      <Input
        className={styles.fullWidth}
        id="additionalNotes"
        label="Additional Notes"
        multiline
        rows={5}
        value={data.additionalNotes}
        onChange={(event) => onChange('additionalNotes', event.target.value)}
        placeholder="Share metal choice, gemstones, design references, or sizing notes."
      />
    </div>
  );
}
