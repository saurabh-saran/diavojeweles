export const STORAGE_KEY = 'diavo-jewels-funnel-progress-v1';

export const initialFormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  jewelleryPreference: '',
  budget: '',
  preferredDate: '',
  preferredTime: '',
  city: '',
  additionalNotes: '',
};

export const steps = [
  { id: 'contact', label: 'Contact' },
  { id: 'preference', label: 'Jewellery' },
  { id: 'budget', label: 'Budget' },
  { id: 'appointment', label: 'Appointment' },
  { id: 'review', label: 'Review' },
];

export const jewelleryPreferences = [
  'Engagement Ring',
  'Wedding Ring',
  'Necklace',
  'Bracelet',
  'Pendant',
  'Custom Jewellery',
];

export const budgetOptions = ['25k–50k', '50k–1L', '1L–2L', '2L+'];
