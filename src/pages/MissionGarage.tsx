import React from 'react';
import { PageLayout } from '../components/layout/PageLayout';
import { ServiceCard } from '../components/shared/ServiceCard';
import { services } from '../data/services';

export const MissionGarage: React.FC = () => {
  return (
    <PageLayout>
      <div className="min-h-screen bg-[var(--bg-primary)] py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-4 mission-label">
              MISSION GARAGE
            </h1>
            <p className="text-[var(--text-muted)] text-lg max-w-2xl mx-auto">
              Elite maintenance and customization services for your tactical cycling operations
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          {/* Additional Info Section */}
          <div className="mt-16 bg-[var(--bg-panel)] border border-[var(--accent-secondary)] rounded-lg p-8">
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
                  NEED SPECIALIZED SERVICE?
                </h3>
                <p className="text-[var(--text-muted)] text-sm">
                  Contact our field operations team for custom service requests or to schedule an
                  appointment. We're here to keep your mission-critical equipment in peak condition.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};
