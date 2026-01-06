import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ServiceCard } from './ServiceCard';
import type { Service } from '../../types';

describe('ServiceCard', () => {
  const mockService: Service = {
    id: 'service-001',
    name: 'Pre-Purchase Inspection',
    description: 'Complete 50-point tactical inspection before you commit.',
    icon: 'inspection',
    comingSoon: false
  };

  it('should render service name, description, and icon', () => {
    render(<ServiceCard service={mockService} />);
    
    expect(screen.getByText('Pre-Purchase Inspection')).toBeInTheDocument();
    expect(screen.getByText('Complete 50-point tactical inspection before you commit.')).toBeInTheDocument();
    expect(screen.getByText('🔍')).toBeInTheDocument();
  });

  it('should display "COMING SOON" badge when comingSoon is true', () => {
    const comingSoonService: Service = {
      ...mockService,
      comingSoon: true
    };
    
    render(<ServiceCard service={comingSoonService} />);
    
    expect(screen.getByText('Coming Soon')).toBeInTheDocument();
  });

  it('should not display "COMING SOON" badge when comingSoon is false', () => {
    render(<ServiceCard service={mockService} />);
    
    expect(screen.queryByText('Coming Soon')).not.toBeInTheDocument();
  });

  it('should display fallback icon when icon is not in iconMap', () => {
    const unknownIconService: Service = {
      ...mockService,
      icon: 'unknown'
    };
    
    render(<ServiceCard service={unknownIconService} />);
    
    expect(screen.getByText('📋')).toBeInTheDocument();
  });
});
