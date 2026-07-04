export function getTodayString() {
  const today = new Date();
  const timezoneOffset = today.getTimezoneOffset() * 60_000;
  return new Date(today.getTime() - timezoneOffset).toISOString().slice(0, 10);
}

export function validateStep(stepIndex, data) {
  const errors = {};

  if (stepIndex === 0) {
    if (!data.firstName.trim()) {
      errors.firstName = 'First name is required.';
    }

    if (!data.lastName.trim()) {
      errors.lastName = 'Last name is required.';
    }

    if (!data.email.trim()) {
      errors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      errors.email = 'Enter a valid email address.';
    }

    const phone = data.phone.trim().replace(/[\s()-]/g, '');
    if (!phone) {
      errors.phone = 'Phone number is required.';
    } else if (!/^\+?[0-9]{10,15}$/.test(phone)) {
      errors.phone = 'Enter a valid phone number.';
    }
  }

  if (stepIndex === 1 && !data.jewelleryPreference) {
    errors.jewelleryPreference = 'Choose one jewellery preference.';
  }

  if (stepIndex === 2 && !data.budget) {
    errors.budget = 'Choose a budget range.';
  }

  if (stepIndex === 3) {
    const today = getTodayString();

    if (!data.preferredDate) {
      errors.preferredDate = 'Preferred date is required.';
    } else if (data.preferredDate < today) {
      errors.preferredDate = 'Choose today or a future date.';
    }

    if (!data.preferredTime) {
      errors.preferredTime = 'Preferred time is required.';
    }

    if (!data.city.trim()) {
      errors.city = 'City is required.';
    }
  }

  return errors;
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}
