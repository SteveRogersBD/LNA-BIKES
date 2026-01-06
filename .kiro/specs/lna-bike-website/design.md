# Design Document: LNA Bike Website

## Overview

The LNA Bike website is a multi-page, responsive web application built with modern front-end technologies. The architecture follows a component-based approach with a tactical, mission-briefing aesthetic. The system consists of seven distinct pages (Home, Buy, Bike Details, Sell, Mission Garage, About, Contact) connected through a persistent navigation system.

The design emphasizes:
- Elite, tactical visual language inspired by spy-mission briefings
- Responsive layouts that adapt seamlessly across devices
- Smooth interactions and subtle animations
- Clear information hierarchy and user flows
- Reusable component architecture

## Architecture

### Technology Stack

**Frontend Framework:** React with TypeScript
- Component-based architecture for reusability
- Type safety for maintainable code
- Hooks for state management

**Styling:** Tailwind CSS + Custom CSS
- Utility-first approach for rapid development
- Custom tactical theme configuration
- Responsive design utilities
- Animation and transition utilities

**Routing:** React Router
- Client-side routing for multi-page experience
- Smooth page transitions
- URL-based navigation state

**Build Tool:** Vite
- Fast development server
- Optimized production builds
- Hot module replacement

### Application Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navigation.tsx
│   │   ├── Footer.tsx
│   │   └── PageLayout.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   └── Badge.tsx
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── MissionConsole.tsx
│   │   ├── WhyLNASection.tsx
│   │   ├── FeaturedBikes.tsx
│   │   └── HowItWorks.tsx
│   ├── bikes/
│   │   ├── BikeCard.tsx
│   │   ├── BikeGrid.tsx
│   │   ├── BikeFilters.tsx
│   │   └── BikeGallery.tsx
│   └── shared/
│       ├── MissionStatus.tsx
│       ├── TestimonialCard.tsx
│       └── ServiceCard.tsx
├── pages/
│   ├── Home.tsx
│   ├── BuyBikes.tsx
│   ├── BikeDetail.tsx
│   ├── SellBike.tsx
│   ├── MissionGarage.tsx
│   ├── About.tsx
│   └── Contact.tsx
├── data/
│   ├── bikes.ts
│   ├── services.ts
│   └── testimonials.ts
├── types/
│   └── index.ts
├── styles/
│   ├── globals.css
│   └── animations.css
├── App.tsx
└── main.tsx
```

### Page Flow Architecture

```
┌─────────────────────────────────────────────────┐
│           Persistent Navigation Bar              │
│  [Logo] [Home] [Buy] [Sell] [Garage] [About]   │
│                              [Contact] [Status]  │
└─────────────────────────────────────────────────┘
                      │
        ┌─────────────┴─────────────┐
        │                           │
    ┌───▼────┐                 ┌────▼────┐
    │  HOME  │                 │   BUY   │
    │  PAGE  │                 │  BIKES  │
    └───┬────┘                 └────┬────┘
        │                           │
        │                      ┌────▼────────┐
        │                      │    BIKE     │
        │                      │   DETAIL    │
        │                      └─────────────┘
        │
    ┌───▼────┐     ┌──────────┐     ┌─────────┐
    │  SELL  │     │ MISSION  │     │  ABOUT  │
    │  BIKE  │     │  GARAGE  │     │         │
    └────────┘     └──────────┘     └─────────┘
                                          │
                                     ┌────▼────┐
                                     │ CONTACT │
                                     └─────────┘
```

## Components and Interfaces

### Core Type Definitions

```typescript
// Bike Types
interface Bike {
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

interface BikeSpecs {
  make: string;
  model: string;
  frameSize: string;
  frameMaterial: string;
  gears: number;
  brakeType: string;
  weight: string;
  color: string;
}

interface InspectionStatus {
  completed: boolean;
  date?: string;
  notes: string;
  rating: number;
}

// Filter Types
interface BikeFilters {
  categories: string[];
  priceRange: [number, number];
  yearRange: [number, number];
  condition: string[];
}

// Form Types
interface SellBikeForm {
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

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  message: string;
}

// Service Types
interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  comingSoon: boolean;
}

