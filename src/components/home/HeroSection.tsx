import React from 'react';
import { Button } from '../ui/Button';

export interface HeroSectionProps {
  onBrowseBikes?: () => void;
  onSellBike?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBrowseBikes,
  onSellBike,
}) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `
              linear-gradient(rgba(239, 68, 68, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(239, 68, 68, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Scanning Line Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="scan-line absolute w-full h-32" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-[var(--text-primary)]">
          YOUR NEXT MISSION: <br />
          <span className="text-[var(--accent-primary)]">RIDE IMPOSSIBLE</span>
        </h1>
        
        <p className="text-lg sm:text-xl md:text-2xl text-[var(--text-muted)] mb-12 max-w-3xl mx-auto">
          Elite bikes. Tactical precision. Mission-ready inventory verified by field agents.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            variant="primary" 
            size="lg"
            onClick={onBrowseBikes}
            className="min-w-[200px]"
          >
            BROWSE BIKES
          </Button>
          <Button 
            variant="secondary" 
            size="lg"
            onClick={onSellBike}
            className="min-w-[200px]"
          >
            SELL MY BIKE
          </Button>
        </div>
      </div>
    </section>
  );
};
