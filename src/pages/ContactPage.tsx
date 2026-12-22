import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  X,
} from 'lucide-react';
import { CONTACT_FORM_OPTIONS } from '../data/siteContent';
import {
  AsteriskBurst,
  OvalHighlight,
  SparkleStar,
} from '../components/HandDrawnAccents';
import { useFirebase } from '../contexts/FirebaseContext';
import { isQuotaExceededError } from '../lib/firebase';
import { submitEnquiry, VALIDATION_LIMITS } from '../lib/siteRepository';

interface ContactPageProps {
  search: string;
  onNavigate?: (to: string) => void;
}

interface FormValues {
  name: string;
  email: string;
  company: string;
  role: string;
  helpTopic: string;
  description: string;
  budget: string;
  timeline: string;
  privacyAccepted: boolean;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactPage({ search, onNavigate }: ContactPageProps) {
  const { contactSettings } = useFirebase();
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    company: '',
    role: '',
    helpTopic: CONTACT_FORM_OPTIONS.helpTopics[0],
    description: '',
    budget: '',
    timeline: '',
    privacyAccepted: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'error' | 'success'>(
    'idle'
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'fallback'>(
    'idle'
  );

  const statusRef = useRef<HTMLDivElement>(null);
  const privacyTriggerRef = useRef<HTMLButtonElement>(null);

  // Pre-select service topic when coming from a Services page CTA
  useEffect(() => {
    const params = new URLSearchParams(search);
    const serviceParam = params.get('service');
    if (
      serviceParam &&
      CONTACT_FORM_OPTIONS.helpTopics.includes(serviceParam)
    ) {
      setValues((prev) => ({ ...prev, helpTopic: serviceParam }));
    }
  }, [search]);

  // Close privacy notice modal on Escape
  useEffect(() => {
    if (!privacyModalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPrivacyModalOpen(false);
        privacyTriggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [privacyModalOpen]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const limits = VALIDATION_LIMITS.enquiry;
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedDesc = form.description.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name.';
    } else if (trimmedName.length > limits.nameMax) {
      nextErrors.name = `Name must be ${limits.nameMax} characters or fewer.`;
    }
    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your work email address.';
    } else if (
      trimmedEmail.length > limits.emailMax ||
      !EMAIL_PATTERN.test(trimmedEmail)
    ) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.company.trim().length > limits.companyMax) {
      nextErrors.company = `Organization name must be ${limits.companyMax} characters or fewer.`;
    }
    if (form.role.trim().length > limits.roleMax) {
      nextErrors.role = `Role must be ${limits.roleMax} characters or fewer.`;
    }
    if (!trimmedDesc) {
      nextErrors.description =
        'Please share a short description of what you would like to improve.';
    } else if (trimmedDesc.length < limits.descriptionMin) {
      nextErrors.description =
        `Please add a little more detail (at least ${limits.descriptionMin} characters).`;
    } else if (trimmedDesc.length > limits.descriptionMax) {
      nextErrors.description = `Please keep your description under ${limits.descriptionMax} characters.`;
    }
    if (!form.privacyAccepted) {
      nextErrors.privacyAccepted =
        'Please acknowledge the privacy notice before submitting.';
    }
    return nextErrors;
  };

  const handleFieldChange = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (submitStatus === 'error') {
      setSubmitStatus('idle');
      setServerError(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate(values);
    setErrors(validationErrors);
    setServerError(null);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitStatus('error');
      requestAnimationFrame(() => {
        statusRef.current?.focus();
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const refId = await submitEnquiry(values);
      setSubmittedRefId(refId);
      setSubmitStatus('success');
      requestAnimationFrame(() => {
        statusRef.current?.focus();
      });
    } catch (error) {
      setServerError(
        isQuotaExceededError(error)
          ? 'Daily submission quota has been reached. Please copy your brief and try again tomorrow.'
          : 'We could not save your enquiry right now. Please check your connection and try again.'
      );
      setSubmitStatus('error');
      requestAnimationFrame(() => {
        statusRef.current?.focus();
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues({
      name: '',
      email: '',
      company: '',
      role: '',
      helpTopic: CONTACT_FORM_OPTIONS.helpTopics[0],
      description: '',
      budget: '',
      timeline: '',
      privacyAccepted: false,
    });
    setErrors({});
    setServerError(null);
    setSubmittedRefId(null);
    setSubmitStatus('idle');
    setCopyState('idle');
  };

  const formattedBrief = [
    'SOLVLABS Project Brief',
    `Name: ${values.name.trim()}`,
    `Work email: ${values.email.trim()}`,
    values.company.trim() ? `Organization: ${values.company.trim()}` : null,
    values.role.trim() ? `Role: ${values.role.trim()}` : null,
    `Help topic: ${values.helpTopic}`,
    values.budget ? `Budget range: ${values.budget}` : null,
    values.timeline ? `Timeline: ${values.timeline}` : null,
    '',
    'Project description:',
    values.description.trim(),
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  const handleCopyBrief = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(formattedBrief);
        setCopyState('copied');
        window.setTimeout(() => setCopyState('idle'), 2600);
        return;
      }
    } catch {
      // Fall through to selectable plain-text view
    }
    setCopyState('fallback');
  };

  const inputBaseClass = (hasError: boolean) =>
    `w-full rounded-xl bg-white border px-4 py-3 min-h-[46px] text-[15px] text-[#101A2C] placeholder:text-[#98A2B3] transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/20'
        : 'border-[#D5DCE8] hover:border-[#98A2B3] focus:border-[#20B486] focus:ring-[#20B486]/20'
    }`;

  return (
    <div className="page-enter">
      {/* Page Hero */}
      <section
        aria-labelledby="contact-heading"
        className="relative overflow-hidden pt-14 pb-12 sm:pt-20 sm:pb-16 border-b border-[#E4E8F0] bg-[#F8F9FC]"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="relative max-w-3xl mx-auto text-center">
            <SparkleStar
              color="#3568F5"
              className="hidden sm:block absolute -top-4 -right-6 w-12 h-12 pointer-events-none accent-float"
            />
            <AsteriskBurst
              color="#20B486"
              className="hidden sm:block absolute bottom-2 -left-10 w-8 h-8 pointer-events-none accent-spin-slow"
            />
            <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#0F7659] mb-5">
              Contact
            </p>
            <h1
              id="contact-heading"
              className="font-display font-bold text-[#101A2C] text-[clamp(2.2rem,4.4vw,3.75rem)] leading-[1.08] tracking-[-0.035em] mb-6"
            >
              Let’s discuss the problem you want to{' '}
              <OvalHighlight className="border-[#3568F5] bg-[#EDF2FF]">
                solve.
              </OvalHighlight>
            </h1>
            <p className="text-[#475467] text-lg sm:text-[19px] leading-[1.65] max-w-[58ch] mx-auto">
              Share a little about your organization and what you would like to
              improve. We’ll review your enquiry and get back to you using the
              contact details you provide.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="relative overflow-hidden py-14 sm:py-20 bg-white">
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Form Column */}
            <div className="lg:col-span-8">
              {/* Accessible Status Banner */}
              {submitStatus === 'error' && (
                <div
                  ref={statusRef}
                  tabIndex={-1}
                  role="alert"
                  aria-live="assertive"
                  className="mb-8 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] px-5 py-4 flex items-start gap-3.5 text-[#991B1B]"
                >
                  <AlertCircle
                    className="w-5 h-5 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-sm sm:text-[15px] font-medium leading-[1.5]">
                    {serverError ||
                      'We couldn’t send your enquiry. Please check the required fields and try again.'}
                  </p>
                </div>
              )}

              {submitStatus === 'success' ? (
                <div
                  ref={statusRef}
                  tabIndex={-1}
                  role="status"
                  aria-live="polite"
                  className="editorial-card rounded-3xl p-8 sm:p-12 bg-[#F8F9FC] border border-[#C8EADF]"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#E6F7F1] text-[#0F7659] flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h2 className="font-display font-bold text-[#101A2C] text-2xl sm:text-3xl tracking-[-0.025em] mb-4">
                    Enquiry received
                  </h2>
                  <p className="text-[#475467] text-base sm:text-lg leading-[1.65] mb-5">
                    Thank you for contacting SOLVLABS. Your enquiry has been
                    saved securely for our team to review, and we will follow up
                    using the email address you provided.
                  </p>
                  {submittedRefId && (
                    <p className="text-sm text-[#101A2C] bg-white border border-[#E4E8F0] rounded-xl px-4 py-3 mb-6 tabular-nums">
                      Reference ID:{' '}
                      <span className="font-mono font-semibold text-[#0F7659]">
                        {submittedRefId}
                      </span>
                    </p>
                  )}
                  {copyState === 'fallback' && (
                    <div className="mb-6">
                      <label
                        htmlFor="copyable-brief"
                        className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#0F7659] mb-2"
                      >
                        Select and copy your project brief
                      </label>
                      <textarea
                        id="copyable-brief"
                        readOnly
                        rows={7}
                        value={formattedBrief}
                        onFocus={(e) => e.currentTarget.select()}
                        className="w-full rounded-xl bg-white border border-[#D5DCE8] px-4 py-3 text-sm text-[#101A2C] font-mono leading-relaxed"
                      />
                    </div>
                  )}
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#20B486] hover:bg-[#29C494] text-[#101A2C] text-sm font-semibold px-6 py-3 min-h-[44px] transition-colors cursor-pointer"
                    >
                      {copyState === 'copied' ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          Brief copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          Copy project brief
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center rounded-full bg-[#101A2C] hover:bg-[#1B2942] text-white text-sm font-semibold px-6 py-3 min-h-[44px] transition-colors cursor-pointer"
                    >
                      Send another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="editorial-card rounded-3xl p-6 sm:p-10 bg-[#F8F9FC] space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#101A2C] mb-2"
                      >
                        Name{' '}
                        <span className="text-[#DC2626]" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        placeholder="Your full name"
                        className={inputBaseClass(Boolean(errors.name))}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Work email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#101A2C] mb-2"
                      >
                        Work email{' '}
                        <span className="text-[#DC2626]" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={values.email}
                        onChange={(e) =>
                          handleFieldChange('email', e.target.value)
                        }
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                        placeholder="you@organization.com"
                        className={inputBaseClass(Boolean(errors.email))}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Company / organization */}
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-sm font-semibold text-[#101A2C] mb-2"
                      >
                        Company or organization{' '}
                        <span className="font-normal text-[#667085]">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={values.company}
                        onChange={(e) =>
                          handleFieldChange('company', e.target.value)
                        }
                        placeholder="Organization name"
                        className={inputBaseClass(false)}
                      />
                    </div>

                    {/* Role */}
                    <div>
                      <label
                        htmlFor="contact-role"
                        className="block text-sm font-semibold text-[#101A2C] mb-2"
                      >
                        Your role{' '}
                        <span className="font-normal text-[#667085]">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="contact-role"
                        name="role"
                        type="text"
                        autoComplete="organization-title"
                        value={values.role}
                        onChange={(e) => handleFieldChange('role', e.target.value)}
                        placeholder="e.g. Operations Manager"
                        className={inputBaseClass(false)}
                      />
                    </div>
                  </div>

                  {/* Help topic */}
                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-semibold text-[#101A2C] mb-2"
                    >
                      What do you need help with?
                    </label>
                    <select
                      id="contact-topic"
                      name="helpTopic"
                      value={values.helpTopic}
                      onChange={(e) =>
                        handleFieldChange('helpTopic', e.target.value)
                      }
                      className={inputBaseClass(false)}
                    >
                      {CONTACT_FORM_OPTIONS.helpTopics.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Project description */}
                  <div>
                    <label
                      htmlFor="contact-description"
                      className="block text-sm font-semibold text-[#101A2C] mb-2"
                    >
                      Project description{' '}
                      <span className="text-[#DC2626]" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <textarea
                      id="contact-description"
                      name="description"
                      rows={5}
                      required
                      value={values.description}
                      onChange={(e) =>
                        handleFieldChange('description', e.target.value)
                      }
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={
                        errors.description
                          ? 'contact-description-error'
                          : 'contact-description-hint'
                      }
                      placeholder="Describe the process or problem you want to improve, who is affected, and what a better outcome looks like."
                      className={`${inputBaseClass(
                        Boolean(errors.description)
                      )} resize-y min-h-[132px]`}
                    />
                    <p
                      id="contact-description-hint"
                      className="mt-1.5 text-xs text-[#667085]"
                    >
                      No technical specification needed—plain language is great.
                    </p>
                    {errors.description && (
                      <p
                        id="contact-description-error"
                        className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                      >
                        {errors.description}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Budget range */}
                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="block text-sm font-semibold text-[#101A2C] mb-2"
                      >
                        Budget range{' '}
                        <span className="font-normal text-[#667085]">
                          (optional)
                        </span>
                      </label>
                      <select
                        id="contact-budget"
                        name="budget"
                        value={values.budget}
                        onChange={(e) =>
                          handleFieldChange('budget', e.target.value)
                        }
                        className={inputBaseClass(false)}
                      >
                        <option value="">Select an option</option>
                        {CONTACT_FORM_OPTIONS.budgetRanges.map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Timeline */}
                    <div>
                      <label
                        htmlFor="contact-timeline"
                        className="block text-sm font-semibold text-[#101A2C] mb-2"
                      >
                        Timeline{' '}
                        <span className="font-normal text-[#667085]">
                          (optional)
                        </span>
                      </label>
                      <select
                        id="contact-timeline"
                        name="timeline"
                        value={values.timeline}
                        onChange={(e) =>
                          handleFieldChange('timeline', e.target.value)
                        }
                        className={inputBaseClass(false)}
                      >
                        <option value="">Select an option</option>
                        {CONTACT_FORM_OPTIONS.timelines.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Privacy Acknowledgement */}
                  <div className="pt-1">
                    <div className="flex items-start gap-3">
                      <input
                        id="contact-privacy"
                        name="privacyAccepted"
                        type="checkbox"
                        required
                        checked={values.privacyAccepted}
                        onChange={(e) =>
                          handleFieldChange('privacyAccepted', e.target.checked)
                        }
                        aria-invalid={Boolean(errors.privacyAccepted)}
                        aria-describedby={
                          errors.privacyAccepted
                            ? 'contact-privacy-error'
                            : undefined
                        }
                        className="mt-1 w-5 h-5 rounded border-[#D5DCE8] text-[#20B486] focus:ring-[#20B486] shrink-0 cursor-pointer"
                      />
                      <label
                        htmlFor="contact-privacy"
                        className="text-sm text-[#475467] leading-[1.55] cursor-pointer"
                      >
                        I acknowledge the{' '}
                        <button
                          ref={privacyTriggerRef}
                          type="button"
                          onClick={() => setPrivacyModalOpen(true)}
                          className="text-[#0F7659] font-semibold underline underline-offset-2 hover:text-[#101A2C] transition-colors"
                        >
                          privacy notice
                        </button>{' '}
                        and consent to SOLVLABS storing this enquiry so our team
                        can review and respond.{' '}
                        <span className="text-[#DC2626]" aria-hidden="true">
                          *
                        </span>
                      </label>
                    </div>
                    {errors.privacyAccepted && (
                      <p
                        id="contact-privacy-error"
                        className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                      >
                        {errors.privacyAccepted}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#20B486] hover:bg-[#29C494] disabled:opacity-65 disabled:cursor-not-allowed text-[#101A2C] text-[15px] font-semibold px-8 py-3.5 min-h-[48px] transition-colors shadow-[0_10px_24px_-10px_rgba(32,180,134,0.65)] cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2
                            className="w-4 h-4 animate-spin"
                            aria-hidden="true"
                          />
                          Sending enquiry...
                        </>
                      ) : (
                        'Send Enquiry'
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Side Note */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-3xl bg-[#F8F9FC] border border-[#E4E8F0] p-7">
                <h2 className="font-display font-bold text-[#101A2C] text-xl tracking-[-0.02em] mb-4">
                  What happens next
                </h2>
                <ol className="space-y-4 text-sm text-[#475467] leading-[1.6]">
                  <li className="flex gap-3">
                    <span className="text-[#20B486] font-semibold tabular-nums shrink-0">
                      01
                    </span>
                    <span>
                      We review the operational challenge and goals you share.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#20B486] font-semibold tabular-nums shrink-0">
                      02
                    </span>
                    <span>
                      We arrange a short discovery conversation to clarify
                      context and priorities.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#20B486] font-semibold tabular-nums shrink-0">
                      03
                    </span>
                    <span>
                      We outline practical next steps—whether a focused prototype,
                      phased build, or technical guidance.
                    </span>
                  </li>
                </ol>
              </div>

              <div className="rounded-3xl bg-white border border-[#E4E8F0] p-7">
                <h2 className="font-display font-bold text-[#101A2C] text-lg tracking-[-0.02em] mb-2">
                  Direct contact details
                </h2>
                {contactSettings &&
                (contactSettings.email ||
                  contactSettings.phone ||
                  contactSettings.location) ? (
                  <div className="space-y-2 text-sm text-[#475467]">
                    {contactSettings.email && (
                      <p>
                        <a
                          href={`mailto:${contactSettings.email}`}
                          className="text-[#0F7659] font-medium hover:text-[#101A2C] underline underline-offset-4"
                        >
                          {contactSettings.email}
                        </a>
                      </p>
                    )}
                    {contactSettings.phone && (
                      <p>
                        <a
                          href={`tel:${contactSettings.phone.replace(/\s+/g, '')}`}
                          className="hover:text-[#101A2C]"
                        >
                          {contactSettings.phone}
                        </a>
                      </p>
                    )}
                    {contactSettings.location && <p>{contactSettings.location}</p>}
                  </div>
                ) : (
                  <p className="text-sm text-[#667085] leading-[1.6]">
                    Official email, phone, and office details will appear here
                    once published in the admin console.
                  </p>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Accessible Privacy Notice Dialog */}
      {privacyModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-dialog-title"
          className="fixed inset-0 z-[70] flex items-center justify-center p-5 bg-[#101A2C]/60 backdrop-blur-xs"
          onClick={() => {
            setPrivacyModalOpen(false);
            privacyTriggerRef.current?.focus();
          }}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-7 sm:p-8 shadow-2xl border border-[#E4E8F0]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <h2
                id="privacy-dialog-title"
                className="font-display font-bold text-[#101A2C] text-2xl tracking-[-0.02em]"
              >
                Privacy Notice
              </h2>
              <button
                type="button"
                aria-label="Close privacy notice"
                onClick={() => {
                  setPrivacyModalOpen(false);
                  privacyTriggerRef.current?.focus();
                }}
                className="w-10 h-10 rounded-full hover:bg-[#F8F9FC] flex items-center justify-center text-[#667085] hover:text-[#101A2C] transition-colors shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="space-y-3 text-sm sm:text-[15px] text-[#475467] leading-[1.65]">
              <p>
                Information submitted through this form is saved securely in the
                SOLVLABS Firestore database solely so authorized team members can
                review your request and respond.
              </p>
              <p>
                Enquiry records are protected by access rules so other visitors
                cannot view your contact details or project brief. Please avoid
                including confidential passwords or regulated personal data.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              {onNavigate ? (
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    setPrivacyModalOpen(false);
                    onNavigate('/privacy');
                  }}
                  className="text-sm font-semibold text-[#1D4ED8] hover:text-[#101A2C] underline underline-offset-4 transition-colors"
                >
                  Read full Privacy draft
                </a>
              ) : (
                <span />
              )}
              <button
                type="button"
                onClick={() => {
                  setPrivacyModalOpen(false);
                  privacyTriggerRef.current?.focus();
                }}
                className="rounded-full bg-[#101A2C] hover:bg-[#1B2942] text-white text-sm font-semibold px-6 py-2.5 min-h-[42px] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
