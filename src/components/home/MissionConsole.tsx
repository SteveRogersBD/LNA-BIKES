import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export interface MissionParams {
  city: string;
  bikeType: string;
}

export interface MissionConsoleProps {
  onStartMission?: (params: MissionParams) => void;
}

const cities = [
  { value: 'san-francisco', label: 'San Francisco' },
  { value: 'los-angeles', label: 'Los Angeles' },
  { value: 'new-york', label: 'New York' },
  { value: 'chicago', label: 'Chicago' },
  { value: 'seattle', label: 'Seattle' },
  { value: 'austin', label: 'Austin' },
];

const bikeTypes = [
  { value: 'commuter', label: 'Commuter' },
  { value: 'sport', label: 'Sport' },
  { value: 'touring', label: 'Touring' },
];

export const MissionConsole: React.FC<MissionConsoleProps> = ({
  onStartMission,
}) => {
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedBikeType, setSelectedBikeType] = useState('');

  const handleStartMission = () => {
    if (selectedCity && selectedBikeType && onStartMission) {
      onStartMission({
        city: selectedCity,
        bikeType: selectedBikeType,
      });
    }
  };

  return (
    <Card variant="dossier" className="max-w-2xl mx-auto">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
            MISSION CONSOLE
          </h3>
          <p className="text-[var(--text-muted)] text-sm">
            Configure your search parameters
          </p>
        </div>

        {/* City Selector */}
        <div>
          <label className="mission-label block mb-2">
            SELECT OPERATION ZONE
          </label>
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="w-full px-4 py-3 bg-[var(--bg-panel-alt)] border border-gray-700 rounded-md text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] transition-all duration-200"
          >
            <option value="">Choose your city...</option>
            {cities.map((city) => (
              <option key={city.value} value={city.value}>
                {city.label}
              </option>
            ))}
          </select>
        </div>

        {/* Bike Type Toggles */}
        <div>
          <label className="mission-label block mb-3">
            SELECT BIKE CLASS
          </label>
          <div className="grid grid-cols-3 gap-3">
            {bikeTypes.map((type) => (
              <button
                key={type.value}
                onClick={() => setSelectedBikeType(type.value)}
                className={`
                  px-4 py-3 rounded-md font-semibold text-sm transition-all duration-200
                  ${
                    selectedBikeType === type.value
                      ? 'bg-[var(--accent-primary)] text-white border-2 border-[var(--accent-primary)]'
                      : 'bg-[var(--bg-panel-alt)] text-[var(--text-muted)] border-2 border-gray-700 hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]'
                  }
                `}
              >
                {type.label.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Start Mission Button */}
        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={handleStartMission}
          disabled={!selectedCity || !selectedBikeType}
        >
          START MISSION
        </Button>

        {/* Trust Indicators */}
        <div className="pt-4 border-t border-gray-800">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-[var(--accent-secondary)] text-xs mission-label mb-1">
                VERIFIED
              </div>
              <div className="text-[var(--text-muted)] text-xs">
                All bikes inspected
              </div>
            </div>
            <div>
              <div className="text-[var(--accent-secondary)] text-xs mission-label mb-1">
                SECURE
              </div>
              <div className="text-[var(--text-muted)] text-xs">
                Encrypted payments
              </div>
            </div>
            <div>
              <div className="text-[var(--accent-secondary)] text-xs mission-label mb-1">
                TRUSTED
              </div>
              <div className="text-[var(--text-muted)] text-xs">
                Expert agents
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
