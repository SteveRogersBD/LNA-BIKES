import React from 'react';
import { Card } from '../ui/Card';
import { useScrollAnimation } from '../../hooks';

interface Step {
  number: number;
  title: string;
  description: string;
}

const buySteps: Step[] = [
  {
    number: 1,
    title: 'BROWSE INVENTORY',
    description: 'Search our mission-ready bikes. Filter by category, price, and specs.',
  },
  {
    number: 2,
    title: 'REVIEW INTEL',
    description: 'Check detailed specs, inspection reports, and tactical photos.',
  },
  {
    number: 3,
    title: 'SECURE PURCHASE',
    description: 'Complete encrypted transaction with our secure payment system.',
  },
  {
    number: 4,
    title: 'DEPLOY BIKE',
    description: 'Schedule pickup or delivery. Mission begins immediately.',
  },
];

const sellSteps: Step[] = [
  {
    number: 1,
    title: 'SUBMIT BRIEFING',
    description: 'Fill out mission form with bike details and upload tactical photos.',
  },
  {
    number: 2,
    title: 'AGENT REVIEW',
    description: 'Field agent evaluates your bike within 24-48 hours.',
  },
  {
    number: 3,
    title: 'RECEIVE OFFER',
    description: 'Get fair market price based on condition and intel gathered.',
  },
  {
    number: 4,
    title: 'COMPLETE MISSION',
    description: 'Accept offer, schedule pickup, receive secure payment.',
  },
];

const StepCard: React.FC<{ step: Step; isLast: boolean }> = ({ step, isLast }) => {
  return (
    <div className="relative">
      <Card variant="default" className="h-full">
        <div className="flex items-start gap-4">
          {/* Step Number */}
          <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[var(--accent-primary)] flex items-center justify-center text-white font-bold text-xl">
            {step.number}
          </div>
          
          {/* Step Content */}
          <div className="flex-1">
            <h4 className="text-lg font-bold text-[var(--text-primary)] mb-2">
              {step.title}
            </h4>
            <p className="text-[var(--text-muted)] text-sm">
              {step.description}
            </p>
          </div>
        </div>
      </Card>
      
      {/* Connecting Line */}
      {!isLast && (
        <div className="absolute left-6 top-full w-0.5 h-6 bg-[var(--accent-primary)] opacity-30 transform -translate-x-1/2" />
      )}
    </div>
  );
};

export const HowItWorks: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div 
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`text-center mb-12 fade-in-on-scroll ${isVisible ? 'visible' : ''}`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-4">
            HOW IT <span className="text-[var(--accent-primary)]">WORKS</span>
          </h2>
          <p className="text-lg text-[var(--text-muted)] max-w-2xl mx-auto">
            Simple operations. Clear protocols. Mission success guaranteed.
          </p>
        </div>

        {/* Two-Column Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Buy Column */}
          <div>
            <div className="mb-6 text-center lg:text-left">
              <h3 className="text-2xl font-bold text-[var(--accent-secondary)] mission-label">
                BUY A BIKE
              </h3>
            </div>
            <div className="space-y-6">
              {buySteps.map((step, index) => (
                <StepCard
                  key={step.number}
                  step={step}
                  isLast={index === buySteps.length - 1}
                />
              ))}
            </div>
          </div>

          {/* Sell Column */}
          <div>
            <div className="mb-6 text-center lg:text-left">
              <h3 className="text-2xl font-bold text-[var(--accent-secondary)] mission-label">
                SELL YOUR BIKE
              </h3>
            </div>
            <div className="space-y-6">
              {sellSteps.map((step, index) => (
                <StepCard
                  key={step.number}
                  step={step}
                  isLast={index === sellSteps.length - 1}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
