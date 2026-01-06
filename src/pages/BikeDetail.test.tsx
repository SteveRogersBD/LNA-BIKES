import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, within, cleanup } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
// @ts-ignore - userEvent is used in tests below
import userEvent from '@testing-library/user-event';
import * as fc from 'fast-check';
import { BikeDetail } from './BikeDetail';
import { bikes } from '../data/bikes';

// Clean up after each test
afterEach(() => {
  cleanup();
});

describe('BikeDetail Page', () => {
  it('should render 404 page when bike is not found', () => {
    render(
      <MemoryRouter initialEntries={['/bike/invalid-id']}>
        <Routes>
          <Route path="/bike/:id" element={<BikeDetail />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/Mission Failed/i)).toBeInTheDocument();
    expect(screen.getByText(/Target not found/i)).toBeInTheDocument();
  });

  it('should render bike detail page for valid bike', () => {
    const testBike = bikes[0];
    
    render(
      <MemoryRouter initialEntries={[`/bike/${testBike.id}`]}>
        <Routes>
          <Route path="/bike/:id" element={<BikeDetail />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(testBike.name)).toBeInTheDocument();
  });
});

describe('Bike Detail Page Completeness', () => {
  // Feature: lna-bike-website, Property 6: Bike Detail Page Completeness
  // Validates: Requirements 4.1, 4.2, 4.3, 4.4, 4.5
  it('should display all required elements for any bike (property test)', { timeout: 10000 }, () => {
    // Generator for random bike from the bikes array
    const bikeGenerator = fc.constantFrom(...bikes);

    fc.assert(
      fc.property(bikeGenerator, (bike) => {
        // Clean up before each property test iteration
        cleanup();
        
        const { container, unmount } = render(
          <MemoryRouter initialEntries={[`/bike/${bike.id}`]}>
            <Routes>
              <Route path="/bike/:id" element={<BikeDetail />} />
            </Routes>
          </MemoryRouter>
        );

        // Property 1: Photo gallery should be present (Requirements 4.1)
        // BikeGallery component should be rendered with images
        const images = container.querySelectorAll('img');
        expect(images.length).toBeGreaterThan(0);

        // Property 2: Complete specifications should be displayed (Requirements 4.2)
        // Check for all required spec fields - use container to scope to current render
        const specsHeadings = within(container).getAllByText(/Technical Specifications/i);
        expect(specsHeadings.length).toBeGreaterThan(0);
        const specsSection = specsHeadings[0].closest('div');
        expect(specsSection).toBeInTheDocument();
        
        // Use within to scope queries to the specs section
        if (specsSection) {
          // Make
          expect(within(specsSection).getByText(/Make/i)).toBeInTheDocument();
          expect(within(specsSection).getByText(bike.specs.make)).toBeInTheDocument();
          
          // Model
          expect(within(specsSection).getByText(/Model/i)).toBeInTheDocument();
          expect(within(specsSection).getByText(bike.specs.model)).toBeInTheDocument();
          
          // Year - check in specs section specifically
          expect(within(specsSection).getByText(/Year/i)).toBeInTheDocument();
          const yearCells = within(specsSection).getAllByText(bike.year.toString());
          expect(yearCells.length).toBeGreaterThan(0);
          
          // Condition
          expect(within(specsSection).getByText(/Condition/i)).toBeInTheDocument();
          const conditionCells = within(specsSection).getAllByText(bike.condition);
          expect(conditionCells.length).toBeGreaterThan(0);
          
          // Mileage
          expect(within(specsSection).getByText(/Mileage/i)).toBeInTheDocument();
          // Use a more specific pattern that includes " km" to avoid matching other numbers
          const mileagePattern = new RegExp(`${bike.mileage.toLocaleString()}\\s*km`);
          expect(within(specsSection).getByText(mileagePattern)).toBeInTheDocument();
          
          // Frame Size
          expect(within(specsSection).getByText(/Frame Size/i)).toBeInTheDocument();
          expect(within(specsSection).getByText(bike.specs.frameSize)).toBeInTheDocument();
          
          // Frame Material
          expect(within(specsSection).getByText(/Frame Material/i)).toBeInTheDocument();
          expect(within(specsSection).getByText(bike.specs.frameMaterial)).toBeInTheDocument();
          
          // Gears
          expect(within(specsSection).getByText(/Gears/i)).toBeInTheDocument();
          expect(within(specsSection).getByText(bike.specs.gears.toString())).toBeInTheDocument();
          
          // Brake Type
          expect(within(specsSection).getByText(/Brake Type/i)).toBeInTheDocument();
          expect(within(specsSection).getByText(bike.specs.brakeType)).toBeInTheDocument();
          
          // Weight
          expect(within(specsSection).getByText(/Weight/i)).toBeInTheDocument();
          expect(within(specsSection).getByText(bike.specs.weight)).toBeInTheDocument();
          
          // Color
          expect(within(specsSection).getByText(/Color/i)).toBeInTheDocument();
          expect(within(specsSection).getByText(bike.specs.color)).toBeInTheDocument();
        }

        // Property 3: Inspection status should be displayed (Requirements 4.3)
        const inspectionHeadings = within(container).getAllByText(/Inspection Status/i);
        expect(inspectionHeadings.length).toBeGreaterThan(0);
        expect(within(container).getByText(bike.inspectionStatus.completed ? /Completed/i : /Pending/i)).toBeInTheDocument();
        // Use a more specific pattern for rating that includes "/5"
        const ratingPattern = new RegExp(`${bike.inspectionStatus.rating}\\s*/\\s*5`);
        expect(within(container).getByText(ratingPattern)).toBeInTheDocument();
        expect(within(container).getByText(bike.inspectionStatus.notes)).toBeInTheDocument();

        // Property 4: Price should be displayed prominently (Requirements 4.4)
        expect(within(container).getByText(/Mission Cost/i)).toBeInTheDocument();
        expect(within(container).getByText(new RegExp(`\\${bike.price.toLocaleString()}`))).toBeInTheDocument();

        // Property 5: Tags should be displayed (Requirements 4.5)
        bike.tags.forEach(tag => {
          // Tags may appear in multiple places (e.g., year in both tags and specs)
          const tagElements = within(container).getAllByText(tag);
          expect(tagElements.length).toBeGreaterThan(0);
        });

        // Property 6: Status should be displayed
        expect(within(container).getByText(bike.status)).toBeInTheDocument();

        // Property 7: Bike name should be displayed
        expect(within(container).getByText(bike.name)).toBeInTheDocument();

        // Property 8: CTA buttons should be present
        expect(within(container).getByText(/Start Purchase/i)).toBeInTheDocument();
        expect(within(container).getByText(/Contact LNA/i)).toBeInTheDocument();

        // Clean up after each test
        unmount();
      }),
      { numRuns: 100 }
    );
  });
});

describe('Bike Detail Navigation', () => {
  it('should have Contact LNA button that navigates to contact page', async () => {
    const testBike = bikes[0];
    const user = userEvent.setup();
    
    render(
      <MemoryRouter initialEntries={[`/bike/${testBike.id}`]}>
        <Routes>
          <Route path="/bike/:id" element={<BikeDetail />} />
          <Route path="/contact" element={<div>Contact Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    const contactButton = screen.getByText(/Contact LNA/i);
    expect(contactButton).toBeInTheDocument();
    
    // Click the button
    await user.click(contactButton);
    
    // Verify navigation to contact page
    expect(screen.getByText('Contact Page')).toBeInTheDocument();
  });

  it('should have Start Purchase button', () => {
    const testBike = bikes[0];
    
    render(
      <MemoryRouter initialEntries={[`/bike/${testBike.id}`]}>
        <Routes>
          <Route path="/bike/:id" element={<BikeDetail />} />
        </Routes>
      </MemoryRouter>
    );

    const purchaseButton = screen.getByText(/Start Purchase/i);
    expect(purchaseButton).toBeInTheDocument();
  });

  it('should have back to inventory button', () => {
    const testBike = bikes[0];
    
    render(
      <MemoryRouter initialEntries={[`/bike/${testBike.id}`]}>
        <Routes>
          <Route path="/bike/:id" element={<BikeDetail />} />
        </Routes>
      </MemoryRouter>
    );

    const backButton = screen.getByText(/Back to Inventory/i);
    expect(backButton).toBeInTheDocument();
  });

  it('should handle 404 for invalid bike ID', () => {
    render(
      <MemoryRouter initialEntries={['/bike/invalid-bike-id-12345']}>
        <Routes>
          <Route path="/bike/:id" element={<BikeDetail />} />
        </Routes>
      </MemoryRouter>
    );

    // Verify 404 page is displayed
    expect(screen.getByText(/Mission Failed/i)).toBeInTheDocument();
    expect(screen.getByText(/Target not found/i)).toBeInTheDocument();
    expect(screen.getByText(/doesn't exist in our inventory/i)).toBeInTheDocument();
    
    // Verify return button is present
    const returnButton = screen.getByText(/Return to Inventory/i);
    expect(returnButton).toBeInTheDocument();
  });

  it('should navigate back to inventory from 404 page', async () => {
    const user = userEvent.setup();
    
    render(
      <MemoryRouter initialEntries={['/bike/invalid-bike-id-12345']}>
        <Routes>
          <Route path="/bike/:id" element={<BikeDetail />} />
          <Route path="/buy" element={<div>Buy Bikes Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    // Verify we're on 404 page
    expect(screen.getByText(/Mission Failed/i)).toBeInTheDocument();
    
    // Click return button
    const returnButton = screen.getByText(/Return to Inventory/i);
    await user.click(returnButton);
    
    // Verify navigation to buy page
    expect(screen.getByText('Buy Bikes Page')).toBeInTheDocument();
  });
});
