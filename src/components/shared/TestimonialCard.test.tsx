import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TestimonialCard } from './TestimonialCard';
import type { Testimonial } from '../../types';

describe('TestimonialCard', () => {
  const mockTestimonial: Testimonial = {
    id: 'test-001',
    name: 'Agent M. Chen',
    city: 'San Francisco',
    quote: 'Mission accomplished. Found the perfect touring bike in 48 hours.',
    rating: 5
  };

  it('should render testimonial name, city, and quote', () => {
    render(<TestimonialCard testimonial={mockTestimonial} />);
    
    expect(screen.getByText('Agent M. Chen')).toBeInTheDocument();
    expect(screen.getByText('San Francisco')).toBeInTheDocument();
    expect(screen.getByText('"Mission accomplished. Found the perfect touring bike in 48 hours."')).toBeInTheDocument();
  });

  it('should display correct number of filled stars based on rating', () => {
    render(<TestimonialCard testimonial={mockTestimonial} />);
    
    const stars = screen.getAllByText('★');
    expect(stars).toHaveLength(5);
    
    // Check that all 5 stars have the yellow color class (rating is 5)
    const filledStars = stars.filter(star => 
      star.className.includes('text-[var(--accent-secondary)]')
    );
    expect(filledStars).toHaveLength(5);
  });

  it('should display correct number of filled stars for partial rating', () => {
    const partialRatingTestimonial: Testimonial = {
      ...mockTestimonial,
      rating: 3
    };
    
    render(<TestimonialCard testimonial={partialRatingTestimonial} />);
    
    const stars = screen.getAllByText('★');
    expect(stars).toHaveLength(5);
    
    // Check that 3 stars have the yellow color class
    const filledStars = stars.filter(star => 
      star.className.includes('text-[var(--accent-secondary)]')
    );
    expect(filledStars).toHaveLength(3);
  });

  it('should display declassified log styling elements', () => {
    render(<TestimonialCard testimonial={mockTestimonial} />);
    
    expect(screen.getByText('Field Report')).toBeInTheDocument();
    expect(screen.getByText('DECLASSIFIED')).toBeInTheDocument();
    expect(screen.getByText('Verified')).toBeInTheDocument();
  });
});
