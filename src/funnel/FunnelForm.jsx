import { useEffect, useRef, useState } from 'react';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import {
  STORAGE_KEY,
  initialFormData,
  steps,
} from './funnelData.js';
import { hasErrors, validateStep } from './validation.js';
import AppointmentStep from './steps/AppointmentStep.jsx';
import BudgetStep from './steps/BudgetStep.jsx';
import ContactStep from './steps/ContactStep.jsx';
import PreferenceStep from './steps/PreferenceStep.jsx';
import ReviewStep from './steps/ReviewStep.jsx';
import heroImage from '../assets/diavo-ring.jpg';
import styles from './FunnelForm.module.css';

const HERO_IMAGE = heroImage;

const stepContent = [
  {
    title: 'Tell us who you are',
    description: 'Start with your contact details so our design team can reach you.',
    Component: ContactStep,
  },
  {
    title: 'Choose your jewellery style',
    description: 'Pick the piece you are exploring for your Diavo consultation.',
    Component: PreferenceStep,
  },
  {
    title: 'Set your budget range',
    description: 'This helps us prepare options that match your occasion and investment.',
    Component: BudgetStep,
  },
  {
    title: 'Book your appointment',
    description: 'Choose a suitable slot and add any design notes for the stylist.',
    Component: AppointmentStep,
  },
  {
    title: 'Review your details',
    description: 'Confirm everything before we create your consultation request.',
    Component: ReviewStep,
  },
];

function loadProgress() {
  try {
    // Restore saved progress once on app startup so refreshes keep the same step.
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Local storage can be disabled in private browsing; the form still works.
  }
}

function getInitialData(savedData) {
  return savedData && typeof savedData === 'object'
    ? { ...initialFormData, ...savedData }
    : { ...initialFormData };
}

function getInitialStep(savedStep) {
  return Number.isInteger(savedStep) && savedStep >= 0 && savedStep < steps.length
    ? savedStep
    : 0;
}

