import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import * as fc from 'fast-check';
import { Navigation } from './Navigation';

describe('Navigation Component', () => {
  // Feature: lna-bike-website, Property 1: Navigation Consistency Across Pages
  // Validates: Requirements 1.1, 1.2, 1.3, 1.6
  it('should display all required navigation elements consistently (property test)', () => {
    // Generator for different page routes
    const pageRoute = fc.oneof(
      fc.constant('/'),
      fc.constant('/buy'),
      fc.constant('/sell'),
      fc.constant('/mission-garage'),
      fc.constant('/about'),
      fc.constant('/contact'),
      fc.constant('/buy/bike-123'), // nested route
      fc.constant('/about/team') // nested route
    );

    fc.assert(
      fc.property(pageRoute, (route) => {
        const { unmount } = render(
          <MemoryRouter initialEntries={[route]}>
            <Navigation />
          </MemoryRouter>
        );

        // Requirement 1.2: Navigation bar should display LNA BIKE logo
        const logo = screen.getByText(/LNA BIKE/i);
        expect(logo).toBeInTheDocument();

        // Requirement 1.3: Navigation bar should include all required links
        const requiredLinks = [
          'Home',
          'Buy a Bike',
          'Sell Your Bike',
          'Mission Garage',
          'About',
          'Contact'
        ];

        requiredLinks.forEach(linkText => {
          const link = screen.getByText(linkText);
          expect(link).toBeInTheDocument();
        });

        // Requirement 1.5: Navigation bar should display Mission Status indicator
        const missionStatus = screen.getByText(/MISSION STATUS:/i);
        expect(missionStatus).toBeInTheDocument();
        const onlineStatus = screen.getByText(/ONLINE/i);
        expect(onlineStatus).toBeInTheDocument();

        // Requirement 1.6: Navigation bar should have sticky positioning
        const nav = screen.getByRole('navigation');
        expect(nav).toHaveClass('sticky');
        expect(nav).toHaveClass('top-0');

        // Cleanup
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should render navigation with logo', () => {
    render(
      <BrowserRouter>
        <Navigation />
      </BrowserRouter>
    );

    const logo = screen.getByText(/LNA BIKE/i);
    expect(logo).toBeInTheDocument();
  });

  it('should render all navigation links', () => {
    render(
      <BrowserRouter>
        <Navigation />
      </BrowserRouter>
    );

    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Buy a Bike')).toBeInTheDocument();
    expect(screen.getByText('Sell Your Bike')).toBeInTheDocument();
    expect(screen.getByText('Mission Garage')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  it('should render mission status indicator', () => {
    render(
      <BrowserRouter>
        <Navigation />
      </BrowserRouter>
    );

    expect(screen.getByText(/MISSION STATUS:/i)).toBeInTheDocument();
    expect(screen.getByText(/ONLINE/i)).toBeInTheDocument();
  });

  it('should have sticky positioning', () => {
    render(
      <BrowserRouter>
        <Navigation />
      </BrowserRouter>
    );

    const nav = screen.getByRole('navigation');
    expect(nav).toHaveClass('sticky', 'top-0');
  });

  it('should highlight active page link', () => {
    render(
      <MemoryRouter initialEntries={['/buy']}>
        <Navigation />
      </MemoryRouter>
    );

    const buyLink = screen.getByText('Buy a Bike');
    expect(buyLink).toHaveClass('text-[var(--accent-primary)]');
  });

  it('should render mobile menu button on small screens', () => {
    render(
      <BrowserRouter>
        <Navigation />
      </BrowserRouter>
    );

    const menuButton = screen.getByLabelText(/toggle mobile menu/i);
    expect(menuButton).toBeInTheDocument();
  });

  // Feature: lna-bike-website, Property 2: Navigation Link Routing
  // Validates: Requirements 1.4
  it('should navigate to correct page route when navigation link is clicked (property test)', () => {
    // Generator for navigation links with their expected routes
    const navigationLink = fc.oneof(
      fc.constant({ label: 'Home', expectedPath: '/' }),
      fc.constant({ label: 'Buy a Bike', expectedPath: '/buy' }),
      fc.constant({ label: 'Sell Your Bike', expectedPath: '/sell' }),
      fc.constant({ label: 'Mission Garage', expectedPath: '/mission-garage' }),
      fc.constant({ label: 'About', expectedPath: '/about' }),
      fc.constant({ label: 'Contact', expectedPath: '/contact' })
    );

    fc.assert(
      fc.property(navigationLink, (link) => {
        const { unmount } = render(
          <MemoryRouter initialEntries={['/']}>
            <Navigation />
          </MemoryRouter>
        );

        // Find the navigation link by its label
        const navLink = screen.getByText(link.label);
        expect(navLink).toBeInTheDocument();

        // Verify the link has the correct href attribute
        const linkElement = navLink.closest('a');
        expect(linkElement).toHaveAttribute('href', link.expectedPath);

        // Cleanup
        unmount();
      }),
      { numRuns: 100 }
    );
  });
});
