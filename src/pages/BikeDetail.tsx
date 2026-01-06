import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BikeGallery } from '../components/bikes/BikeGallery';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { bikes } from '../data/bikes';

export const BikeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Find the bike by ID
  const bike = bikes.find(b => b.id === id);

  // Handle bike not found
  if (!bike) {
    return (
      <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[var(--accent-primary)] uppercase tracking-wide mb-4">
            Mission Failed
          </h1>
          <p className="text-[var(--text-muted)] mb-8">
            Target not found. The bike you're looking for doesn't exist in our inventory.
          </p>
          <Button onClick={() => navigate('/buy')} variant="primary">
            Return to Inventory
          </Button>
        </div>
      </div>
    );
  }

  // Handle Contact LNA button click
  const handleContactClick = () => {
    navigate('/contact');
  };

  // Handle Start Purchase button click
  const handleStartPurchase = () => {
    // For now, navigate to contact page
    // In a real app, this would start a purchase flow
    navigate('/contact');
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/buy')}
          className="text-[var(--text-muted)] hover:text-[var(--text-primary)] mb-6 flex items-center gap-2 transition-colors"
        >
          <span>←</span>
          <span>Back to Inventory</span>
        </button>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Image Gallery */}
          <div>
            <BikeGallery images={bike.images} bikeName={bike.name} />
          </div>

          {/* Right Column: Bike Information */}
          <div className="space-y-6">
            {/* Bike Name and Status */}
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)] uppercase tracking-wide mb-3">
                {bike.name}
              </h1>
              <div className="flex flex-wrap gap-2 mb-4">
                {bike.tags.map((tag, index) => (
                  <Badge key={index} variant="default">
                    {tag}
                  </Badge>
                ))}
              </div>
              <Badge variant="success" className="text-sm">
                {bike.status}
              </Badge>
            </div>

            {/* Price */}
            <div className="bg-[var(--bg-panel)] border border-gray-800 rounded-lg p-6">
              <p className="text-[var(--text-muted)] text-sm uppercase tracking-wider mb-2">
                Mission Cost
              </p>
              <p className="text-4xl font-bold text-[var(--accent-secondary)]">
                ${bike.price.toLocaleString()}
              </p>
            </div>

            {/* Specifications Table */}
            <div className="bg-[var(--bg-panel)] border border-gray-800 rounded-lg p-6">
              <h2 className="text-xl font-bold text-[var(--text-primary)] uppercase tracking-wide mb-4">
                Technical Specifications
              </h2>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4 py-2 border-b border-gray-800">
                  <span className="text-[var(--text-muted)] text-sm uppercase tracking-wider">
                    Make
                  </span>
                  <span className="text-[var(--text-primary)] font-medium">
                    {bike.specs.make}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 py-2 border-b border-gray-800">
                  <span className="text-[var(--text-muted)] text-sm uppercase tracking-wider">
                    Model
                  </span>
                  <span className="text-[var(--text-primary)] font-medium">
                    {bike.specs.model}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 py-2 border-b border-gray-800">
                  <span className="text-[var(--text-muted)] text-sm uppercase tracking-wider">
                    Year
                  </span>
                  <span className="text-[var(--text-primary)] font-medium">
                    {bike.year}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 py-2 border-b border-gray-800">
                  <span className="text-[var(--text-muted)] text-sm uppercase tracking-wider">
                    Condition
                  </span>
                  <span className="text-[var(--text-primary)] font-medium">
                    {bike.condition}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 py-2 border-b border-gray-800">
                  <span className="text-[var(--text-muted)] text-sm uppercase tracking-wider">
                    Mileage
                  </span>
                  <span className="text-[var(--text-primary)] font-medium">
                    {bike.mileage.toLocaleString()} km
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 py-2 border-b border-gray-800">
                  <span className="text-[var(--text-muted)] text-sm uppercase tracking-wider">
                    Frame Size
                  </span>
                  <span className="text-[var(--text-primary)] font-medium">
                    {bike.specs.frameSize}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 py-2 border-b border-gray-800">
                  <span className="text-[var(--text-muted)] text-sm uppercase tracking-wider">
                    Frame Material
                  </span>
                  <span className="text-[var(--text-primary)] font-medium">
                    {bike.specs.frameMaterial}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 py-2 border-b border-gray-800">
                  <span className="text-[var(--text-muted)] text-sm uppercase tracking-wider">
                    Gears
                  </span>
                  <span className="text-[var(--text-primary)] font-medium">
                    {bike.specs.gears}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 py-2 border-b border-gray-800">
                  <span className="text-[var(--text-muted)] text-sm uppercase tracking-wider">
                    Brake Type
                  </span>
                  <span className="text-[var(--text-primary)] font-medium">
                    {bike.specs.brakeType}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 py-2 border-b border-gray-800">
                  <span className="text-[var(--text-muted)] text-sm uppercase tracking-wider">
                    Weight
                  </span>
                  <span className="text-[var(--text-primary)] font-medium">
                    {bike.specs.weight}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 py-2">
                  <span className="text-[var(--text-muted)] text-sm uppercase tracking-wider">
                    Color
                  </span>
                  <span className="text-[var(--text-primary)] font-medium">
                    {bike.specs.color}
                  </span>
                </div>
              </div>
            </div>

            {/* Inspection Status */}
            <div className="bg-[var(--bg-panel)] border border-gray-800 rounded-lg p-6">
              <h2 className="text-xl font-bold text-[var(--text-primary)] uppercase tracking-wide mb-4">
                Inspection Status
              </h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-muted)] text-sm uppercase tracking-wider">
                    Status
                  </span>
                  <Badge variant={bike.inspectionStatus.completed ? 'success' : 'warning'}>
                    {bike.inspectionStatus.completed ? 'Completed' : 'Pending'}
                  </Badge>
                </div>
                {bike.inspectionStatus.date && (
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--text-muted)] text-sm uppercase tracking-wider">
                      Date
                    </span>
                    <span className="text-[var(--text-primary)] font-medium">
                      {new Date(bike.inspectionStatus.date).toLocaleDateString()}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-muted)] text-sm uppercase tracking-wider">
                    Rating
                  </span>
                  <span className="text-[var(--accent-secondary)] font-bold">
                    {bike.inspectionStatus.rating}/5
                  </span>
                </div>
                <div className="pt-3 border-t border-gray-800">
                  <p className="text-[var(--text-muted)] text-sm uppercase tracking-wider mb-2">
                    Inspector Notes
                  </p>
                  <p className="text-[var(--text-primary)]">
                    {bike.inspectionStatus.notes}
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleStartPurchase}
              >
                Start Purchase
              </Button>
              <Button
                variant="ghost"
                size="lg"
                fullWidth
                onClick={handleContactClick}
              >
                Contact LNA
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
