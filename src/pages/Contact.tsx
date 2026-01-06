import React, { useState } from 'react';
import { PageLayout } from '../components/layout/PageLayout';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { validateEmail, validatePhone, validateRequired } from '../utils/validation';
import type { ContactForm } from '../types';

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Validate name
    const nameError = validateRequired(formData.name, 'Name');
    if (nameError) newErrors.name = nameError;

    // Validate email
    const emailError = validateEmail(formData.email);
    if (emailError) newErrors.email = emailError;

    // Validate phone
    const phoneError = validatePhone(formData.phone);
    if (phoneError) newErrors.phone = phoneError;

    // Validate message
    const messageError = validateRequired(formData.message, 'Message');
    if (messageError) newErrors.message = messageError;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      // Form is valid, show confirmation
      setSubmitted(true);
      // In a real app, this would send data to a backend
      console.log('Contact form submitted:', formData);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <PageLayout>
        <div className="min-h-screen bg-[var(--bg-primary)] py-16 px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-[var(--bg-panel)] border border-green-500 rounded-lg p-8 text-center">
              <div className="mb-6">
                <svg
                  className="w-16 h-16 mx-auto text-green-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4 mission-label">
                MESSAGE TRANSMITTED
              </h2>
              <p className="text-[var(--text-muted)] mb-6">
                Your message has been successfully received by LNA Command Center.
              </p>
              <div className="bg-[var(--bg-primary)] border border-[var(--accent-secondary)] rounded p-4 mb-6">
                <p className="text-[var(--text-primary)] text-sm">
                  <span className="text-[var(--accent-secondary)] font-semibold">PRIORITY:</span>{' '}
                  Our team will respond to your inquiry within 24 hours.
                </p>
              </div>
              <Button variant="primary" onClick={handleReset}>
                Send Another Message
              </Button>
            </div>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="min-h-screen bg-[var(--bg-primary)] py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-4 mission-label">
              NEED A SPECIAL OPERATION?
            </h1>
            <p className="text-[var(--text-muted)] text-lg">
              Contact our Command Center for specialized assistance
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <div>
              <form
                onSubmit={handleSubmit}
                className="bg-[var(--bg-panel)] rounded-lg p-8 space-y-6"
              >
                <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-4 mission-label">
                  SEND MESSAGE
                </h2>

                <Input
                  label="Name"
                  value={formData.name}
                  onChange={(value) => setFormData({ ...formData, name: value })}
                  error={errors.name}
                  required
                  placeholder="Enter your full name"
                />

                <Input
                  label="Email"
                  type="email"
                  value={formData.email}
                  onChange={(value) => setFormData({ ...formData, email: value })}
                  error={errors.email}
                  required
                  placeholder="your.email@example.com"
                />

                <Input
                  label="Phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(value) => setFormData({ ...formData, phone: value })}
                  error={errors.phone}
                  required
                  placeholder="(555) 123-4567"
                />

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-[var(--text-primary)] mb-2 mission-label"
                  >
                    Message
                    <span className="text-[var(--accent-primary)] ml-1">*</span>
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={6}
                    placeholder="Describe your special operation requirements..."
                    className={`w-full px-4 py-2.5 bg-[var(--bg-panel-alt)] border rounded-md text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 transition-all duration-200 ${
                      errors.message
                        ? 'border-[var(--accent-primary)] focus:ring-[var(--accent-primary)] focus:border-[var(--accent-primary)]'
                        : 'border-gray-700 focus:ring-[var(--accent-secondary)] focus:border-[var(--accent-secondary)]'
                    }`}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && (
                    <span
                      id="message-error"
                      className="text-sm text-[var(--accent-primary)] flex items-center gap-1 mt-1.5"
                      role="alert"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.message}
                    </span>
                  )}
                </div>

                <div className="pt-4">
                  <Button type="submit" variant="primary" fullWidth size="lg">
                    CONTACT COMMAND CENTER
                  </Button>
                </div>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <div className="bg-[var(--bg-panel)] rounded-lg p-8">
                <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-6 mission-label">
                  COMMAND CENTER
                </h2>

                <div className="space-y-6">
                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-[var(--bg-panel-alt)] rounded-lg flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-[var(--accent-primary)]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1 mission-label">
                        EMAIL
                      </h3>
                      <a
                        href="mailto:contact@lnabike.com"
                        className="text-[var(--text-muted)] hover:text-[var(--accent-secondary)] transition-colors"
                      >
                        contact@lnabike.com
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-[var(--bg-panel-alt)] rounded-lg flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-[var(--accent-primary)]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1 mission-label">
                        PHONE
                      </h3>
                      <a
                        href="tel:+15551234567"
                        className="text-[var(--text-muted)] hover:text-[var(--accent-secondary)] transition-colors"
                      >
                        (555) 123-4567
                      </a>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-[var(--bg-panel-alt)] rounded-lg flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-[var(--accent-primary)]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1 mission-label">
                        LOCATION
                      </h3>
                      <p className="text-[var(--text-muted)]">
                        San Francisco, CA
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Info Card */}
              <div className="bg-[var(--bg-panel)] border border-[var(--accent-secondary)] rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <svg
                    className="w-6 h-6 text-[var(--accent-secondary)] flex-shrink-0 mt-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2 mission-label">
                      RESPONSE TIME
                    </h3>
                    <p className="text-[var(--text-muted)] text-sm">
                      Our tactical support team monitors all incoming transmissions. Expect a
                      response within 24 hours for standard inquiries. Urgent operations receive
                      priority handling.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};
