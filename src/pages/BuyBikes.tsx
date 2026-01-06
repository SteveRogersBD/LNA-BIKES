import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { BikeFilters } from '../components/bikes/BikeFilters';
import { BikeGrid } from '../components/bikes/BikeGrid';
import { bikes } from '../data/bikes';
import type { BikeFilters as BikeFiltersType, Bike } from '../types';
import { useScrollAnimation } from '../hooks';

export const BuyBikes: React.FC = () => {
  const navigate = useNavigate();
  const headerRef = useScrollAnimation({ threshold: 0.2 });
  const gridRef = useScrollAnimation({ threshold: 0.1 });

  // Calculate min/max values from bike data
  const priceRange = useMemo(() => {
    const prices = bikes.map(b => b.price);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices)
    };
  }, []);

  const yearRange = useMemo(() => {
    const years = bikes.map(b => b.year);
    return {
      min: Math.min(...years),
      max: Math.max(...years)
    };
  }, []);

  // Initialize filter state
  const [filters, setFilters] = useState<BikeFiltersType>({
    categories: [],
    priceRange: [priceRange.min, priceRange.max],
    yearRange: [yearRange.min, yearRange.max],
    condition: []
  });

  // Reset filters to initial state
  const handleResetFilters = () => {
    setFilters({
      categories: [],
      priceRange: [priceRange.min, priceRange.max],
      yearRange: [yearRange.min, yearRange.max],
      condition: []
    });
  };

  // Filter bikes based on current filter state
  const filteredBikes = useMemo(() => {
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
  }, [bikes, filters]);

  // Handle bike card click
  const handleBikeClick = (bikeId: string) => {
    navigate(`/bike/${bikeId}`);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div 
          ref={headerRef.ref as React.RefObject<HTMLDivElement>}
          className={`mb-8 fade-in-on-scroll ${headerRef.isVisible ? 'visible' : ''}`}
        >
          <h1 className="text-4xl font-bold text-[var(--text-primary)] uppercase tracking-wide mb-2">
            Mission Inventory
          </h1>
          <p className="text-[var(--text-muted)]">
            Browse our collection of intel-verified bikes ready for deployment
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-24">
              <BikeFilters
                filters={filters}
                onFilterChange={setFilters}
                onReset={handleResetFilters}
                minPrice={priceRange.min}
                maxPrice={priceRange.max}
                minYear={yearRange.min}
                maxYear={yearRange.max}
              />
            </div>
          </aside>

          {/* Bike Grid */}
          <main 
            ref={gridRef.ref as React.RefObject<HTMLElement>}
            className={`lg:col-span-3 fade-in-on-scroll ${gridRef.isVisible ? 'visible' : ''}`}
          >
            {/* Results Count */}
            <div className="mb-6">
              <p className="text-[var(--text-muted)]">
                <span className="text-[var(--accent-secondary)] font-semibold">
                  {filteredBikes.length}
                </span>{' '}
                {filteredBikes.length === 1 ? 'bike' : 'bikes'} found
              </p>
            </div>

            {/* Bike Grid */}
            <BikeGrid bikes={filteredBikes} onBikeClick={handleBikeClick} />
          </main>
        </div>
      </div>
    </div>
  );
};
