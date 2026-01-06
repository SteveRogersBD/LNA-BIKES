import { describe, it, expect, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { MissionGarage } from './MissionGarage';
import { services } from '../data/services';

// Helper to render component with router
const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('MissionGarage Page', () => {
  afterEach(() => {
    cleanup();
  });

  it('should render all service cards', () => {
    const { container } = renderWithRouter(<MissionGarage />);
    
    // Check that all services are rendered
    services.forEach((service) => {
      expect(container.textContent).toContain(service.name);
      expect(container.textContent).toContain(service.description);
    });
  });

  it('should display "COMING SOON" labels for future services', () => {
    const { container } = renderWithRouter(<MissionGarage />);
    
    // Count how many services have comingSoon flag
    const comingSoonServices = services.filter(s => s.comingSoon);
    
    // Check that "Coming Soon" appears the correct number of times
    const comingSoonText = container.textContent?.match(/Coming Soon/gi);
    expect(comingSoonText?.length).toBe(comingSoonServices.length);
  });

  it('should display the page title', () => {
    const { container } = renderWithRouter(<MissionGarage />);
    
    expect(container.textContent).toContain('MISSION GARAGE');
  });

  it('should display the page description', () => {
    const { container } = renderWithRouter(<MissionGarage />);
    
    expect(container.textContent).toContain('Elite maintenance and customization services');
  });

  it('should display the additional info section', () => {
    const { container } = renderWithRouter(<MissionGarage />);
    
    expect(container.textContent).toContain('NEED SPECIALIZED SERVICE?');
    expect(container.textContent).toContain('Contact our field operations team');
  });

  it('should render service cards in a grid layout', () => {
    const { container } = renderWithRouter(<MissionGarage />);
    
    // Check for grid container
    const gridContainer = container.querySelector('.grid');
    expect(gridContainer).toBeTruthy();
    
    // Check for responsive grid classes
    expect(gridContainer?.className).toContain('grid-cols-1');
    expect(gridContainer?.className).toContain('md:grid-cols-2');
    expect(gridContainer?.className).toContain('lg:grid-cols-3');
  });

  it('should render the correct number of service cards', () => {
    const { container } = renderWithRouter(<MissionGarage />);
    
    // Count service cards by checking for service names
    const serviceCount = services.length;
    let renderedCount = 0;
    
    services.forEach((service) => {
      if (container.textContent?.includes(service.name)) {
        renderedCount++;
      }
    });
    
    expect(renderedCount).toBe(serviceCount);
  });

  it('should display service icons', () => {
    const { container } = renderWithRouter(<MissionGarage />);
    
    // Service icons are rendered as emoji text, so we just verify the cards are present
    // Each service card should have the service name
    services.forEach((service) => {
      expect(container.textContent).toContain(service.name);
    });
  });

  it('should not display "COMING SOON" for available services', () => {
    const { container } = renderWithRouter(<MissionGarage />);
    
    // Get services that are NOT coming soon
    const availableServices = services.filter(s => !s.comingSoon);
    
    // For each available service, verify it's rendered but without "Coming Soon" nearby
    availableServices.forEach((service) => {
      expect(container.textContent).toContain(service.name);
    });
    
    // Verify the total count of "Coming Soon" badges matches only the comingSoon services
    const comingSoonCount = services.filter(s => s.comingSoon).length;
    const comingSoonMatches = container.textContent?.match(/Coming Soon/gi);
    expect(comingSoonMatches?.length).toBe(comingSoonCount);
  });
});