// Testimonial Types
interface Testimonial {
  id: string;
  name: string;
  city: string;
  quote: string;
  rating: number;
}
```

### Navigation Component

**Purpose:** Persistent navigation bar across all pages

**Props:**
```typescript
interface NavigationProps {
  currentPage: string;
}
```

**Behavior:**
- Sticky positioning at top of viewport
- Highlights active page link
- Displays mission status indicator with pulsing animation
- Responsive: collapses to hamburger menu on mobile
- Smooth scroll to top on logo click

### Button Component

**Purpose:** Reusable tactical-styled button

**Props:**
```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'ghost';
  size: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  fullWidth?: boolean;
}
```

**Variants:**
- Primary: Red background (#EF4444), white text, pulse on hover
- Secondary: Yellow background (#FBBF24), dark text, glow on hover
- Ghost: Transparent background, border, subtle hover effect

### Card Component

**Purpose:** Reusable tactical panel container

**Props:**
```typescript
interface CardProps {
  children: React.ReactNode;
  variant: 'default' | 'dossier' | 'classified';
  hoverable?: boolean;
  onClick?: () => void;
}
```

**Styling:**
- Background: #0B1120 or #111827
- Border: Subtle glow effect
- Hover: Enhanced glow, slight scale transform
- Padding: Responsive based on screen size

### BikeCard Component

**Purpose:** Display bike in grid/list format

**Props:**
```typescript
interface BikeCardProps {
  bike: Bike;
  onClick: (bikeId: string) => void;
}
```

**Layout:**
- Image at top (aspect ratio 4:3)
- Bike name as heading
- Tags row (category, condition, year, mileage)
- Price prominently displayed
- Status badge
- "View Details" button

### BikeFilters Component

**Purpose:** Filter controls for bike marketplace

**Props:**
```typescript
interface BikeFiltersProps {
  filters: BikeFilters;
  onFilterChange: (filters: BikeFilters) => void;
  onReset: () => void;
}
```

**Controls:**
- Category checkboxes (Commuter, Sport, Touring)
- Price range slider
- Year range slider
- Condition checkboxes (New, Used)
- Reset filters button

### MissionConsole Component

**Purpose:** Interactive search/filter widget on homepage

**Props:**
```typescript
interface MissionConsoleProps {
  onStartMission: (params: MissionParams) => void;
}

interface MissionParams {
  city: string;
  bikeType: string;
}
```

**Features:**
- City dropdown selector
- Bike type toggle buttons
- "Start Mission" CTA
- Encrypted-style trust indicators below

### Form Components

**Input Component:**
```typescript
interface InputProps {
  label: string;
  type: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  placeholder?: string;
}
```

**Select Component:**
```typescript
interface SelectProps {
  label: string;
  options: Array<{ value: string; label: string }>;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
}
```

**Validation:**
- Email: RFC 5322 format validation
- Phone: Format (XXX) XXX-XXXX or XXX-XXX-XXXX
- Required fields: Non-empty validation
- Year: Range 1900 - current year + 1
- Price/Mileage: Positive numbers only

## Data Models

### Static Data Structure

**Bikes Data (bikes.ts):**
```typescript
const bikes: Bike[] = [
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
  // ... more bikes
];
```

**Services Data (services.ts):**
```typescript
const services: Service[] = [
  {
    id: 'service-001',
    name: 'Pre-Purchase Inspection',
    description: 'Complete 50-point tactical inspection before you commit.',
    icon: 'inspection',
    comingSoon: false
  },
  // ... more services
];
```

**Testimonials Data (testimonials.ts):**
```typescript
const testimonials: Testimonial[] = [
  {
    id: 'test-001',
    name: 'Agent M. Chen',
    city: 'San Francisco',
    quote: 'Mission accomplished. Found the perfect touring bike in 48 hours.',
    rating: 5
  },
  // ... more testimonials
];
```

### State Management

**Application State:**
- Current page route (managed by React Router)
- Bike filters (local state in BuyBikes page)
- Form data (local state in respective form pages)
- Mobile menu open/closed (local state in Navigation)

**No global state management library needed** - component-local state and props are sufficient for this application's complexity.

## Design System Implementation

### Color Palette

```css
:root {
  /* Backgrounds */
  --bg-primary: #05070B;
  --bg-panel: #0B1120;
  --bg-panel-alt: #111827;
  
  /* Accents */
  --accent-primary: #EF4444;
  --accent-secondary: #FBBF24;
  
  /* Text */
  --text-primary: #F9FAFB;
  --text-muted: #9CA3AF;
  
  /* Borders & Effects */
  --border-glow: rgba(239, 68, 68, 0.3);
  --shadow-glow: 0 0 20px rgba(239, 68, 68, 0.2);
}
```

### Typography

```css
/* Headings - Tech/Sci-fi */
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;700;900&display=swap');

