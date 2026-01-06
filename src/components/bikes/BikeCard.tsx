import React from 'react';
import type { Bike } from '../../types';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export interface BikeCardProps {
  bike: Bike;
  onClick: (bikeId: string) => void;
}

export const BikeCard: React.FC<BikeCardProps> = ({ bike, onClick }) => {
  const handleClick = () => {
    onClick(bike.id);
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'MISSION READY':
        return 'success';
      case 'UNDER INSPECTION':
        return 'warning';
      case 'RESERVED':
        return 'info';
      default:
        return 'default';
    }
  };

  return (
    <Card variant="dossier" hoverable onClick={handleClick}>
      {/* Bike Image */}
      <div className="relative aspect-[4/3] mb-4 overflow-hidden rounded-md bg-gray-900">
        <img
          src={bike.images[0]}
          alt={bike.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            // Fallback for missing images
            e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"%3E%3Crect fill="%23111827" width="400" height="300"/%3E%3Ctext fill="%239CA3AF" font-family="Arial" font-size="20" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3EBike Image%3C/text%3E%3C/svg%3E';
          }}
        />
      </div>

      {/* Bike Name */}
      <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3 uppercase tracking-wide">
        {bike.name}
      </h3>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {bike.tags.map((tag, index) => (
          <Badge key={index} variant="default">
            {tag}
          </Badge>
        ))}
      </div>

      {/* Price and Status */}
      <div className="flex items-center justify-between mb-4">
        <div className="text-2xl font-bold text-[var(--accent-primary)]">
          ${bike.price.toLocaleString()}
        </div>
        <Badge variant={getStatusVariant(bike.status)}>
          {bike.status}
        </Badge>
      </div>

      {/* View Details Button */}
      <Button variant="ghost" size="sm" fullWidth onClick={handleClick}>
        View Details
      </Button>
    </Card>
  );
};
