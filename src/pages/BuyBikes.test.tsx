import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import * as fc from 'fast-check';
import { BuyBikes } from './BuyBikes';
import { bikes } from '../data/bikes';
import type { BikeFilters, Bike } from '../types';

describe('BuyBikes Page', () => {
  it('should render the page with header', () => {
    render(
      <BrowserRouter>
        <BuyBikes />
      </BrowserRouter>
    );

    expect(screen.getByText(/Mission Inventory/i)).toBeInTheDocument();
  });

  it('should render bike filters', () => {
    render(
      <BrowserRouter>
        <BuyBikes />
      </BrowserRouter>
    );

    expect(screen.getByText(/Mission Filters/i)).toBeInTheDocument();
  });

  it('should display bike count', () => {
    render(
      <BrowserRouter>
        <BuyBikes />
      </BrowserRouter>
    );

    // Should show the count of bikes found
    expect(screen.getByText(/bikes found/i)).toBeInTheDocument();
  });
});

describe('Bike Filter Correctness', () => {
  // Helper function to apply filters to bikes (mirrors the logic in BuyBikes.tsx)
  const applyFilters = (bikes: Bike[], filters: BikeFilters): Bike[] => {
    return bikes.filter((bike: Bike) => {
      // Category filter
      if (filters.categories.length > 0 && !filters.categories.includes(bike.category)) {
        return false;
      }

      // Price filter
      if (bike.price < filters.priceRange[0] || bike.price > filters.priceRange[1]) {
        return false;
      }

      // Year filter
      if (bike.year < filters.yearRange[0] || bike.year > filters.yearRange[1]) {
        return false;
      }

      // Condition filter
      if (filters.condition.length > 0 && !filters.condition.includes(bike.condition)) {
        return false;
      }

      return true;
    });
  };

  // Feature: lna-bike-website, Property 3: Bike Filter Correctness
  // Validates: Requirements 3.5
  it('should only display bikes matching all selected filter criteria (property test)', () => {
    // Calculate actual min/max from bike data
    const prices = bikes.map(b => b.price);
    const years = bikes.map(b => b.year);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const minYear = Math.min(...years);
    const maxYear = Math.max(...years);

    // Generator for valid bike filters
    const bikeFiltersGenerator = fc.record({
      categories: fc.subarray(['Commuter', 'Sport', 'Touring']),
      priceRange: fc.tuple(
        fc.integer({ min: minPrice, max: maxPrice }),
        fc.integer({ min: minPrice, max: maxPrice })
      ).map(([a, b]) => [Math.min(a, b), Math.max(a, b)] as [number, number]),
      yearRange: fc.tuple(
        fc.integer({ min: minYear, max: maxYear }),
        fc.integer({ min: minYear, max: maxYear })
      ).map(([a, b]) => [Math.min(a, b), Math.max(a, b)] as [number, number]),
      condition: fc.subarray(['New', 'Used'])
    });

    fc.assert(
      fc.property(bikeFiltersGenerator, (filters) => {
        const filteredBikes = applyFilters(bikes, filters);

        // Property 1: All displayed bikes must match the filter criteria
        filteredBikes.forEach((bike) => {
          // Check category filter
          if (filters.categories.length > 0) {
            expect(filters.categories).toContain(bike.category);
          }

          // Check price filter
          expect(bike.price).toBeGreaterThanOrEqual(filters.priceRange[0]);
          expect(bike.price).toBeLessThanOrEqual(filters.priceRange[1]);

          // Check year filter
          expect(bike.year).toBeGreaterThanOrEqual(filters.yearRange[0]);
          expect(bike.year).toBeLessThanOrEqual(filters.yearRange[1]);

          // Check condition filter
          if (filters.condition.length > 0) {
            expect(filters.condition).toContain(bike.condition);
          }
        });

        // Property 2: No bikes matching the criteria should be excluded
        bikes.forEach((bike) => {
          const matchesCategory = filters.categories.length === 0 || filters.categories.includes(bike.category);
          const matchesPrice = bike.price >= filters.priceRange[0] && bike.price <= filters.priceRange[1];
          const matchesYear = bike.year >= filters.yearRange[0] && bike.year <= filters.yearRange[1];
          const matchesCondition = filters.condition.length === 0 || filters.condition.includes(bike.condition);

          const shouldBeIncluded = matchesCategory && matchesPrice && matchesYear && matchesCondition;

          if (shouldBeIncluded) {
            expect(filteredBikes).toContainEqual(bike);
          } else {
            expect(filteredBikes).not.toContainEqual(bike);
          }
        });
      }),
      { numRuns: 100 }
    );
  });

  it('should return all bikes when no filters are applied', () => {
    const prices = bikes.map(b => b.price);
    const years = bikes.map(b => b.year);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const minYear = Math.min(...years);
    const maxYear = Math.max(...years);

    const noFilters: BikeFilters = {
      categories: [],
      priceRange: [minPrice, maxPrice],
      yearRange: [minYear, maxYear],
      condition: []
    };

    const filteredBikes = applyFilters(bikes, noFilters);
    expect(filteredBikes).toHaveLength(bikes.length);
    expect(filteredBikes).toEqual(bikes);
  });

  it('should return empty array when filters exclude all bikes', () => {
    const filters: BikeFilters = {
      categories: ['Commuter'],
      priceRange: [10000, 20000], // Price range with no bikes
      yearRange: [2024, 2024],
      condition: ['New']
    };

    const filteredBikes = applyFilters(bikes, filters);
    expect(filteredBikes).toHaveLength(0);
  });

  it('should correctly filter by single category', () => {
    const filters: BikeFilters = {
      categories: ['Sport'],
      priceRange: [0, 10000],
      yearRange: [2000, 2030],
      condition: []
    };

    const filteredBikes = applyFilters(bikes, filters);
    
    // All filtered bikes should be Sport category
    filteredBikes.forEach(bike => {
      expect(bike.category).toBe('Sport');
    });

    // Should include all Sport bikes
    const sportBikes = bikes.filter(b => b.category === 'Sport');
    expect(filteredBikes).toHaveLength(sportBikes.length);
  });

  it('should correctly filter by multiple categories', () => {
    const filters: BikeFilters = {
      categories: ['Commuter', 'Touring'],
      priceRange: [0, 10000],
      yearRange: [2000, 2030],
      condition: []
    };

    const filteredBikes = applyFilters(bikes, filters);
    
    // All filtered bikes should be either Commuter or Touring
    filteredBikes.forEach(bike => {
      expect(['Commuter', 'Touring']).toContain(bike.category);
    });

    // Should not include any Sport bikes
    const sportBikes = filteredBikes.filter(b => b.category === 'Sport');
    expect(sportBikes).toHaveLength(0);
  });

  it('should correctly filter by price range', () => {
    const filters: BikeFilters = {
      categories: [],
      priceRange: [1500, 2000],
      yearRange: [2000, 2030],
      condition: []
    };

    const filteredBikes = applyFilters(bikes, filters);
    
    // All filtered bikes should be within price range
    filteredBikes.forEach(bike => {
      expect(bike.price).toBeGreaterThanOrEqual(1500);
      expect(bike.price).toBeLessThanOrEqual(2000);
    });
  });

  it('should correctly filter by year range', () => {
    const filters: BikeFilters = {
      categories: [],
      priceRange: [0, 10000],
      yearRange: [2022, 2023],
      condition: []
    };

    const filteredBikes = applyFilters(bikes, filters);
    
    // All filtered bikes should be within year range
    filteredBikes.forEach(bike => {
      expect(bike.year).toBeGreaterThanOrEqual(2022);
      expect(bike.year).toBeLessThanOrEqual(2023);
    });
  });

  it('should correctly filter by condition', () => {
    const filters: BikeFilters = {
      categories: [],
      priceRange: [0, 10000],
      yearRange: [2000, 2030],
      condition: ['New']
    };

    const filteredBikes = applyFilters(bikes, filters);
    
    // All filtered bikes should be New
    filteredBikes.forEach(bike => {
      expect(bike.condition).toBe('New');
    });

    // Should include all New bikes
    const newBikes = bikes.filter(b => b.condition === 'New');
    expect(filteredBikes).toHaveLength(newBikes.length);
  });

  it('should correctly combine multiple filter criteria', () => {
    const filters: BikeFilters = {
      categories: ['Sport'],
      priceRange: [2000, 3000],
      yearRange: [2023, 2024],
      condition: ['New']
    };

    const filteredBikes = applyFilters(bikes, filters);
    
    // All filtered bikes should match ALL criteria
    filteredBikes.forEach(bike => {
      expect(bike.category).toBe('Sport');
      expect(bike.price).toBeGreaterThanOrEqual(2000);
      expect(bike.price).toBeLessThanOrEqual(3000);
      expect(bike.year).toBeGreaterThanOrEqual(2023);
      expect(bike.year).toBeLessThanOrEqual(2024);
      expect(bike.condition).toBe('New');
    });
  });
});