/* Body - Clean Modern */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

h1, h2, h3, h4, h5, h6 {
  font-family: 'Orbitron', sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

body, p, span, input, button {
  font-family: 'Inter', sans-serif;
}

/* Mission Labels */
.mission-label {
  font-family: 'Orbitron', sans-serif;
  text-transform: uppercase;
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  color: var(--accent-secondary);
}
```

### Spacing Scale

```css
/* Tailwind-compatible spacing */
--spacing-xs: 0.25rem;   /* 4px */
--spacing-sm: 0.5rem;    /* 8px */
--spacing-md: 1rem;      /* 16px */
--spacing-lg: 1.5rem;    /* 24px */
--spacing-xl: 2rem;      /* 32px */
--spacing-2xl: 3rem;     /* 48px */
--spacing-3xl: 4rem;     /* 64px */
```

### Responsive Breakpoints

```css
/* Mobile First Approach */
--breakpoint-sm: 640px;   /* Small tablets */
--breakpoint-md: 768px;   /* Tablets */
--breakpoint-lg: 1024px;  /* Desktops */
--breakpoint-xl: 1280px;  /* Large desktops */
```

### Animation System

**Pulse Animation (Mission Status):**
```css
@keyframes pulse-dot {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(1.2);
  }
}

.pulse-dot {
  animation: pulse-dot 2s ease-in-out infinite;
}
```

**Glow Hover Effect:**
```css
.card-hover {
  transition: all 0.3s ease;
  box-shadow: 0 0 0 rgba(239, 68, 68, 0);
}

.card-hover:hover {
  box-shadow: 0 0 20px rgba(239, 68, 68, 0.3);
  transform: translateY(-2px);
}
```

**Button Pulse:**
```css
@keyframes button-pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(239, 68, 68, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(239, 68, 68, 0);
  }
}

.button-primary:hover {
  animation: button-pulse 1.5s infinite;
}
```

**Scanning Line Effect (Hero):**
```css
@keyframes scan-line {
  0% {
    transform: translateY(-100%);
  }
  100% {
    transform: translateY(100vh);
  }
}

.scan-line {
  animation: scan-line 8s linear infinite;
  background: linear-gradient(
    to bottom,
    transparent,
    rgba(239, 68, 68, 0.1),
    transparent
  );
}
```

**Scroll Fade-In:**
```css
.fade-in-on-scroll {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.fade-in-on-scroll.visible {
  opacity: 1;
  transform: translateY(0);
}
```

## Page-Specific Designs

### Home Page

**Hero Section:**
- Full viewport height
- Animated grid background overlay
- Scanning line effect
- Centered content with headline, subheadline, and CTAs
- Mission Console card positioned prominently

**Why LNA Bike Section:**
- 2x2 grid on desktop, stacked on mobile
- Four advantage cards with icons
- Minimal copy, tactical styling

**Featured Bikes Section:**
- Horizontal scrollable carousel on mobile
- 3-column grid on desktop
- 3-4 featured bikes displayed
- "View Full Inventory" CTA at bottom

**How It Works Section:**
- Two-column layout (Buy | Sell)
- Flowchart-style steps with connecting lines
- Icons for each step
- Clear, concise copy

### Buy Bikes Page

**Layout:**
- Sidebar filters (desktop) or collapsible filters (mobile)
- Main content area with bike grid
- 1 column (mobile), 2 columns (tablet), 3 columns (desktop)
- Pagination or infinite scroll for large inventories

**Filter Panel:**
- Sticky positioning on desktop
- Collapsible accordion sections
- Active filter count badge
- Clear all filters button

### Bike Detail Page

**Layout:**
- Two-column layout on desktop
- Left: Image gallery (main image + thumbnails)
- Right: Bike info, specs, price, CTAs
- Stacked on mobile

**Image Gallery:**
- Large main image
- Thumbnail strip below
- Click to change main image
- Lightbox on main image click (optional)

**Specs Table:**
- Two-column table layout
- Label | Value pairs
- Tactical styling with borders

**Inspection Status:**
- Card with completion status
- Rating display
- Inspector notes
- Date completed

### Sell Your Bike Page

**Layout:**
- Centered form container (max-width 600px)
- Mission briefing header
- Form sections with clear labels
- Reassurance copy at bottom

**Form Sections:**
1. Contact Information (name, email, phone)
2. Bike Details (make, model, year, mileage)
3. Condition (dropdown)
4. Photos (file upload with preview)
5. Additional Notes (textarea)

**Validation:**
- Real-time validation on blur
- Error messages below fields
- Disabled submit until valid
- Success message on submission

### Mission Garage Page

**Layout:**
- Grid of service cards
- 1 column (mobile), 2 columns (tablet), 3 columns (desktop)
- "Coming Soon" badge overlay for future services

**Service Card:**
- Icon at top
- Service name
- Description
- Optional "Learn More" link

### About Page

**Sections:**
1. Mission Statement (hero-style intro)
2. Trust & Inspection Philosophy (text + image)
3. Timeline (vertical on mobile, horizontal on desktop)
4. Field Reports (testimonials grid)

**Timeline:**
- Milestone markers
- Year labels
- Brief descriptions
- Connecting line between milestones

### Contact Page

**Layout:**
- Two-column on desktop (form | contact info)
- Stacked on mobile
- "Command Center" themed header

**Contact Info Card:**
- Email with icon
- Phone with icon
- Location with icon
- Styled as tactical panel

## Error Handling

### Form Validation Errors

**Display Strategy:**
- Inline error messages below fields
- Red accent color for error state
- Icon indicator for error
- Clear, actionable error text

**Common Validations:**
```typescript
const validateEmail = (email: string): string | null => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) return 'Email is required';
  if (!emailRegex.test(email)) return 'Invalid email format';
  return null;
};