function createPayload(data) {
  // Keep the outbound shape in one place; this is where an API call can plug in later.
  return {
    brand: 'Diavo Jewels',
    submittedAt: new Date().toISOString(),
    customer: {
      firstName: data.firstName.trim(),
      lastName: data.lastName.trim(),
      email: data.email.trim(),
      phone: data.phone.trim(),
    },
    enquiry: {
      jewelleryPreference: data.jewelleryPreference,
      budget: data.budget,
      appointment: {
        preferredDate: data.preferredDate,
        preferredTime: data.preferredTime,
        city: data.city.trim(),
        additionalNotes: data.additionalNotes.trim(),
      },
    },
  };
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export default function FunnelForm() {
  const [savedProgress] = useState(loadProgress);
  const [formData, setFormData] = useState(getInitialData(savedProgress?.formData));
  const [currentStep, setCurrentStep] = useState(getInitialStep(savedProgress?.currentStep));
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(Boolean(savedProgress?.submitted));
  const [direction, setDirection] = useState('next');
  const stepTitleRef = useRef(null);

  const activeStep = stepContent[currentStep];
  const ActiveStepComponent = activeStep.Component;
  const isReviewStep = currentStep === steps.length - 1;

  useEffect(() => {
    saveProgress({ formData, currentStep, submitted });
  }, [formData, currentStep, submitted]);

  useEffect(() => {
    stepTitleRef.current?.focus();
  }, [currentStep, submitted]);

  function updateField(name, value) {
    setFormData((previous) => ({ ...previous, [name]: value }));

    // Clear the field error as soon as the user starts correcting that field.
    setErrors((previous) => {
      if (!previous[name]) {
        return previous;
      }

      const nextErrors = { ...previous };
      delete nextErrors[name];
      return nextErrors;
    });
  }

  function goToStep(stepIndex) {
    setDirection(stepIndex > currentStep ? 'next' : 'back');
    setCurrentStep(stepIndex);
    setErrors({});
    scrollToTop();
  }

  function handleNext() {
    // Each step validates only the fields visible on that step.
    const nextErrors = validateStep(currentStep, formData);

    if (hasErrors(nextErrors)) {
      setErrors(nextErrors);
      return;
    }

    goToStep(Math.min(currentStep + 1, steps.length - 1));
  }

  function handlePrevious() {
    goToStep(Math.max(currentStep - 1, 0));
  }

  function handleSubmit(event) {
    event.preventDefault();

    // Review can submit only after every data-entry step is still valid.
    const stepErrors = [0, 1, 2, 3].map((stepIndex) => validateStep(stepIndex, formData));
    const firstInvalidStep = stepErrors.findIndex((stepError) => hasErrors(stepError));

    if (firstInvalidStep !== -1) {
      setErrors(stepErrors[firstInvalidStep]);
      setDirection('back');
      setCurrentStep(firstInvalidStep);
      scrollToTop();
      return;
    }

    const payload = createPayload(formData);
    console.log('Diavo Jewels funnel payload:', payload);
    setSubmitted(true);
  }

  function resetForm() {
    localStorage.removeItem(STORAGE_KEY);
    setFormData({ ...initialFormData });
    setCurrentStep(0);
    setErrors({});
    setSubmitted(false);
    setDirection('next');
    scrollToTop();
  }

  return (
    <>
      <header className={styles.siteHeader}>
        <div className={styles.segmentBar} aria-label="Diavo collections">
          <span>DIAVO GOLD & DIAMONDS</span>
          <span>DIAVO 925 SILVER</span>
        </div>
        <div className={styles.deliveryBar}>
          Get your order delivered within 24-48 hours across Delhi NCR.
        </div>
        <nav className={styles.nav} aria-label="Main navigation">
          <a className={styles.logo} href="/" aria-label="Diavo Jewels home">
            <span className={styles.logoMark}>DIAVO</span>
            <span>Jewels</span>
          </a>
          <div className={styles.navLinks} aria-hidden="true">
            <span>Home</span>
            <span>Shop Silver</span>
            <span>Shop Gold & Diamond</span>
            <span>Our Story</span>
            <span>Contact Us</span>
          </div>
        </nav>
      </header>

      <main className={styles.page}>
        <section className={styles.container} aria-labelledby="funnel-heading">
          <div className={styles.intro}>
            <div>
              <p className={styles.eyebrow}>Private Jewellery Consultation</p>
              <h1 id="funnel-heading">Design your Diavo moment</h1>
            </div>
            <p className={styles.introCopy}>
              Share your preferences and we will prepare a refined appointment experience.
            </p>
          </div>

          <Card className={styles.funnelCard}>
            <form className={styles.formPanel} onSubmit={handleSubmit} noValidate>
              {submitted ? (
                <section className={styles.successPanel} aria-live="polite">
                  <div className={styles.successIcon} aria-hidden="true">
                    ✓
                  </div>
                  <h2 tabIndex="-1" ref={stepTitleRef}>
                    Consultation request received
                  </h2>
                  <p>
                    Thank you for choosing Diavo Jewels. Your details were logged as a
                    single JSON payload in the browser console.
                  </p>
                  <Button type="button" onClick={resetForm}>
                    Start a new request
                  </Button>
                </section>
              ) : (
                <>
                  <ProgressBar currentStep={currentStep} steps={steps} />

                  <div className={styles.stepHeader}>
                    <p className={styles.stepKicker}>{steps[currentStep].label}</p>
                    <h2 ref={stepTitleRef} tabIndex="-1">
                      {activeStep.title}
                    </h2>
                    <p>{activeStep.description}</p>
                  </div>

                  {hasErrors(errors) ? (
                    <div className={styles.errorSummary} role="alert">
                      Please review the highlighted field before continuing.
                    </div>
                  ) : null}

                  <div
                    className={[
                      styles.stepBody,
                      direction === 'back' ? styles.fromLeft : styles.fromRight,
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    key={steps[currentStep].id}
                  >
                    <ActiveStepComponent
                      data={formData}
                      errors={errors}
                      onChange={updateField}
                      onEditStep={goToStep}
                    />
                  </div>

                  <div className={styles.actions}>
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={handlePrevious}
                      disabled={currentStep === 0}
                    >
                      Previous
                    </Button>
                    {isReviewStep ? (
                      <Button type="submit">Submit Request</Button>
                    ) : (
                      <Button type="button" onClick={handleNext}>
                        Next
                      </Button>
                    )}
                  </div>
                </>
              )}
            </form>

            <aside className={styles.visualPanel} aria-label="Diamond jewellery preview">
              <img
                src={HERO_IMAGE}
                alt="Close-up diamond ring for Diavo jewellery consultation"
              />
              <div className={styles.visualCaption}>
                <span>Bespoke Craft</span>
                <strong>Diamonds, bridal pieces, and custom heirlooms.</strong>
              </div>
            </aside>
          </Card>
        </section>
      </main>
    </>
  );
}
