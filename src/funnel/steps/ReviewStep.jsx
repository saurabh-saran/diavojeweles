import Button from '../../components/Button.jsx';
import styles from '../FunnelForm.module.css';

const reviewSections = [
  {
    title: 'Contact',
    stepIndex: 0,
    items: [
      ['First Name', 'firstName'],
      ['Last Name', 'lastName'],
      ['Email', 'email'],
      ['Phone Number', 'phone'],
    ],
  },
  {
    title: 'Jewellery',
    stepIndex: 1,
    items: [['Preference', 'jewelleryPreference']],
  },
  {
    title: 'Budget',
    stepIndex: 2,
    items: [['Range', 'budget']],
  },
  {
    title: 'Appointment',
    stepIndex: 3,
    items: [
      ['Preferred Date', 'preferredDate'],
      ['Preferred Time', 'preferredTime'],
      ['City', 'city'],
      ['Additional Notes', 'additionalNotes'],
    ],
  },
];

export default function ReviewStep({ data, onEditStep }) {
  return (
    <div className={styles.reviewGrid}>
      {reviewSections.map((section) => (
        <section className={styles.reviewSection} key={section.title}>
          <div className={styles.reviewHeader}>
            <h3>{section.title}</h3>
            <Button type="button" variant="ghost" onClick={() => onEditStep(section.stepIndex)}>
              Edit
            </Button>
          </div>
          <dl className={styles.reviewList}>
            {section.items.map(([label, key]) => (
              <div className={styles.reviewItem} key={key}>
                <dt>{label}</dt>
                <dd>{data[key] || 'Not provided'}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