const validatePhone = (phone: string): string | null => {
  const phoneRegex = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;
  if (!phone) return 'Phone is required';
  if (!phoneRegex.test(phone)) return 'Invalid phone format';
  return null;
};

const validateRequired = (value: string, fieldName: string): string | null => {
  if (!value || value.trim() === '') {
    return `${fieldName} is required`;
  }
  return null;
};

const validateYear = (year: number): string | null => {
  const currentYear = new Date().getFullYear();
  if (year < 1900 || year > currentYear + 1) {
    return `Year must be between 1900 and ${currentYear + 1}`;
  }
  return null;
};

const validatePositiveNumber = (value: number, fieldName: string): string | null => {
  if (value <= 0) {
    return `${fieldName} must be a positive number`;
  }
  return null;
};
```

### Navigation Errors

**404 Page Not Found:**
- Custom 404 page with tactical styling
- "Mission Failed" headline
- "Target not found" message
- Navigation back to home
- Search functionality

### Image Loading Errors

**Fallback Strategy:**
- Placeholder image with bike icon
- Retry mechanism (3 attempts)
- Error state display if all attempts fail
- Graceful degradation

### Filter/Search No Results

**Empty State:**
- "No bikes match your mission parameters" message
- Suggestion to adjust filters
- "Reset Filters" button
- Link to view all bikes

## Testing Strategy

The LNA Bike website will be tested using a dual approach: property-based testing for universal correctness properties and unit testing for specific examples and edge cases.

### Property-Based Testing

We will use **fast-check** (for TypeScript/JavaScript) to implement property-based tests. Each test will run a minimum of 100 iterations to ensure comprehensive coverage across randomized inputs.

### Unit Testing

We will use **Vitest** as the test runner with **React Testing Library** for component testing. Unit tests will focus on:
- Specific user interaction examples
- Edge cases (empty states, boundary values)
- Error conditions and validation
- Integration between components

### Test Organization

```
src/
├── components/
│   ├── Button.test.tsx
│   ├── Card.test.tsx
│   ├── BikeCard.test.tsx
│   └── ...
├── pages/
│   ├── Home.test.tsx
│   ├── BuyBikes.test.tsx
│   └── ...
└── utils/
    ├── validation.test.ts
    └── ...
