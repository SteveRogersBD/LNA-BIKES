import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { About } from './About';

describe('About Page', () => {
  const renderAbout = () => {
    return render(
      <BrowserRouter>
        <About />
      </BrowserRouter>
    );
  };

  it('should display mission statement', () => {
    renderAbout();
    
    // Check for mission statement heading (use getAllByText and check first one)
    const missionHeadings = screen.getAllByText(/OUR MISSION/i);
    expect(missionHeadings.length).toBeGreaterThan(0);
    
    // Check for mission statement content
    expect(
      screen.getByText(/To revolutionize the bike marketplace through intelligence, transparency, and tactical precision/i)
    ).toBeInTheDocument();
  });

  it('should render timeline', () => {
    renderAbout();
    
    // Check for timeline heading
    expect(screen.getByText(/MISSION TIMELINE/i)).toBeInTheDocument();
    
    // Check for timeline milestones (use more specific text)
    expect(screen.getByText(/Mission Launch/i)).toBeInTheDocument();
    expect(screen.getByText(/LNA Bike founded with a vision/i)).toBeInTheDocument();
    expect(screen.getByText(/Expansion/i)).toBeInTheDocument();
    expect(screen.getByText(/Opened field operations in 5 major cities/i)).toBeInTheDocument();
  });

  it('should display testimonials', () => {
    renderAbout();
    
    // Check for testimonials section heading
    expect(screen.getByText(/FIELD REPORTS/i)).toBeInTheDocument();
    
    // Check that testimonials are rendered (at least one)
    expect(screen.getByText(/Agent M. Chen/i)).toBeInTheDocument();
    
    // Check for testimonial content (use unique part of the quote)
    expect(
      screen.getByText(/Mission accomplished. Found the perfect touring bike in 48 hours/i)
    ).toBeInTheDocument();
  });
});
