import React from 'react';
import type { Bike } from '../../types';
import { BikeCard } from './BikeCard';

export interface BikeGridProps {
  bikes: Bike[];
  onBikeClick: (bikeId: string) => void;
}

export const BikeGrid: React.FC<BikeGridProps> = ({ bikes, onBikeClick }) => {
  // Handle empty state
  if (bikes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2 uppercase tracking-wide">
            No Bikes Match Your Mission Parameters
          </h3>
          <p className="text-[var(--text-muted)] mb-6">
            Adjust your filters to discover more mission-ready bikes.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {bikes.map((bike) => (
        <BikeCard key={bike.id} bike={bike} onClick={onBikeClick} />
      ))}
    </div>
  );
};
