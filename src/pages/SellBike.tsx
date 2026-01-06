import React, { useState } from 'react';
import { PageLayout } from '../components/layout/PageLayout';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Button } from '../components/ui/Button';
import {
  validateEmail,
  validatePhone,
  validateRequired,
  validateYear,
  validatePositiveNumber,
} from '../utils/validation';
import type { SellBikeForm } from '../types';

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  bikeMake?: string;
  bikeModel?: string;
  bikeYear?: string;
  bikeMileage?: string;
  condition?: string;
}

export const SellBike: React.FC = () => {
  const [formData, setFormData] = useState<SellBikeForm>({
    name: '',
    email: '',
    phone: '',
    bikeMake: '',
    bikeModel: '',
    bikeYear: new Date().getFullYear(),
    bikeMileage: 0,
    condition: '',
    images: [],
    additionalNotes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  const conditionOptions = [
    { value: 'Excellent', label: 'Excellent - Like new, minimal wear' },
    { value: 'Good', label: 'Good - Well maintained, some wear' },
    { value: 'Fair', label: 'Fair - Functional, visible wear' },
    { value: 'Poor', label: 'Poor - Needs repairs' },
  ];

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

    // Validate bike make
    const makeError = validateRequired(formData.bikeMake, 'Bike make');
    if (makeError) newErrors.bikeMake = makeError;

    // Validate bike model
    const modelError = validateRequired(formData.bikeModel, 'Bike model');
    if (modelError) newErrors.bikeModel = modelError;

    // Validate bike year
    const yearError = validateYear(formData.bikeYear);
    if (yearError) newErrors.bikeYear = yearError;

    // Validate bike mileage
    const mileageError = validatePositiveNumber(formData.bikeMileage, 'Mileage');
    if (mileageError) newErrors.bikeMileage = mileageError;

    // Validate condition
    const conditionError = validateRequired(formData.condition, 'Condition');
    if (conditionError) newErrors.condition = conditionError;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      // Form is valid, show confirmation
      setSubmitted(true);
      // In a real app, this would send data to a backend
      console.log('Form submitted:', formData);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const fileArray = Array.from(files);
      setFormData({ ...formData, images: fileArray });

      // Create preview URLs
      const previews = fileArray.map((file) => URL.createObjectURL(file));
      setImagePreviews(previews);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      bikeMake: '',
      bikeModel: '',
      bikeYear: new Date().getFullYear(),
      bikeMileage: 0,
      condition: '',
      images: [],
      additionalNotes: '',
    });
    setErrors({});
    setSubmitted(false);
    setImagePreviews([]);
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
                MISSION BRIEFING RECEIVED
              </h2>
              <p className="text-[var(--text-muted)] mb-6">
                Your bike submission has been successfully transmitted to LNA headquarters.
              </p>
              <div className="bg-[var(--bg-primary)] border border-[var(--accent-secondary)] rounded p-4 mb-6">
                <p className="text-[var(--text-primary)] text-sm">
                  <span className="text-[var(--accent-secondary)] font-semibold">CLASSIFIED:</span>{' '}
                  An LNA field agent will review your briefing within 24–48 hours and contact you
                  with next steps.
                </p>
              </div>
              <Button variant="primary" onClick={handleReset}>
                Submit Another Bike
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
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-4 mission-label">
              SELL YOUR BIKE
            </h1>
            <p className="text-[var(--text-muted)] text-lg">
              Submit your bike details for evaluation by our field agents
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-[var(--bg-panel)] rounded-lg p-8 space-y-6">
            {/* Contact Information Section */}
            <div className="border-b border-gray-700 pb-6">
              <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-4 mission-label">
                CONTACT INFORMATION
              </h2>
              <div className="space-y-4">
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
              </div>
            </div>

            {/* Bike Details Section */}
            <div className="border-b border-gray-700 pb-6">
              <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-4 mission-label">
                BIKE DETAILS
              </h2>
              <div className="space-y-4">
                <Input
                  label="Make"
                  value={formData.bikeMake}
                  onChange={(value) => setFormData({ ...formData, bikeMake: value })}
                  error={errors.bikeMake}
                  required
                  placeholder="e.g., Trek, Specialized, Giant"
                />
                <Input
                  label="Model"
                  value={formData.bikeModel}
                  onChange={(value) => setFormData({ ...formData, bikeModel: value })}
                  error={errors.bikeModel}
                  required
                  placeholder="e.g., FX 3, Allez, Escape"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Year"
                    type="number"
                    value={formData.bikeYear.toString()}
                    onChange={(value) =>
                      setFormData({ ...formData, bikeYear: parseInt(value) || 0 })
                    }
                    error={errors.bikeYear}
                    required
                    placeholder="2020"
                  />
                  <Input
                    label="Mileage (km)"
                    type="number"
                    value={formData.bikeMileage.toString()}
                    onChange={(value) =>
                      setFormData({ ...formData, bikeMileage: parseInt(value) || 0 })
                    }
                    error={errors.bikeMileage}
                    required
                    placeholder="1000"
                  />
                </div>
                <Select
                  label="Condition"
                  options={conditionOptions}
                  value={formData.condition}
                  onChange={(value) => setFormData({ ...formData, condition: value })}
                  error={errors.condition}
                  required
                  placeholder="Select bike condition"
                />
              </div>
            </div>

            {/* Photos Section */}
            <div className="border-b border-gray-700 pb-6">
              <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-4 mission-label">
                PHOTOS
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-2 mission-label">
                    Upload Images
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="w-full px-4 py-2.5 bg-[var(--bg-panel-alt)] border border-gray-700 rounded-md text-[var(--text-primary)] file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-[var(--accent-primary)] file:text-white hover:file:bg-red-600 cursor-pointer"
                  />
                  <p className="text-xs text-[var(--text-muted)] mt-2">
                    Upload clear photos of your bike from multiple angles
                  </p>
                </div>
                {imagePreviews.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {imagePreviews.map((preview, index) => (
                      <div key={index} className="relative aspect-square">
                        <img
                          src={preview}
                          alt={`Preview ${index + 1}`}
                          className="w-full h-full object-cover rounded border border-gray-700"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Additional Notes Section */}
            <div>
              <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-4 mission-label">
                ADDITIONAL NOTES
              </h2>
              <div>
                <label
                  htmlFor="additionalNotes"
                  className="block text-sm font-medium text-[var(--text-primary)] mb-2 mission-label"
                >
                  Additional Information
                </label>
                <textarea
                  id="additionalNotes"
                  value={formData.additionalNotes}
                  onChange={(e) =>
                    setFormData({ ...formData, additionalNotes: e.target.value })
                  }
                  rows={4}
                  placeholder="Any additional details about your bike, modifications, or special features..."
                  className="w-full px-4 py-2.5 bg-[var(--bg-panel-alt)] border border-gray-700 rounded-md text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-secondary)] focus:border-[var(--accent-secondary)] transition-all duration-200"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <Button type="submit" variant="primary" fullWidth size="lg">
                SUBMIT MISSION BRIEFING
              </Button>
            </div>
          </form>

          {/* Reassurance Copy */}
          <div className="mt-8 bg-[var(--bg-panel)] border border-[var(--accent-secondary)] rounded-lg p-6">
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
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              <div>
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2 mission-label">
                  SECURE TRANSMISSION
                </h3>
                <p className="text-[var(--text-muted)] text-sm">
                  Your information is encrypted and secure. An LNA field agent will review your
                  briefing within 24–48 hours and contact you with a fair market evaluation and
                  next steps.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};
