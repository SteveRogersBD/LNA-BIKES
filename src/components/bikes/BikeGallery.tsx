import React, { useState } from 'react';

export interface BikeGalleryProps {
  images: string[];
  bikeName: string;
}

export const BikeGallery: React.FC<BikeGalleryProps> = ({ images, bikeName }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="w-full aspect-[4/3] bg-gray-900 rounded-lg flex items-center justify-center">
        <span className="text-[var(--text-muted)]">No images available</span>
      </div>
    );
  }

  const handleThumbnailClick = (index: number) => {
    setSelectedImageIndex(index);
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"%3E%3Crect fill="%23111827" width="800" height="600"/%3E%3Ctext fill="%239CA3AF" font-family="Arial" font-size="24" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3EBike Image%3C/text%3E%3C/svg%3E';
  };

  return (
    <div className="space-y-4">
      {/* Main Image Display */}
      <div className="relative aspect-[4/3] bg-gray-900 rounded-lg overflow-hidden border border-gray-800">
        <img
          src={images[selectedImageIndex]}
          alt={`${bikeName} - Image ${selectedImageIndex + 1}`}
          className="w-full h-full object-cover"
          onError={handleImageError}
        />
      </div>

      {/* Thumbnail Strip */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => handleThumbnailClick(index)}
              className={`
                relative aspect-[4/3] rounded-md overflow-hidden border-2 transition-all duration-200
                ${
                  index === selectedImageIndex
                    ? 'border-[var(--accent-primary)] ring-2 ring-[var(--accent-primary)] ring-opacity-50'
                    : 'border-gray-700 hover:border-gray-600'
                }
              `}
            >
              <img
                src={image}
                alt={`${bikeName} - Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
                onError={handleImageError}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
