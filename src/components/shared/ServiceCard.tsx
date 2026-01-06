import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import type { Service } from '../../types';

export interface ServiceCardProps {
  service: Service;
}

const iconMap: Record<string, string> = {
  inspection: '🔍',
  maintenance: '🔧',
  customize: '⚙️',
  emergency: '🚨',
  storage: '📦',
  trade: '🔄',
};

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <Card variant="dossier" className="relative h-full flex flex-col">
      {service.comingSoon && (
        <div className="absolute top-4 right-4">
          <Badge variant="secondary">Coming Soon</Badge>
        </div>
      )}
      
      <div className="flex flex-col h-full">
        <div className="text-4xl mb-4">
          {iconMap[service.icon] || '📋'}
        </div>
        
        <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3 uppercase tracking-wide">
          {service.name}
        </h3>
        
        <p className="text-[var(--text-muted)] leading-relaxed flex-grow">
          {service.description}
        </p>
      </div>
    </Card>
  );
};