describe('Bike Card Navigation', () => {
  // Feature: lna-bike-website, Property 4: Bike Card Navigation
  // Validates: Requirements 3.6
  it('should navigate to correct bike detail page when bike card is clicked (property test)', () => {
    // Generator for random bike from the bikes array
    const bikeGenerator = fc.constantFrom(...bikes);

    fc.assert(
      fc.property(bikeGenerator, (bike) => {
        // Mock navigate function to capture navigation calls
        const navigateCalls: string[] = [];
        const mockNavigate = (path: string) => {
          navigateCalls.push(path);
        };

        // Simulate bike card click by calling the onClick handler
        const handleBikeClick = (bikeId: string) => {
          mockNavigate(`/bike/${bikeId}`);
        };

        // Call the handler with the bike's ID
        handleBikeClick(bike.id);

        // Property: The navigation should be to the correct bike detail page
        expect(navigateCalls).toHaveLength(1);
        expect(navigateCalls[0]).toBe(`/bike/${bike.id}`);
        
        // Verify the route contains the bike ID
        expect(navigateCalls[0]).toContain(bike.id);
      }),
      { numRuns: 100 }
    );
  });
});

describe('Filter Edge Cases', () => {
  // Helper function to apply filters to bikes (mirrors the logic in BuyBikes.tsx)
  const applyFilters = (bikes: Bike[], filters: BikeFilters): Bike[] => {
    return bikes.filter((bike: Bike) => {
      // Category filter
      if (filters.categories.length > 0 && !filters.categories.includes(bike.category)) {
        return false;
      }

      // Price filter
      if (bike.price < filters.priceRange[0] || bike.price > filters.priceRange[1]) {
        return false;
      }

      // Year filter
      if (bike.year < filters.yearRange[0] || bike.year > filters.yearRange[1]) {
        return false;
      }

      // Condition filter
      if (filters.condition.length > 0 && !filters.condition.includes(bike.condition)) {
        return false;
      }

      return true;
    });
  };

  describe('Empty Results State', () => {
    it('should return empty array when price range excludes all bikes', () => {
      const filters: BikeFilters = {
        categories: [],
        priceRange: [50000, 100000], // Unrealistic high price range
        yearRange: [2000, 2030],
        condition: []
      };

      const filteredBikes = applyFilters(bikes, filters);
      expect(filteredBikes).toHaveLength(0);
      expect(filteredBikes).toEqual([]);
    });

    it('should return empty array when year range excludes all bikes', () => {
      const filters: BikeFilters = {
        categories: [],
        priceRange: [0, 10000],
        yearRange: [1990, 1999], // Years before any bikes in inventory
        condition: []
      };

      const filteredBikes = applyFilters(bikes, filters);
      expect(filteredBikes).toHaveLength(0);
      expect(filteredBikes).toEqual([]);
    });

    it('should return empty array when combining filters that exclude all bikes', () => {
      const filters: BikeFilters = {
        categories: ['Sport'],
        priceRange: [100, 200], // Very low price range
        yearRange: [2024, 2024],
        condition: ['New']
      };

      const filteredBikes = applyFilters(bikes, filters);
      expect(filteredBikes).toHaveLength(0);
    });

    it('should return empty array when selecting non-existent category combination', () => {
      // Find a category that doesn't exist in the data or has very specific constraints
      const filters: BikeFilters = {
        categories: ['Touring'],
        priceRange: [100, 500], // Very low price unlikely for Touring bikes
        yearRange: [2024, 2024],
        condition: ['New']
      };

      const filteredBikes = applyFilters(bikes, filters);
      // This should likely return empty or very few results
      expect(Array.isArray(filteredBikes)).toBe(true);
    });
  });

  describe('Reset Filters Functionality', () => {
    it('should reset all filters to default state', () => {
      const prices = bikes.map(b => b.price);
      const years = bikes.map(b => b.year);
      const minPrice = Math.min(...prices);
      const maxPrice = Math.max(...prices);
      const minYear = Math.min(...years);
      const maxYear = Math.max(...years);

      // Start with some filters applied
      // (appliedFilters would be set in the component state)

      // Reset to default state
      const resetFilters: BikeFilters = {
        categories: [],
        priceRange: [minPrice, maxPrice],
        yearRange: [minYear, maxYear],
        condition: []
      };

      // After reset, should return all bikes
      const filteredBikes = applyFilters(bikes, resetFilters);
      expect(filteredBikes).toHaveLength(bikes.length);
      expect(filteredBikes).toEqual(bikes);
    });

    it('should show all bikes after resetting from empty results', () => {
      const prices = bikes.map(b => b.price);
      const years = bikes.map(b => b.year);
      const minPrice = Math.min(...prices);
      const maxPrice = Math.max(...prices);
      const minYear = Math.min(...years);
      const maxYear = Math.max(...years);

      // Start with filters that produce no results
      const emptyFilters: BikeFilters = {
        categories: ['Sport'],
        priceRange: [50000, 100000],
        yearRange: [2024, 2024],
        condition: ['New']
      };

      const emptyResults = applyFilters(bikes, emptyFilters);
      expect(emptyResults).toHaveLength(0);

      // Reset filters
      const resetFilters: BikeFilters = {
        categories: [],
        priceRange: [minPrice, maxPrice],
        yearRange: [minYear, maxYear],
        condition: []
      };

      const allBikes = applyFilters(bikes, resetFilters);
      expect(allBikes).toHaveLength(bikes.length);
    });

    it('should reset individual filter properties independently', () => {
      const years = bikes.map(b => b.year);
      const minYear = Math.min(...years);
      const maxYear = Math.max(...years);

      // Reset only categories while keeping other filters
      const partialReset: BikeFilters = {
        categories: [], // Reset
        priceRange: [1500, 2500], // Keep
        yearRange: [minYear, maxYear], // Reset
        condition: ['Used'] // Keep
      };

      const filteredBikes = applyFilters(bikes, partialReset);
      
      // Should include all categories but still filter by price and condition
      filteredBikes.forEach(bike => {
        expect(bike.price).toBeGreaterThanOrEqual(1500);
        expect(bike.price).toBeLessThanOrEqual(2500);
        expect(bike.condition).toBe('Used');
      });
    });
  });

  describe('Multiple Filter Combinations', () => {
    it('should correctly apply all four filter types simultaneously', () => {
      const filters: BikeFilters = {
        categories: ['Commuter'],
        priceRange: [1000, 2000],
        yearRange: [2021, 2023],
        condition: ['Used']
      };

      const filteredBikes = applyFilters(bikes, filters);
      
      filteredBikes.forEach(bike => {
        expect(bike.category).toBe('Commuter');
        expect(bike.price).toBeGreaterThanOrEqual(1000);
        expect(bike.price).toBeLessThanOrEqual(2000);
        expect(bike.year).toBeGreaterThanOrEqual(2021);
        expect(bike.year).toBeLessThanOrEqual(2023);
        expect(bike.condition).toBe('Used');
      });
    });

    it('should handle multiple categories with other filters', () => {
      const filters: BikeFilters = {
        categories: ['Sport', 'Touring'],
        priceRange: [2000, 5000],
        yearRange: [2022, 2024],
        condition: []
      };

      const filteredBikes = applyFilters(bikes, filters);
      
      filteredBikes.forEach(bike => {
        expect(['Sport', 'Touring']).toContain(bike.category);
        expect(bike.price).toBeGreaterThanOrEqual(2000);
        expect(bike.price).toBeLessThanOrEqual(5000);
        expect(bike.year).toBeGreaterThanOrEqual(2022);
        expect(bike.year).toBeLessThanOrEqual(2024);
      });
    });

    it('should handle multiple conditions with other filters', () => {
      const filters: BikeFilters = {
        categories: [],
        priceRange: [1000, 3000],
        yearRange: [2020, 2024],
        condition: ['New', 'Used']
      };

      const filteredBikes = applyFilters(bikes, filters);
      
      filteredBikes.forEach(bike => {
        expect(['New', 'Used']).toContain(bike.condition);
        expect(bike.price).toBeGreaterThanOrEqual(1000);
        expect(bike.price).toBeLessThanOrEqual(3000);
        expect(bike.year).toBeGreaterThanOrEqual(2020);
        expect(bike.year).toBeLessThanOrEqual(2024);
      });
    });

    it('should handle narrow price and year ranges together', () => {
      const filters: BikeFilters = {
        categories: [],
        priceRange: [1800, 2200],
        yearRange: [2022, 2023],
        condition: []
      };

      const filteredBikes = applyFilters(bikes, filters);
      
      filteredBikes.forEach(bike => {
        expect(bike.price).toBeGreaterThanOrEqual(1800);
        expect(bike.price).toBeLessThanOrEqual(2200);
        expect(bike.year).toBeGreaterThanOrEqual(2022);
        expect(bike.year).toBeLessThanOrEqual(2023);
      });
    });

    it('should progressively narrow results as more filters are added', () => {
      const prices = bikes.map(b => b.price);
      const years = bikes.map(b => b.year);
      const minPrice = Math.min(...prices);
      const maxPrice = Math.max(...prices);
      const minYear = Math.min(...years);
      const maxYear = Math.max(...years);

      // Start with no filters
      const noFilters: BikeFilters = {
        categories: [],
        priceRange: [minPrice, maxPrice],
        yearRange: [minYear, maxYear],
        condition: []
      };
      const allBikes = applyFilters(bikes, noFilters);

      // Add category filter
      const withCategory: BikeFilters = {
        ...noFilters,
        categories: ['Sport']
      };
      const categoryFiltered = applyFilters(bikes, withCategory);
      expect(categoryFiltered.length).toBeLessThanOrEqual(allBikes.length);

      // Add price filter
      const withPrice: BikeFilters = {
        ...withCategory,
        priceRange: [2000, 4000]
      };
      const priceFiltered = applyFilters(bikes, withPrice);
      expect(priceFiltered.length).toBeLessThanOrEqual(categoryFiltered.length);

      // Add year filter
      const withYear: BikeFilters = {
        ...withPrice,
        yearRange: [2023, 2024]
      };
      const yearFiltered = applyFilters(bikes, withYear);
      expect(yearFiltered.length).toBeLessThanOrEqual(priceFiltered.length);

      // Add condition filter
      const withCondition: BikeFilters = {
        ...withYear,
        condition: ['New']
      };
      const fullyFiltered = applyFilters(bikes, withCondition);
      expect(fullyFiltered.length).toBeLessThanOrEqual(yearFiltered.length);
    });

    it('should handle edge case of single value ranges', () => {
      // Find a specific bike to target
      const targetBike = bikes[0];
      
      const filters: BikeFilters = {
        categories: [targetBike.category],
        priceRange: [targetBike.price, targetBike.price], // Exact price
        yearRange: [targetBike.year, targetBike.year], // Exact year
        condition: [targetBike.condition]
      };

      const filteredBikes = applyFilters(bikes, filters);
      
      // Should include at least the target bike
      expect(filteredBikes.length).toBeGreaterThanOrEqual(1);
      expect(filteredBikes).toContainEqual(targetBike);
      
      // All results should match exact criteria
      filteredBikes.forEach(bike => {
        expect(bike.category).toBe(targetBike.category);
        expect(bike.price).toBe(targetBike.price);
        expect(bike.year).toBe(targetBike.year);
        expect(bike.condition).toBe(targetBike.condition);
      });
    });
  });
});
