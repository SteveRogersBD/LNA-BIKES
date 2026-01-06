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
import { BikeDetail } from '../pages/BikeDetail';
import { bikes } from '../data/bikes';
import { services } from '../data/services';
import { testimonials } from '../data/testimonials';

// Feature: lna-bike-website, Property 17: No Lorem Ipsum Content
describe('Content Validation Property Tests', () => {
  describe('Property 17: No Lorem Ipsum Content', () => {
    // Helper function to check for lorem ipsum patterns
    const containsLoremIpsum = (text: string): boolean => {
      const loremPatterns = [
        /lorem/i,
        /ipsum/i,
        /dolor\s+sit\s+amet/i,
        /consectetur\s+adipiscing/i,
        /elit\s+sed\s+do/i,
      ];
      
      return loremPatterns.some(pattern => pattern.test(text));
    };

    // Helper function to extract all text content from a container
    const extractAllText = (container: HTMLElement): string => {
      return container.textContent || '';
    };

    it('should not contain lorem ipsum in any page component', () => {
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

            const allText = extractAllText(container);
            const hasLoremIpsum = containsLoremIpsum(allText);

            expect(hasLoremIpsum).toBe(false);
            
            return !hasLoremIpsum;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should not contain lorem ipsum in bike data', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...bikes),
          (bike) => {
            // Check all text fields in bike data
            const textFields = [
              bike.name,
              bike.specs.make,
              bike.specs.model,
              bike.specs.frameMaterial,
              bike.specs.brakeType,
              bike.specs.color,
              bike.inspectionStatus.notes,
              ...bike.tags,
            ];

            const allText = textFields.join(' ');
            const hasLoremIpsum = containsLoremIpsum(allText);

            expect(hasLoremIpsum).toBe(false);
            
            return !hasLoremIpsum;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should not contain lorem ipsum in service data', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...services),
          (service) => {
            const textFields = [
              service.name,
              service.description,
            ];

            const allText = textFields.join(' ');
            const hasLoremIpsum = containsLoremIpsum(allText);

            expect(hasLoremIpsum).toBe(false);
            
            return !hasLoremIpsum;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should not contain lorem ipsum in testimonial data', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...testimonials),
          (testimonial) => {
            const textFields = [
              testimonial.name,
              testimonial.city,
              testimonial.quote,
            ];

            const allText = textFields.join(' ');
            const hasLoremIpsum = containsLoremIpsum(allText);

            expect(hasLoremIpsum).toBe(false);
            
            return !hasLoremIpsum;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should not contain lorem ipsum in bike detail pages', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...bikes),
          (bike) => {
            const { container } = render(
              <BrowserRouter initialEntries={[`/bike/${bike.id}`]}>
                <BikeDetail />
              </BrowserRouter>
            );

            const allText = extractAllText(container);
            const hasLoremIpsum = containsLoremIpsum(allText);

            expect(hasLoremIpsum).toBe(false);
            
            return !hasLoremIpsum;
          }
        ),
        { numRuns: 100 }
      );
    });
  });
});
