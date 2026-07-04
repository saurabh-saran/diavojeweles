import Input from '../../components/Input.jsx';
import styles from '../FunnelForm.module.css';

export default function ContactStep({ data, errors, onChange }) {
  return (
    <div className={styles.fieldGrid}>
      <Input
        id="firstName"
        label="First Name"
        autoComplete="given-name"
        value={data.firstName}
        error={errors.firstName}
        onChange={(event) => onChange('firstName', event.target.value)}
        placeholder="Aarav"
      />
      <Input
        id="lastName"
        label="Last Name"
        autoComplete="family-name"
        value={data.lastName}
        error={errors.lastName}
        onChange={(event) => onChange('lastName', event.target.value)}
        placeholder="Mehra"
      />
      <Input
        id="email"
        label="Email"
        autoComplete="email"
        type="email"
        value={data.email}
        error={errors.email}
        onChange={(event) => onChange('email', event.target.value)}
        placeholder="name@example.com"
      />
      <Input
        id="phone"
        label="Phone Number"
        autoComplete="tel"
        inputMode="tel"
        value={data.phone}
        error={errors.phone}
        onChange={(event) => onChange('phone', event.target.value)}
        placeholder="+91 98765 43210"
      />
    </div>
  );
}
