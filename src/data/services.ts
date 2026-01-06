import type { Service } from '../types';

export const services: Service[] = [
  {
    id: 'service-001',
    name: 'Pre-Purchase Inspection',
    description: 'Complete 50-point tactical inspection before you commit. Our field agents verify every component to mission-ready standards.',
    icon: 'inspection',
    comingSoon: false
  },
  {
    id: 'service-002',
    name: 'Tune-Ups & Safety Checks',
    description: 'Keep your ride operational with regular maintenance protocols. Comprehensive diagnostics and adjustments by certified technicians.',
    icon: 'maintenance',
    comingSoon: false
  },
  {
    id: 'service-003',
    name: 'Customization & Upgrades',
    description: 'Modify your bike for specialized missions. Performance enhancements, tactical accessories, and custom configurations.',
    icon: 'customize',
    comingSoon: true
  },
  {
    id: 'service-004',
    name: 'Emergency Repair Operations',
    description: 'Rapid response repair services for mission-critical situations. Get back on the road with priority service.',
    icon: 'emergency',
    comingSoon: true
  },
  {
    id: 'service-005',
    name: 'Storage & Transport',
    description: 'Secure storage facilities and professional transport services for your valuable equipment.',
    icon: 'storage',
    comingSoon: true
  },
  {
    id: 'service-006',
    name: 'Trade-In Program',
    description: 'Upgrade your ride through our tactical trade-in program. Fair evaluations and seamless transitions to your next mission vehicle.',
    icon: 'trade',
    comingSoon: true
  }
];
