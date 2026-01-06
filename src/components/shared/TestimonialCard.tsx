import React from 'react';
import { Card } from '../ui/Card';
import type { Testimonial } from '../../types';

export interface TestimonialCardProps {
  testimonial: Testimonial;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  return (
    <Card variant="classified" className="h-full flex flex-col">
      <div className="flex flex-col h-full">
        {/* Declassified log header */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-[var(--accent-secondary)] border-opacity-30">
          <div className="flex items-center gap-2">
            <span className="text-[var(--accent-secondary)] text-xs font-mono uppercase tracking-wider">
              Field Report
            </span>
            <span className="text-[var(--text-muted)] text-xs">●</span>
            <span className="text-[var(--text-muted)] text-xs font-mono">
              DECLASSIFIED
            </span>
          </div>
          
          {/* Star rating */}
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }, (_, i) => (
              <span
                key={i}
                className={`text-sm ${
                  i < testimonial.rating
                    ? 'text-[var(--accent-secondary)]'
                    : 'text-gray-700'
                }`}
              >
                ★
              </span>
            ))}
          </div>
        </div>
        
        {/* Quote */}
        <blockquote className="text-[var(--text-primary)] leading-relaxed mb-4 flex-grow italic">
          "{testimonial.quote}"
        </blockquote>
        
        {/* Agent info */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-800">
          <div>
            <div className="text-[var(--text-primary)] font-semibold">
              {testimonial.name}
            </div>
            <div className="text-[var(--text-muted)] text-sm">
              {testimonial.city}
            </div>
          </div>
          
          <div className="text-[var(--accent-secondary)] text-xs font-mono uppercase tracking-wider">
            Verified
          </div>
        </div>
      </div>
    </Card>
  );
};
