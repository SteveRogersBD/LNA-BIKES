import type { Bike } from '../types';

export const bikes: Bike[] = [
  {
    id: 'bike-001',
    name: 'Stealth Commuter X1',
    category: 'Commuter',
    condition: 'Used',
    year: 2022,
    price: 1299,
    mileage: 850,
    images: ['/bikes/commuter-x1-1.jpg', '/bikes/commuter-x1-2.jpg'],
    specs: {
      make: 'Urban Ops',
      model: 'X1',
      frameSize: '56cm',
      frameMaterial: 'Aluminum',
      gears: 8,
      brakeType: 'Disc',
      weight: '12kg',
      color: 'Matte Black'
    },
    tags: ['USED', 'COMMUTER', '2022', '850KM'],
    status: 'MISSION READY',
    inspectionStatus: {
      completed: true,
      date: '2024-12-15',
      notes: 'Full inspection passed. Minor wear on saddle.',
      rating: 4.5
    }
  },
  {
    id: 'bike-002',
    name: 'Tactical Speedster Pro',
    category: 'Sport',
    condition: 'New',
    year: 2024,
    price: 2499,
    mileage: 0,
    images: ['/bikes/speedster-pro-1.jpg', '/bikes/speedster-pro-2.jpg'],
    specs: {
      make: 'Velocity Systems',
      model: 'Speedster Pro',
      frameSize: '54cm',
      frameMaterial: 'Carbon Fiber',
      gears: 22,
      brakeType: 'Hydraulic Disc',
      weight: '8.5kg',
      color: 'Tactical Red'
    },
    tags: ['NEW', 'SPORT', '2024', '0KM'],
    status: 'MISSION READY',
    inspectionStatus: {
      completed: true,
      date: '2024-12-20',
      notes: 'Factory fresh. All systems operational.',
      rating: 5
    }
  },
  {
    id: 'bike-003',
    name: 'Recon Touring Elite',
    category: 'Touring',
    condition: 'Used',
    year: 2021,
    price: 1899,
    mileage: 2400,
    images: ['/bikes/touring-elite-1.jpg', '/bikes/touring-elite-2.jpg'],
    specs: {
      make: 'Long Range Co',
      model: 'Elite',
      frameSize: '58cm',
      frameMaterial: 'Steel',
      gears: 27,
      brakeType: 'Disc',
      weight: '14kg',
      color: 'Olive Drab'
    },
    tags: ['USED', 'TOURING', '2021', '2400KM'],
    status: 'MISSION READY',
    inspectionStatus: {
      completed: true,
      date: '2024-12-10',
      notes: 'Excellent condition. Ready for long-range operations.',
      rating: 4.8
    }
  },
  {
    id: 'bike-004',
    name: 'Urban Shadow Mk2',
    category: 'Commuter',
    condition: 'Used',
    year: 2023,
    price: 1599,
    mileage: 450,
    images: ['/bikes/shadow-mk2-1.jpg', '/bikes/shadow-mk2-2.jpg'],
    specs: {
      make: 'City Ops',
      model: 'Shadow Mk2',
      frameSize: '52cm',
      frameMaterial: 'Aluminum',
      gears: 11,
      brakeType: 'Disc',
      weight: '11kg',
      color: 'Stealth Gray'
    },
    tags: ['USED', 'COMMUTER', '2023', '450KM'],
    status: 'MISSION READY',
    inspectionStatus: {
      completed: true,
      date: '2024-12-18',
      notes: 'Low mileage. Minimal wear detected.',
      rating: 4.7
    }
  },
  {
    id: 'bike-005',
    name: 'Apex Racing Machine',
    category: 'Sport',
    condition: 'Used',
    year: 2022,
    price: 2199,
    mileage: 1200,
    images: ['/bikes/apex-racing-1.jpg', '/bikes/apex-racing-2.jpg'],
    specs: {
      make: 'Speed Force',
      model: 'Apex',
      frameSize: '56cm',
      frameMaterial: 'Carbon Fiber',
      gears: 20,
      brakeType: 'Hydraulic Disc',
      weight: '7.8kg',
      color: 'Tactical Yellow'
    },
    tags: ['USED', 'SPORT', '2022', '1200KM'],
    status: 'MISSION READY',
    inspectionStatus: {
      completed: true,
      date: '2024-12-12',
      notes: 'High-performance components. Race-ready condition.',
      rating: 4.6
    }
  },
  {
    id: 'bike-006',
    name: 'Expedition Ranger',
    category: 'Touring',
    condition: 'New',
    year: 2024,
    price: 2799,
    mileage: 0,
    images: ['/bikes/expedition-ranger-1.jpg', '/bikes/expedition-ranger-2.jpg'],
    specs: {
      make: 'Adventure Systems',
      model: 'Ranger',
      frameSize: '60cm',
      frameMaterial: 'Titanium',
      gears: 30,
      brakeType: 'Hydraulic Disc',
      weight: '13kg',
      color: 'Desert Tan'
    },
    tags: ['NEW', 'TOURING', '2024', '0KM'],
    status: 'MISSION READY',
    inspectionStatus: {
      completed: true,
      date: '2024-12-22',
      notes: 'Premium build. Cleared for extended missions.',
      rating: 5
    }
  },
  {
    id: 'bike-007',
    name: 'Metro Operative',
    category: 'Commuter',
    condition: 'New',
    year: 2024,
    price: 1399,
    mileage: 0,
    images: ['/bikes/metro-operative-1.jpg', '/bikes/metro-operative-2.jpg'],
    specs: {
      make: 'Urban Mobility',
      model: 'Operative',
      frameSize: '54cm',
      frameMaterial: 'Aluminum',
      gears: 9,
      brakeType: 'Disc',
      weight: '11.5kg',
      color: 'Midnight Blue'
    },
    tags: ['NEW', 'COMMUTER', '2024', '0KM'],
    status: 'MISSION READY',
    inspectionStatus: {
      completed: true,
      date: '2024-12-21',
      notes: 'Factory sealed. All systems green.',
      rating: 5
    }
  },
  {
    id: 'bike-008',
    name: 'Velocity Strike',
    category: 'Sport',
    condition: 'Used',
    year: 2023,
    price: 1999,
    mileage: 800,
    images: ['/bikes/velocity-strike-1.jpg', '/bikes/velocity-strike-2.jpg'],
    specs: {
      make: 'Rapid Response',
      model: 'Strike',
      frameSize: '55cm',
      frameMaterial: 'Carbon Fiber',
      gears: 18,
      brakeType: 'Hydraulic Disc',
      weight: '8.2kg',
      color: 'Covert Black'
    },
    tags: ['USED', 'SPORT', '2023', '800KM'],
    status: 'MISSION READY',
    inspectionStatus: {
      completed: true,
      date: '2024-12-16',
      notes: 'Excellent aerodynamics. Performance verified.',
      rating: 4.7
    }
  },
  {
    id: 'bike-009',
    name: 'Pathfinder Expedition',
    category: 'Touring',
    condition: 'Used',
    year: 2020,
    price: 1699,
    mileage: 3500,
    images: ['/bikes/pathfinder-1.jpg', '/bikes/pathfinder-2.jpg'],
    specs: {
      make: 'Trail Blazer',
      model: 'Pathfinder',
      frameSize: '58cm',
      frameMaterial: 'Steel',
      gears: 24,
      brakeType: 'Disc',
      weight: '14.5kg',
      color: 'Forest Green'
    },
    tags: ['USED', 'TOURING', '2020', '3500KM'],
    status: 'MISSION READY',
    inspectionStatus: {
      completed: true,
      date: '2024-12-08',
      notes: 'Well-maintained. Proven reliability on long missions.',
      rating: 4.4
    }
  },
  {
    id: 'bike-010',
    name: 'Interceptor Sprint',
    category: 'Sport',
    condition: 'New',
    year: 2024,
    price: 2899,
    mileage: 0,
    images: ['/bikes/interceptor-sprint-1.jpg', '/bikes/interceptor-sprint-2.jpg'],
    specs: {
      make: 'Elite Performance',
      model: 'Interceptor',
      frameSize: '56cm',
      frameMaterial: 'Carbon Fiber',
      gears: 24,
      brakeType: 'Hydraulic Disc',
      weight: '7.5kg',
      color: 'Tactical White'
    },
    tags: ['NEW', 'SPORT', '2024', '0KM'],
    status: 'MISSION READY',
    inspectionStatus: {
      completed: true,
      date: '2024-12-23',
      notes: 'Top-tier components. Maximum performance configuration.',
      rating: 5
    }
  }
];
