import React from 'react';
import type { BikeFilters as BikeFiltersType } from '../../types';
import { Button } from '../ui/Button';

export interface BikeFiltersProps {
  filters: BikeFiltersType;
  onFilterChange: (filters: BikeFiltersType) => void;
  onReset: () => void;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
}

export const BikeFilters: React.FC<BikeFiltersProps> = ({
  filters,
  onFilterChange,
  onReset,
  minPrice = 0,
  maxPrice = 5000,
  minYear = 2015,
  maxYear = new Date().getFullYear(),
}) => {
  const categories = ['Commuter', 'Sport', 'Touring'];
  const conditions = ['New', 'Used'];

  const handleCategoryChange = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    
    onFilterChange({
      ...filters,
      categories: newCategories,
    });
  };

  const handleConditionChange = (condition: string) => {
    const newConditions = filters.condition.includes(condition)
      ? filters.condition.filter((c) => c !== condition)
      : [...filters.condition, condition];
    
    onFilterChange({
      ...filters,
      condition: newConditions,
    });
  };

  const handlePriceChange = (index: 0 | 1, value: number) => {
    const newPriceRange: [number, number] = [...filters.priceRange];
    newPriceRange[index] = value;
    
    onFilterChange({
      ...filters,
      priceRange: newPriceRange,
    });
  };

  const handleYearChange = (index: 0 | 1, value: number) => {
    const newYearRange: [number, number] = [...filters.yearRange];
    newYearRange[index] = value;
    
    onFilterChange({
      ...filters,
      yearRange: newYearRange,
    });
  };

  return (
    <div className="bg-[var(--bg-panel)] border border-gray-800 rounded-lg p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-[var(--text-primary)] uppercase tracking-wide">
          Mission Filters
        </h3>
        <Button variant="ghost" size="sm" onClick={onReset}>
          Reset
        </Button>
      </div>

      {/* Category Filters */}
      <div>
        <label className="block text-sm font-semibold text-[var(--text-primary)] mb-3 uppercase tracking-wider">
          Category
        </label>
        <div className="space-y-2">
          {categories.map((category) => (
            <label key={category} className="flex items-center cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.categories.includes(category)}
                onChange={() => handleCategoryChange(category)}
                className="w-4 h-4 text-[var(--accent-primary)] bg-gray-900 border-gray-700 rounded focus:ring-[var(--accent-primary)] focus:ring-2"
              />
              <span className="ml-3 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors">
                {category}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <label className="block text-sm font-semibold text-[var(--text-primary)] mb-3 uppercase tracking-wider">
          Price Range
        </label>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-[var(--text-muted)] text-sm">Min:</span>
            <input
              type="range"
              min={minPrice}
              max={maxPrice}
              step={100}
              value={filters.priceRange[0]}
              onChange={(e) => handlePriceChange(0, parseInt(e.target.value))}
              className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[var(--accent-primary)]"
            />
            <span className="text-[var(--text-primary)] font-semibold min-w-[80px] text-right">
              ${filters.priceRange[0]}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[var(--text-muted)] text-sm">Max:</span>
            <input
              type="range"
              min={minPrice}
              max={maxPrice}
              step={100}
              value={filters.priceRange[1]}
              onChange={(e) => handlePriceChange(1, parseInt(e.target.value))}
              className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[var(--accent-primary)]"
            />
            <span className="text-[var(--text-primary)] font-semibold min-w-[80px] text-right">
              ${filters.priceRange[1]}
            </span>
          </div>
        </div>
      </div>

      {/* Year Range */}
      <div>
        <label className="block text-sm font-semibold text-[var(--text-primary)] mb-3 uppercase tracking-wider">
          Year Range
        </label>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-[var(--text-muted)] text-sm">Min:</span>
            <input
              type="range"
              min={minYear}
              max={maxYear}
              step={1}
              value={filters.yearRange[0]}
              onChange={(e) => handleYearChange(0, parseInt(e.target.value))}
              className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[var(--accent-primary)]"
            />
            <span className="text-[var(--text-primary)] font-semibold min-w-[80px] text-right">
              {filters.yearRange[0]}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[var(--text-muted)] text-sm">Max:</span>
            <input
              type="range"
              min={minYear}
              max={maxYear}
              step={1}
              value={filters.yearRange[1]}
              onChange={(e) => handleYearChange(1, parseInt(e.target.value))}
              className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[var(--accent-primary)]"
            />
            <span className="text-[var(--text-primary)] font-semibold min-w-[80px] text-right">
              {filters.yearRange[1]}
            </span>
          </div>
        </div>
      </div>

      {/* Condition Filters */}
      <div>
        <label className="block text-sm font-semibold text-[var(--text-primary)] mb-3 uppercase tracking-wider">
          Condition
        </label>
        <div className="space-y-2">
          {conditions.map((condition) => (
            <label key={condition} className="flex items-center cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.condition.includes(condition)}
                onChange={() => handleConditionChange(condition)}
                className="w-4 h-4 text-[var(--accent-primary)] bg-gray-900 border-gray-700 rounded focus:ring-[var(--accent-primary)] focus:ring-2"
              />
              <span className="ml-3 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors">
                {condition}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};
