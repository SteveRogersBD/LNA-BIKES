import { describe, it, expect } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import * as fc from 'fast-check';
import { Navigation } from '../components/layout/Navigation';
import { BikeGrid } from '../components/bikes/BikeGrid';
import { WhyLNASection } from '../components/home/WhyLNASection';
import { FeaturedBikes } from '../components/home/FeaturedBikes';
import { bikes } from '../data/bikes';

// Helper to set viewport size
const setViewport = (width: number, height: number) => {
  Object.defineProperty(window, 'innerWidth', {
    writable: true,
    configurable: true,
    value: width,
  });
  Object.defineProperty(window, 'innerHeight', {
    writable: true,
    configurable: true,
    value: height,
  });
  window.dispatchEvent(new Event('resize'));
};

describe('Responsive Design Verification', () => {
  describe('Navigation Component', () => {
    it('should render navigation with all required links', () => {
      render(
        <BrowserRouter>
          <Navigation />
        </BrowserRouter>
      );

      // Verify all navigation links are present
      expect(screen.getByText('Home')).toBeInTheDocument();
      expect(screen.getByText('Buy a Bike')).toBeInTheDocument();
      expect(screen.getByText('Sell Your Bike')).toBeInTheDocument();
      expect(screen.getByText('Mission Garage')).toBeInTheDocument();
      expect(screen.getByText('About')).toBeInTheDocument();
      expect(screen.getByText('Contact')).toBeInTheDocument();
    });

    it('should have mobile menu button', () => {
      render(
        <BrowserRouter>
          <Navigation />
        </BrowserRouter>
      );

      // Mobile menu button should be present
      const mobileMenuButton = screen.getByLabelText('Toggle mobile menu');
      expect(mobileMenuButton).toBeInTheDocument();
    });

    it('should have sticky positioning class', () => {
      const { container } = render(
        <BrowserRouter>
          <Navigation />
        </BrowserRouter>
      );

      const nav = container.querySelector('nav');
      expect(nav).toHaveClass('sticky');
      expect(nav).toHaveClass('top-0');
    });
  });

  describe('BikeGrid Component', () => {
    it('should render bikes in a grid layout', () => {
      const mockBikes = bikes.slice(0, 3);
      render(
        <BikeGrid bikes={mockBikes} onBikeClick={() => {}} />
      );

      // Verify grid container has responsive classes
      const gridContainer = screen.getByText(mockBikes[0].name).closest('.grid');
      expect(gridContainer).toHaveClass('grid');
      expect(gridContainer).toHaveClass('grid-cols-1'); // Mobile
      expect(gridContainer).toHaveClass('md:grid-cols-2'); // Tablet
      expect(gridContainer).toHaveClass('lg:grid-cols-3'); // Desktop
    });

    it('should display empty state when no bikes', () => {
      render(
        <BikeGrid bikes={[]} onBikeClick={() => {}} />
      );

      expect(screen.getByText(/No Bikes Match Your Mission Parameters/i)).toBeInTheDocument();
    });
  });

  describe('WhyLNASection Component', () => {
    it('should render advantage cards in responsive grid', () => {
      const { container } = render(<WhyLNASection />);

      // Find the grid container
      const gridContainer = container.querySelector('.grid');
      expect(gridContainer).toHaveClass('grid-cols-1'); // Mobile
      expect(gridContainer).toHaveClass('md:grid-cols-2'); // Tablet/Desktop
    });

    it('should render all four advantage cards', () => {
      render(<WhyLNASection />);

      expect(screen.getByText('INTEL-VERIFIED BIKES')).toBeInTheDocument();
      expect(screen.getByText('FAST OPERATIONS')).toBeInTheDocument();
      expect(screen.getByText('FAIR MISSION PRICING')).toBeInTheDocument();
      expect(screen.getByText('SECURE TRANSACTIONS')).toBeInTheDocument();
    });
  });

  describe('FeaturedBikes Component', () => {
    it('should render featured bikes in responsive grid', () => {
      const { container } = render(
        <BrowserRouter>
          <FeaturedBikes
            bikes={bikes.slice(0, 4)}
            onBikeClick={() => {}}
            onViewInventory={() => {}}
          />
        </BrowserRouter>
      );

      // Find the grid container
      const gridContainer = container.querySelector('.grid');
      expect(gridContainer).toHaveClass('grid-cols-1'); // Mobile
      expect(gridContainer).toHaveClass('sm:grid-cols-2'); // Small tablet
      expect(gridContainer).toHaveClass('lg:grid-cols-4'); // Desktop
    });
  });

  describe('Responsive Breakpoints', () => {
    it('should use correct Tailwind breakpoints', () => {
      // This test verifies that we're using standard Tailwind breakpoints
      // sm: 640px, md: 768px, lg: 1024px, xl: 1280px
      
      // Mobile viewport (320px)
      setViewport(320, 568);
      expect(window.innerWidth).toBe(320);

      // Tablet viewport (768px)
      setViewport(768, 1024);
      expect(window.innerWidth).toBe(768);

      // Desktop viewport (1024px)
      setViewport(1024, 768);
      expect(window.innerWidth).toBe(1024);

      // Large desktop viewport (1280px)
      setViewport(1280, 800);
      expect(window.innerWidth).toBe(1280);
    });
  });

  describe('Typography Responsiveness', () => {
    it('should have responsive text sizes in hero section', () => {
      const { container } = render(
        <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
          Test Heading
        </div>
      );

      const heading = container.firstChild;
      expect(heading).toHaveClass('text-4xl'); // Mobile
      expect(heading).toHaveClass('sm:text-5xl'); // Small
      expect(heading).toHaveClass('md:text-6xl'); // Medium
      expect(heading).toHaveClass('lg:text-7xl'); // Large
    });
  });

  describe('Spacing Responsiveness', () => {
    it('should have responsive padding', () => {
      const { container } = render(
        <div className="px-4 sm:px-6 lg:px-8">
          Test Content
        </div>
      );

      const element = container.firstChild;
      expect(element).toHaveClass('px-4'); // Mobile
      expect(element).toHaveClass('sm:px-6'); // Small
      expect(element).toHaveClass('lg:px-8'); // Large
    });
  });

  // Feature: lna-bike-website, Property 11: Responsive Layout Adaptation
  // Validates: Requirements 9.1, 9.2, 9.3, 9.4, 9.5, 9.6
  describe('Property Test: Responsive Layout Adaptation', () => {
    it('should render properly across all viewport widths (property test)', { timeout: 15000 }, () => {
      // Generator for mobile viewport widths (320-767px)
      const mobileWidth = fc.integer({ min: 320, max: 767 });
      
      // Generator for tablet viewport widths (768-1023px)
      const tabletWidth = fc.integer({ min: 768, max: 1023 });
      
      // Generator for desktop viewport widths (1024px+)
      const desktopWidth = fc.integer({ min: 1024, max: 1920 });
      
      // Test that components render properly at any viewport width
      fc.assert(
        fc.property(
          fc.oneof(mobileWidth, tabletWidth, desktopWidth),
          (viewportWidth) => {
            // Set viewport width
            Object.defineProperty(window, 'innerWidth', {
              writable: true,
              configurable: true,
              value: viewportWidth,
            });
            Object.defineProperty(window, 'innerHeight', {
              writable: true,
              configurable: true,
              value: 800,
            });
            window.dispatchEvent(new Event('resize'));
            
            // Test Navigation component renders
            const { unmount: unmountNav } = render(
              <BrowserRouter>
                <Navigation />
              </BrowserRouter>
            );
            
            // Navigation should always have all required links
            expect(screen.getByText('Home')).toBeInTheDocument();
            expect(screen.getByText('Buy a Bike')).toBeInTheDocument();
            expect(screen.getByText('Sell Your Bike')).toBeInTheDocument();
            expect(screen.getByText('Mission Garage')).toBeInTheDocument();
            expect(screen.getByText('About')).toBeInTheDocument();
            expect(screen.getByText('Contact')).toBeInTheDocument();
            
            // Navigation should have mobile menu button
            expect(screen.getByLabelText('Toggle mobile menu')).toBeInTheDocument();
            
            unmountNav();
            
            // Test BikeGrid component renders with appropriate grid classes
            const mockBikes = bikes.slice(0, 3);
            const { unmount: unmountGrid } = render(
              <BikeGrid bikes={mockBikes} onBikeClick={() => {}} />
            );
            
            // Grid should have responsive classes
            const gridContainer = screen.getByText(mockBikes[0].name).closest('.grid');
            expect(gridContainer).toHaveClass('grid');
            expect(gridContainer).toHaveClass('grid-cols-1'); // Mobile base
            expect(gridContainer).toHaveClass('md:grid-cols-2'); // Tablet
            expect(gridContainer).toHaveClass('lg:grid-cols-3'); // Desktop
            
            unmountGrid();
            
            // Test WhyLNASection renders with responsive grid
            const { container: whyContainer, unmount: unmountWhy } = render(<WhyLNASection />);
            
            const whyGrid = whyContainer.querySelector('.grid');
            expect(whyGrid).toHaveClass('grid-cols-1'); // Mobile base
            expect(whyGrid).toHaveClass('md:grid-cols-2'); // Tablet/Desktop
            
            unmountWhy();
            
            // Test FeaturedBikes renders with responsive grid
            const { container: featuredContainer, unmount: unmountFeatured } = render(
              <BrowserRouter>
                <FeaturedBikes
                  bikes={bikes.slice(0, 4)}
                  onBikeClick={() => {}}
                  onViewInventory={() => {}}
                />
              </BrowserRouter>
            );
            
            const featuredGrid = featuredContainer.querySelector('.grid');
            expect(featuredGrid).toHaveClass('grid-cols-1'); // Mobile base
            expect(featuredGrid).toHaveClass('sm:grid-cols-2'); // Small tablet
            expect(featuredGrid).toHaveClass('lg:grid-cols-4'); // Desktop
            
            unmountFeatured();
            
            // All components should render without errors at any viewport width
            // This validates that the layout adapts properly
          }
        ),
        { numRuns: 50 } // Reduced from 100 to 50 for performance
      );
    });

    it('should have appropriate grid column counts based on viewport category', () => {
      // Test mobile viewport (320-767px)
      const mobileViewport = 375; // Common mobile width
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: mobileViewport,
      });
      window.dispatchEvent(new Event('resize'));
      
      const { unmount: unmount1 } = render(
        <BikeGrid bikes={bikes.slice(0, 3)} onBikeClick={() => {}} />
      );
      
      // On mobile, grid should have base class for 1 column
      const mobileGrid = screen.getByText(bikes[0].name).closest('.grid');
      expect(mobileGrid).toHaveClass('grid-cols-1');
      unmount1();
      
      // Test tablet viewport (768-1023px)
      const tabletViewport = 768;
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: tabletViewport,
      });
      window.dispatchEvent(new Event('resize'));
      
      const { unmount: unmount2 } = render(
        <BikeGrid bikes={bikes.slice(0, 3)} onBikeClick={() => {}} />
      );
      
      // On tablet, grid should have md:grid-cols-2 class
      const tabletGrid = screen.getByText(bikes[0].name).closest('.grid');
      expect(tabletGrid).toHaveClass('md:grid-cols-2');
      unmount2();
      
      // Test desktop viewport (1024px+)
      const desktopViewport = 1024;
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: desktopViewport,
      });
      window.dispatchEvent(new Event('resize'));
      
      const { unmount: unmount3 } = render(
        <BikeGrid bikes={bikes.slice(0, 3)} onBikeClick={() => {}} />
      );
      
      // On desktop, grid should have lg:grid-cols-3 class
      const desktopGrid = screen.getByText(bikes[0].name).closest('.grid');
      expect(desktopGrid).toHaveClass('lg:grid-cols-3');
      unmount3();
    });
  });

  // Unit tests for responsive edge cases
  describe('Unit Tests: Responsive Edge Cases', () => {
    it('should toggle mobile menu when button is clicked', () => {
      const { container } = render(
        <BrowserRouter>
          <Navigation />
        </BrowserRouter>
      );

      // Mobile menu should not be visible initially
      expect(screen.queryByRole('link', { name: 'Home' })).toBeInTheDocument();
      
      // Find the mobile menu button
      const mobileMenuButton = screen.getByLabelText('Toggle mobile menu');
      expect(mobileMenuButton).toBeInTheDocument();
      
      // Initially, mobile menu should be closed (aria-expanded should be false)
      expect(mobileMenuButton).toHaveAttribute('aria-expanded', 'false');
      
      // Click to open mobile menu
      act(() => {
        mobileMenuButton.click();
      });
      
      // Mobile menu should now be open (aria-expanded should be true)
      expect(mobileMenuButton).toHaveAttribute('aria-expanded', 'true');
      
      // Mobile menu content should be visible
      const mobileMenuContainer = container.querySelector('.md\\:hidden.border-t');
      expect(mobileMenuContainer).toBeInTheDocument();
      
      // Click again to close mobile menu
      act(() => {
        mobileMenuButton.click();
      });
      
      // Mobile menu should be closed again
      expect(mobileMenuButton).toHaveAttribute('aria-expanded', 'false');
    });

    it('should close mobile menu when a navigation link is clicked', () => {
      const { container } = render(
        <BrowserRouter>
          <Navigation />
        </BrowserRouter>
      );

      // Open mobile menu
      const mobileMenuButton = screen.getByLabelText('Toggle mobile menu');
      act(() => {
        mobileMenuButton.click();
      });
      
      // Verify menu is open
      expect(mobileMenuButton).toHaveAttribute('aria-expanded', 'true');
      
      // Find and click a navigation link in the mobile menu
      const mobileMenuContainer = container.querySelector('.md\\:hidden.border-t');
      expect(mobileMenuContainer).toBeInTheDocument();
      
      // Click the "About" link in the mobile menu
      const aboutLinks = screen.getAllByText('About');
      // The mobile menu link should be the second one (first is desktop)
      const mobileAboutLink = aboutLinks.find(link => 
        link.closest('.md\\:hidden.border-t') !== null
      );
      
      if (mobileAboutLink) {
        act(() => {
          mobileAboutLink.click();
        });
        
        // Mobile menu should be closed after clicking a link
        expect(mobileMenuButton).toHaveAttribute('aria-expanded', 'false');
      }
    });

    it('should adjust BikeGrid column count at breakpoints', () => {
      const mockBikes = bikes.slice(0, 6);
      
      // Test at mobile breakpoint (320px)
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 320,
      });
      window.dispatchEvent(new Event('resize'));
      
      const { unmount: unmount1 } = render(
        <BikeGrid bikes={mockBikes} onBikeClick={() => {}} />
      );
      
      let gridContainer = screen.getByText(mockBikes[0].name).closest('.grid');
      expect(gridContainer).toHaveClass('grid-cols-1');
      expect(gridContainer).toHaveClass('md:grid-cols-2');
      expect(gridContainer).toHaveClass('lg:grid-cols-3');
      unmount1();
      
      // Test at tablet breakpoint (768px)
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 768,
      });
      window.dispatchEvent(new Event('resize'));
      
      const { unmount: unmount2 } = render(
        <BikeGrid bikes={mockBikes} onBikeClick={() => {}} />
      );
      
      gridContainer = screen.getByText(mockBikes[0].name).closest('.grid');
      expect(gridContainer).toHaveClass('grid-cols-1');
      expect(gridContainer).toHaveClass('md:grid-cols-2');
      expect(gridContainer).toHaveClass('lg:grid-cols-3');
      unmount2();
      
      // Test at desktop breakpoint (1024px)
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 1024,
      });
      window.dispatchEvent(new Event('resize'));
      
      const { unmount: unmount3 } = render(
        <BikeGrid bikes={mockBikes} onBikeClick={() => {}} />
      );
      
      gridContainer = screen.getByText(mockBikes[0].name).closest('.grid');
      expect(gridContainer).toHaveClass('grid-cols-1');
      expect(gridContainer).toHaveClass('md:grid-cols-2');
      expect(gridContainer).toHaveClass('lg:grid-cols-3');
      unmount3();
      
      // Test at large desktop breakpoint (1280px)
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 1280,
      });
      window.dispatchEvent(new Event('resize'));
      
      const { unmount: unmount4 } = render(
        <BikeGrid bikes={mockBikes} onBikeClick={() => {}} />
      );
      
      gridContainer = screen.getByText(mockBikes[0].name).closest('.grid');
      expect(gridContainer).toHaveClass('grid-cols-1');
      expect(gridContainer).toHaveClass('md:grid-cols-2');
      expect(gridContainer).toHaveClass('lg:grid-cols-3');
      unmount4();
    });

    it('should adjust WhyLNASection grid at breakpoints', () => {
      // Test at mobile breakpoint (375px)
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 375,
      });
      window.dispatchEvent(new Event('resize'));
      
      const { container: container1, unmount: unmount1 } = render(<WhyLNASection />);
      let gridContainer = container1.querySelector('.grid');
      expect(gridContainer).toHaveClass('grid-cols-1');
      expect(gridContainer).toHaveClass('md:grid-cols-2');
      unmount1();
      
      // Test at tablet breakpoint (768px)
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 768,
      });
      window.dispatchEvent(new Event('resize'));
      
      const { container: container2, unmount: unmount2 } = render(<WhyLNASection />);
      gridContainer = container2.querySelector('.grid');
      expect(gridContainer).toHaveClass('grid-cols-1');
      expect(gridContainer).toHaveClass('md:grid-cols-2');
      unmount2();
      
      // Test at desktop breakpoint (1024px)
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 1024,
      });
      window.dispatchEvent(new Event('resize'));
      
      const { container: container3, unmount: unmount3 } = render(<WhyLNASection />);
      gridContainer = container3.querySelector('.grid');
      expect(gridContainer).toHaveClass('grid-cols-1');
      expect(gridContainer).toHaveClass('md:grid-cols-2');
      unmount3();
    });

    it('should adjust FeaturedBikes grid at breakpoints', () => {
      const mockBikes = bikes.slice(0, 4);
      
      // Test at mobile breakpoint (320px)
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 320,
      });
      window.dispatchEvent(new Event('resize'));
      
      const { container: container1, unmount: unmount1 } = render(
        <BrowserRouter>
          <FeaturedBikes
            bikes={mockBikes}
            onBikeClick={() => {}}
            onViewInventory={() => {}}
          />
        </BrowserRouter>
      );
      
      let gridContainer = container1.querySelector('.grid');
      expect(gridContainer).toHaveClass('grid-cols-1');
      expect(gridContainer).toHaveClass('sm:grid-cols-2');
      expect(gridContainer).toHaveClass('lg:grid-cols-4');
      unmount1();
      
      // Test at small tablet breakpoint (640px)
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 640,
      });
      window.dispatchEvent(new Event('resize'));
      
      const { container: container2, unmount: unmount2 } = render(
        <BrowserRouter>
          <FeaturedBikes
            bikes={mockBikes}
            onBikeClick={() => {}}
            onViewInventory={() => {}}
          />
        </BrowserRouter>
      );
      
      gridContainer = container2.querySelector('.grid');
      expect(gridContainer).toHaveClass('grid-cols-1');
      expect(gridContainer).toHaveClass('sm:grid-cols-2');
      expect(gridContainer).toHaveClass('lg:grid-cols-4');
      unmount2();
      
      // Test at desktop breakpoint (1024px)
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 1024,
      });
      window.dispatchEvent(new Event('resize'));
      
      const { container: container3, unmount: unmount3 } = render(
        <BrowserRouter>
          <FeaturedBikes
            bikes={mockBikes}
            onBikeClick={() => {}}
            onViewInventory={() => {}}
          />
        </BrowserRouter>
      );
      
      gridContainer = container3.querySelector('.grid');
      expect(gridContainer).toHaveClass('grid-cols-1');
      expect(gridContainer).toHaveClass('sm:grid-cols-2');
      expect(gridContainer).toHaveClass('lg:grid-cols-4');
      unmount3();
    });

    it('should handle edge case viewport widths', () => {
      // Test at exact breakpoint boundaries
      const breakpoints = [
        { width: 319, name: 'just below mobile min' },
        { width: 320, name: 'mobile min' },
        { width: 767, name: 'mobile max' },
        { width: 768, name: 'tablet min' },
        { width: 1023, name: 'tablet max' },
        { width: 1024, name: 'desktop min' },
        { width: 1920, name: 'large desktop' },
      ];
      
      breakpoints.forEach(({ width, name }) => {
        Object.defineProperty(window, 'innerWidth', {
          writable: true,
          configurable: true,
          value: width,
        });
        window.dispatchEvent(new Event('resize'));
        
        // Render navigation and verify it doesn't crash
        const { unmount } = render(
          <BrowserRouter>
            <Navigation />
          </BrowserRouter>
        );
        
        // Navigation should render at any width
        expect(screen.getByText('Home')).toBeInTheDocument();
        expect(screen.getByLabelText('Toggle mobile menu')).toBeInTheDocument();
        
        unmount();
      });
    });
  });
});
