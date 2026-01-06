// Bike Types
export interface Bike {
  id: string;
  name: string;
  category: 'Commuter' | 'Sport' | 'Touring';
  condition: 'New' | 'Used';
  year: number;
  price: number;
  mileage: number;
  images: string[];
  specs: BikeSpecs;
  tags: string[];
  status: 'MISSION READY' | 'UNDER INSPECTION' | 'RESERVED';
  inspectionStatus: InspectionStatus;
}

export interface BikeSpecs {
  make: string;
  model: string;
  frameSize: string;
  frameMaterial: string;
  gears: number;
  brakeType: string;
  weight: string;
  color: string;
}

export interface InspectionStatus {
  completed: boolean;
  date?: string;
  notes: string;
  rating: number;
}

// Filter Types
export interface BikeFilters {
  categories: string[];
  priceRange: [number, number];
  yearRange: [number, number];
  condition: string[];
}

// Form Types
export interface SellBikeForm {
  name: string;
  email: string;
  phone: string;
  bikeMake: string;
  bikeModel: string;
  bikeYear: number;
  bikeMileage: number;
  condition: string;
  images: File[];
  additionalNotes: string;
}

export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  message: string;
}

// Service Types
export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  comingSoon: boolean;
}

// Testimonial Types
export interface Testimonial {
  id: string;
  name: string;
  city: string;
  quote: string;
  rating: number;
}
