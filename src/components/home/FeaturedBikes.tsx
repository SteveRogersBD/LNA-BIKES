import React from 'react';
import type { Bike } from '../../types';
import { BikeCard } from '../bikes/BikeCard';
import { Button } from '../ui/Button';
import { useScrollAnimation } from '../../hooks';

export interface FeaturedBikesProps {
  bikes: Bike[];
  onBikeClick: (bikeId: string) => void;
  onViewInventory?: () => void;
}

export const FeaturedBikes: React.FC<FeaturedBikesProps> = ({
  bikes,
  onBikeClick,
  onViewInventory,
}) => {
  // Display first 3-4 bikes as featured
  const featuredBikes = bikes.slice(0, 4);
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[var(--bg-panel)] bg-opacity-30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div 
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`text-center mb-12 fade-in-on-scroll ${isVisible ? 'visible' : ''}`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-4">
            <span className="text-[var(--accent-primary)]">MISSION-READY</span> BIKES
          </h2>
          <p className="text-lg text-[var(--text-muted)] max-w-2xl mx-auto">
            Elite inventory. Tactical precision. Verified by field agents.
          </p>
        </div>

        {/* Featured Bikes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {featuredBikes.map((bike) => (
            <BikeCard key={bike.id} bike={bike} onClick={onBikeClick} />
          ))}
        </div>

        {/* View Full Inventory CTA */}
        <div className="text-center">
          <Button
            variant="secondary"
            size="lg"
            onClick={onViewInventory}
            className="min-w-[250px]"
          >
            VIEW FULL INVENTORY
          </Button>
        </div>
      </div>
    </section>
  );
};
