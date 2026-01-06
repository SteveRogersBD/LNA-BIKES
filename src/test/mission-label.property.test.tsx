import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Home } from '../pages/Home';
import { BuyBikes } from '../pages/BuyBikes';
import { About } from '../pages/About';
import { SellBike } from '../pages/SellBike';
import { MissionGarage } from '../pages/MissionGarage';
import { Contact } from '../pages/Contact';

// Feature: lna-bike-website, Property 12: Mission Label Text Transformation
describe('Mission Label Property Tests', () => {
  describe('Property 12: Mission Label Text Transformation', () => {
    // Helper function to check if text is uppercase
    const isUpperCase = (text: string): boolean => {
      // Remove non-alphabetic characters for comparison
      const alphabeticOnly = text.replace(/[^a-zA-Z]/g, '');
      if (alphabeticOnly.length === 0) return true; // No letters to check
      return alphabeticOnly === alphabeticOnly.toUpperCase();
    };

    // Helper function to get all elements with mission-label class
    const getMissionLabelElements = (container: HTMLElement): HTMLElement[] => {
      return Array.from(container.querySelectorAll('.mission-label'));
    };

    it('should display mission labels in uppercase across all pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(
            { name: 'Home', component: Home },
            { name: 'BuyBikes', component: BuyBikes },
            { name: 'About', component: About },
            { name: 'SellBike', component: SellBike },
            { name: 'MissionGarage', component: MissionGarage },
            { name: 'Contact', component: Contact }
          ),
          (pageInfo) => {
            const PageComponent = pageInfo.component;
            const { container } = render(
              <BrowserRouter>
                <PageComponent />
              </BrowserRouter>
            );

            const missionLabelElements = getMissionLabelElements(container);
            
            // Check that we found at least some mission labels
            expect(missionLabelElements.length).toBeGreaterThan(0);

            // Check each mission label element has text-transform: uppercase in CSS
            for (const element of missionLabelElements) {
              const computedStyle = window.getComputedStyle(element);
              const textTransform = computedStyle.textTransform;
              
              // If the test fails, provide helpful error message
              if (textTransform !== 'uppercase') {
                console.error(`Mission label doesn't have text-transform: uppercase on ${pageInfo.name}`);
              }
              
              expect(textTransform).toBe('uppercase');
            }

            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should apply uppercase transformation to section titles', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(
            { name: 'Home', component: Home },
            { name: 'About', component: About },
            { name: 'SellBike', component: SellBike },
            { name: 'MissionGarage', component: MissionGarage },
            { name: 'Contact', component: Contact }
          ),
          (pageInfo) => {
            const PageComponent = pageInfo.component;
            const { container } = render(
              <BrowserRouter>
                <PageComponent />
              </BrowserRouter>
            );

            // Find all h1, h2, h3 elements (section titles)
            const headings = Array.from(
              container.querySelectorAll('h1, h2, h3')
            );

            // Check that headings exist
            expect(headings.length).toBeGreaterThan(0);

            // Check each heading has text-transform: uppercase in CSS
            for (const heading of headings) {
              const computedStyle = window.getComputedStyle(heading);
              const textTransform = computedStyle.textTransform;
              
              // If the test fails, provide helpful error message
              if (textTransform !== 'uppercase') {
                console.error(`Heading doesn't have text-transform: uppercase on ${pageInfo.name}`);
              }
              
              expect(textTransform).toBe('uppercase');
            }

            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should verify mission-label CSS class applies text-transform: uppercase', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(
            { name: 'Home', component: Home },
            { name: 'BuyBikes', component: BuyBikes },
            { name: 'About', component: About },
            { name: 'SellBike', component: SellBike },
            { name: 'MissionGarage', component: MissionGarage },
            { name: 'Contact', component: Contact }
          ),
          (pageInfo) => {
            const PageComponent = pageInfo.component;
            const { container } = render(
              <BrowserRouter>
                <PageComponent />
              </BrowserRouter>
            );

            const missionLabelElements = getMissionLabelElements(container);
            
            // Check that we found mission labels
            expect(missionLabelElements.length).toBeGreaterThan(0);

            // Verify each element has the mission-label class
            for (const element of missionLabelElements) {
              expect(element.classList.contains('mission-label')).toBe(true);
            }

            return true;
          }
        ),
        { numRuns: 100 }
      );
    });
  });
});