```

### Testing Configuration

```typescript
// vitest.config.ts
export default {
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
};
```

Each property-based test will be tagged with a comment referencing the design property:
```typescript
// Feature: lna-bike-website, Property 1: Email validation rejects invalid formats
```


## Correctness Properties

A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.

The following properties define the correctness criteria for the LNA Bike website. Each property is universally quantified and will be validated through property-based testing.

### Property 1: Navigation Consistency Across Pages

*For any* page in the application, the navigation bar should be present, contain all required links (Home, Buy a Bike, Sell Your Bike, Mission Garage, About, Contact), display the LNA BIKE logo, and maintain sticky positioning during scroll.

**Validates: Requirements 1.1, 1.2, 1.3, 1.6**

### Property 2: Navigation Link Routing

*For any* navigation link clicked, the system should navigate to the corresponding correct page route.

**Validates: Requirements 1.4**

### Property 3: Bike Filter Correctness

*For any* combination of filters applied (category, price range, year, condition), all displayed bikes should match the selected filter criteria, and no bikes matching the criteria should be excluded.

**Validates: Requirements 3.5**

### Property 4: Bike Card Navigation

*For any* bike card clicked in the marketplace, the system should navigate to that specific bike's detail page with the correct bike ID in the route.

**Validates: Requirements 3.6**

### Property 5: Bike Card Completeness

*For any* bike in the system, its card representation should display all required fields: name, tags (category, condition, year, mileage), price, and status.

**Validates: Requirements 3.7**

### Property 6: Bike Detail Page Completeness

*For any* bike detail page rendered, it should display all required elements: photo gallery, complete specifications (make, model, year, condition, mileage, frame size, frame material, gears, brake type, weight, color), inspection status, price, and tags.

**Validates: Requirements 4.1, 4.2, 4.3, 4.4, 4.5**

### Property 7: Form Validation Prevents Invalid Submission

*For any* form (Sell Bike or Contact) with one or more missing required fields, submission should be prevented and error messages should be displayed for each missing field.

**Validates: Requirements 5.8**

### Property 8: Valid Form Submission Confirmation

*For any* form (Sell Bike or Contact) submitted with all valid data, the system should display a confirmation message indicating successful submission.

**Validates: Requirements 5.6, 8.7**

### Property 9: Service Card Completeness

*For any* service in the system, its card representation should display all required fields: name, description, and icon. If the service has comingSoon flag set to true, it should display a "COMING SOON" label.

**Validates: Requirements 6.5, 6.6**

### Property 10: Testimonial Card Completeness

*For any* testimonial in the system, its card representation should display all required fields: customer name, city, quote, and star rating.

**Validates: Requirements 7.4, 7.5**

### Property 11: Responsive Layout Adaptation

*For any* viewport width (mobile: 320-767px, tablet: 768-1023px, desktop: 1024px+), the system should render properly with appropriate layout adjustments, including navigation adaptation and grid column count changes.

**Validates: Requirements 9.1, 9.2, 9.3, 9.4, 9.5, 9.6**

### Property 12: Mission Label Text Transformation

*For any* element with the mission-label class or section title, the text should be displayed in uppercase.

**Validates: Requirements 10.8**

### Property 13: Card Hover Glow Effect

*For any* hoverable card component, when hovered, it should apply a glow effect (box-shadow with red accent color).

**Validates: Requirements 11.1**

### Property 14: Button Hover Pulse Animation

*For any* button component, when hovered, it should trigger a pulse animation.

**Validates: Requirements 11.2**

### Property 15: Page Navigation Transitions

*For any* page navigation action, the system should apply a smooth transition effect between pages.

**Validates: Requirements 11.3**

### Property 16: Scroll Animation Triggers

*For any* element with scroll-triggered animation, when it enters the viewport during scrolling, the animation should be triggered (fade-in and translate-up effect).

**Validates: Requirements 11.4**

### Property 17: No Lorem Ipsum Content

*For any* text content in the application, it should not contain lorem ipsum placeholder text (checking for common lorem ipsum patterns like "lorem", "ipsum", "dolor sit amet").

**Validates: Requirements 12.2**

### Property 18: Email Validation Format

*For any* email input field, when a user enters an invalid email format (missing @, missing domain, invalid characters), the validation should reject it and display an appropriate error message.

**Validates: Requirements 5.2, 8.2** (implicit validation requirement)

### Property 19: Phone Validation Format

*For any* phone input field, when a user enters an invalid phone format (not matching (XXX) XXX-XXXX or XXX-XXX-XXXX patterns), the validation should reject it and display an appropriate error message.

**Validates: Requirements 5.2, 8.2** (implicit validation requirement)

### Property 20: Year Validation Range

*For any* year input field, when a user enters a year outside the valid range (1900 to current year + 1), the validation should reject it and display an appropriate error message.

**Validates: Requirements 5.3** (implicit validation requirement)
