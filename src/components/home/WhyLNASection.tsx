import React from 'react';
import { Card } from '../ui/Card';
import { useScrollAnimation } from '../../hooks';

interface Advantage {
  title: string;
  description: string;
  icon: string;
}

const advantages: Advantage[] = [
  {
    title: 'INTEL-VERIFIED BIKES',
    description: 'Every bike undergoes a rigorous 50-point tactical inspection by our field agents.',
    icon: '🔍',
  },
  {
    title: 'FAST OPERATIONS',
    description: 'Mission-critical speed. Browse, purchase, and deploy your bike in record time.',
    icon: '⚡',
  },
  {
    title: 'FAIR MISSION PRICING',
    description: 'Transparent pricing with no hidden costs. Every deal is a fair operation.',
    icon: '💰',
  },
  {
    title: 'SECURE TRANSACTIONS',
    description: 'Military-grade encryption protects every transaction. Your data is classified.',
    icon: '🔒',
  },
];

export const WhyLNASection: React.FC = () => {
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
            WHY <span className="text-[var(--accent-primary)]">LNA BIKE</span>?
          </h2>
          <p className="text-lg text-[var(--text-muted)] max-w-2xl mx-auto">
            Elite service. Tactical precision. Mission-ready bikes.
          </p>
        </div>

        {/* Advantage Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {advantages.map((advantage, index) => (
            <Card key={index} variant="default" hoverable>
              <div className="flex flex-col items-center text-center space-y-4">
                {/* Icon */}
                <div className="text-5xl">{advantage.icon}</div>
                
                {/* Title */}
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  {advantage.title}
                </h3>
                
                {/* Description */}
                <p className="text-[var(--text-muted)]">
                  {advantage.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
