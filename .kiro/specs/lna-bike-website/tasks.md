# Implementation Plan: LNA Bike Website

## Overview

This implementation plan breaks down the LNA Bike website into discrete, incremental tasks. The approach follows a component-first strategy, building reusable UI elements before assembling them into pages. Each task builds on previous work, ensuring continuous integration and validation.

## Tasks

- [x] 1. Project Setup and Configuration
  - Initialize React + TypeScript project with Vite
  - Configure Tailwind CSS with custom tactical theme
  - Set up React Router for multi-page navigation
  - Install testing dependencies (Vitest, React Testing Library, fast-check)
  - Create project directory structure
  - Configure fonts (Orbitron for headings, Inter for body)
  - _Requirements: 10.1-10.8_

- [x] 2. Core Type Definitions and Data Models
  - [x] 2.1 Create TypeScript interfaces for Bike, BikeSpecs, InspectionStatus, BikeFilters
    - Define all type interfaces in `src/types/index.ts`
    - Include Service, Testimonial, and Form types
    - _Requirements: All (foundational)_
  
  - [x] 2.2 Create static data files with sample bikes, services, and testimonials
    - Create `src/data/bikes.ts` with 8-10 sample bikes across categories
    - Create `src/data/services.ts` with service offerings
    - Create `src/data/testimonials.ts` with 4-6 testimonials
    - Use mission-themed copy, no lorem ipsum
    - _Requirements: 12.1, 12.2_

- [x] 3. Design System Foundation
  - [x] 3.1 Create global CSS with color palette and typography
    - Define CSS custom properties for colors in `src/styles/globals.css`
    - Import and configure Google Fonts (Orbitron, Inter)
    - Set up base typography styles
    - _Requirements: 10.1-10.7_
  
  - [x] 3.2 Create animation CSS for tactical effects
    - Implement pulse-dot animation for mission status
    - Implement button-pulse animation
    - Implement scan-line animation for hero
    - Implement card-hover glow effect
    - Implement fade-in-on-scroll animation
    - _Requirements: 11.1-11.6_

- [x] 4. Core UI Components
  - [x] 4.1 Implement Button component with variants
    - Create `src/components/ui/Button.tsx`
    - Support primary, secondary, and ghost variants
    - Support sm, md, lg sizes
    - Include hover pulse animation
    - _Requirements: 11.2_
  
  - [ ]* 4.2 Write property test for Button hover animation
    - **Property 14: Button Hover Pulse Animation**
    - **Validates: Requirements 11.2**
  
  - [x] 4.3 Implement Card component with tactical styling
    - Create `src/components/ui/Card.tsx`
    - Support default, dossier, and classified variants
    - Include hover glow effect when hoverable
    - _Requirements: 11.1_
  
  - [ ]* 4.4 Write property test for Card hover glow effect
    - **Property 13: Card Hover Glow Effect**
    - **Validates: Requirements 11.1**
  
  - [x] 4.5 Implement Input component with validation styling
    - Create `src/components/ui/Input.tsx`
    - Support error state display
    - Include label and placeholder support
    - _Requirements: 5.2, 8.2_
  
  - [x] 4.6 Implement Select component
    - Create `src/components/ui/Select.tsx`
    - Support dropdown options
    - Include error state display
    - _Requirements: 5.4_
  
  - [x] 4.7 Implement Badge component for tags
    - Create `src/components/ui/Badge.tsx`
    - Support different color variants
    - _Requirements: 3.7, 4.5_

- [-] 5. Form Validation Utilities
  - [x] 5.1 Create validation functions
    - Create `src/utils/validation.ts`
    - Implement validateEmail, validatePhone, validateRequired, validateYear, validatePositiveNumber
    - _Requirements: 5.2, 5.3, 8.2_
  
  - [x] 5.2 Write property test for email validation

    - **Property 18: Email Validation Format**
    - **Validates: Requirements 5.2, 8.2**
  
  - [x] 5.3 Write property test for phone validation

    - **Property 19: Phone Validation Format**
    - **Validates: Requirements 5.2, 8.2**
  
  - [x] 5.4 Write property test for year validation

    - **Property 20: Year Validation Range**
    - **Validates: Requirements 5.3**
  
  - [x] 5.5 Write unit tests for validation edge cases

    - Test empty strings, whitespace, boundary values
    - Test special characters in email/phone

- [x] 6. Layout Components
  - [x] 6.1 Implement Navigation component
    - Create `src/components/layout/Navigation.tsx`
    - Include logo, navigation links, mission status indicator
    - Implement sticky positioning
    - Add responsive mobile menu (hamburger)
    - _Requirements: 1.1-1.6_
  
  - [x] 6.2 Write property test for navigation consistency

    - **Property 1: Navigation Consistency Across Pages**
    - **Validates: Requirements 1.1, 1.2, 1.3, 1.6**
  
  - [x] 6.3 Implement MissionStatus component
    - Create `src/components/shared/MissionStatus.tsx`
    - Display "MISSION STATUS: ONLINE" with pulsing dot
    - _Requirements: 1.5_
  
  - [x] 6.4 Implement PageLayout component
    - Create `src/components/layout/PageLayout.tsx`
    - Wrap pages with consistent layout structure
    - Include scroll-to-top functionality
    - _Requirements: 1.1_
  
  - [x] 6.5 Implement Footer component
    - Create `src/components/layout/Footer.tsx`
    - Include basic footer content with tactical styling
    - _Requirements: General UI_

- [x] 7. Checkpoint - Core Components Complete
  - Ensure all core UI and layout components render correctly
  - Verify design system colors and typography are applied
  - Run all tests to ensure they pass
  - Ask the user if questions arise

- [x] 8. Bike-Related Components
  - [x] 8.1 Implement BikeCard component
    - Create `src/components/bikes/BikeCard.tsx`
    - Display bike image, name, tags, price, status
    - Include click handler for navigation
    - _Requirements: 3.7_
  
  - [ ]* 8.2 Write property test for bike card completeness
    - **Property 5: Bike Card Completeness**
    - **Validates: Requirements 3.7**
  
  - [x] 8.3 Implement BikeGrid component
    - Create `src/components/bikes/BikeGrid.tsx`
    - Responsive grid layout (1/2/3 columns)
    - Handle empty state
    - _Requirements: 3.1, 9.6_
  
  - [x] 8.4 Implement BikeFilters component
    - Create `src/components/bikes/BikeFilters.tsx`
    - Category checkboxes, price/year range sliders, condition filters
    - Reset filters button
    - _Requirements: 3.2-3.4_
  
  - [x] 8.5 Implement BikeGallery component
    - Create `src/components/bikes/BikeGallery.tsx`
    - Main image display with thumbnail strip
    - Click to change main image
    - _Requirements: 4.1_

- [x] 9. Home Page Components
  - [x] 9.1 Implement HeroSection component
    - Create `src/components/home/HeroSection.tsx`
    - Include headline, subheadline, CTAs
    - Add animated grid background and scanning line effect
    - _Requirements: 2.1, 2.2, 11.6_
  
  - [x] 9.2 Implement MissionConsole component
    - Create `src/components/home/MissionConsole.tsx`
    - City selector and bike type toggles
    - Start Mission button
    - Trust indicators text
    - _Requirements: 2.3_
  
  - [x] 9.3 Implement WhyLNASection component
    - Create `src/components/home/WhyLNASection.tsx`
    - Four advantage cards in grid layout
    - _Requirements: 2.4_
  
  - [x] 9.4 Implement FeaturedBikes component
    - Create `src/components/home/FeaturedBikes.tsx`
    - Display 3-4 featured bikes using BikeCard
    - "View Full Inventory" CTA
    - _Requirements: 2.5_
  
  - [x] 9.5 Implement HowItWorks component
    - Create `src/components/home/HowItWorks.tsx`
    - Two-column timeline (Buy | Sell)
    - Flowchart-style steps
    - _Requirements: 2.6_

- [x] 10. Shared Components
  - [x] 10.1 Implement ServiceCard component
    - Create `src/components/shared/ServiceCard.tsx`
    - Display service name, description, icon
    - Show "COMING SOON" badge if applicable
    - _Requirements: 6.1-6.6_
  
  - [ ]* 10.2 Write property test for service card completeness
    - **Property 9: Service Card Completeness**
    - **Validates: Requirements 6.5, 6.6**
  
  - [x] 10.3 Implement TestimonialCard component
    - Create `src/components/shared/TestimonialCard.tsx`
    - Display name, city, quote, star rating
    - Declassified log styling
    - _Requirements: 7.4, 7.5_
  
  - [ ]* 10.4 Write property test for testimonial card completeness
    - **Property 10: Testimonial Card Completeness**
    - **Validates: Requirements 7.4, 7.5**

- [x] 11. Checkpoint - All Components Complete
  - Ensure all components render correctly in isolation
  - Verify responsive behavior at different breakpoints
  - Run all tests to ensure they pass
  - Ask the user if questions arise

- [x] 12. Home Page Implementation
  - [x] 12.1 Create Home page component
    - Create `src/pages/Home.tsx`
    - Assemble all home page sections
    - Wire up navigation CTAs
    - _Requirements: 2.1-2.8_
  
  - [ ]* 12.2 Write unit tests for Home page navigation
    - Test "Browse Bikes" button navigates to /buy
    - Test "Sell My Bike" button navigates to /sell
    - _Requirements: 2.7, 2.8_

- [-] 13. Buy Bikes Page Implementation
  - [x] 13.1 Create BuyBikes page component
    - Create `src/pages/BuyBikes.tsx`
    - Implement filter state management
    - Wire up BikeFilters and BikeGrid components
    - Implement filter logic
    - _Requirements: 3.1-3.7_
  
  - [x] 13.2 Write property test for bike filter correctness

    - **Property 3: Bike Filter Correctness**
    - **Validates: Requirements 3.5**
  
  - [x] 13.3 Write property test for bike card navigation

    - **Property 4: Bike Card Navigation**
    - **Validates: Requirements 3.6**
  
  - [x] 13.4 Write unit tests for filter edge cases

    - Test empty results state
    - Test reset filters functionality
    - Test multiple filter combinations

- [-] 14. Bike Detail Page Implementation
  - [x] 14.1 Create BikeDetail page component
    - Create `src/pages/BikeDetail.tsx`
    - Use BikeGallery for images
    - Display specs table, inspection status, price, tags
    - Include "Contact LNA" and "Start Purchase" CTAs
    - Handle bike not found case
    - _Requirements: 4.1-4.8_
  
  - [x] 14.2 Write property test for bike detail page completeness

    - **Property 6: Bike Detail Page Completeness**
    - **Validates: Requirements 4.1, 4.2, 4.3, 4.4, 4.5**
  
  - [x] 14.3 Write unit tests for bike detail navigation

    - Test "Contact LNA" button navigates to /contact
    - Test 404 handling for invalid bike ID

- [-] 15. Sell Your Bike Page Implementation
  - [x] 15.1 Create SellBike page component
    - Create `src/pages/SellBike.tsx`
    - Implement form with all required fields
    - Implement form validation using validation utilities
    - Handle form submission with confirmation message
    - Display reassurance copy
    - _Requirements: 5.1-5.8_
  
  - [x] 15.2 Write property test for form validation

    - **Property 7: Form Validation Prevents Invalid Submission**
    - **Validates: Requirements 5.8**
  
  - [x] 15.3 Write property test for valid form submission

    - **Property 8: Valid Form Submission Confirmation**
    - **Validates: Requirements 5.6**
  
  - [x] 15.4 Write unit tests for form edge cases

    - Test image upload interface
    - Test form reset after submission
    - Test individual field validations

- [ ] 16. Mission Garage Page Implementation
  - [x] 16.1 Create MissionGarage page component
    - Create `src/pages/MissionGarage.tsx`
    - Display services using ServiceCard components
    - Implement responsive grid layout
    - _Requirements: 6.1-6.6_
  
  - [x] 16.2 Write unit tests for Mission Garage page

    - Test all service cards are rendered
    - Test "COMING SOON" labels appear correctly

- [x] 17. About Page Implementation
  - [x] 17.1 Create About page component
    - Create `src/pages/About.tsx`
    - Display mission statement and philosophy sections
    - Implement timeline component
    - Display testimonials using TestimonialCard components
    - _Requirements: 7.1-7.5_
  
  - [x] 17.2 Write unit tests for About page

    - Test mission statement is displayed
    - Test timeline is rendered
    - Test testimonials are displayed

- [-] 18. Contact Page Implementation
  - [x] 18.1 Create Contact page component
    - Create `src/pages/Contact.tsx`
    - Implement contact form with validation
    - Display company contact information
    - Handle form submission with confirmation
    - _Requirements: 8.1-8.7_
  
  - [x] 18.2 Write property test for contact form submission

    - **Property 8: Valid Form Submission Confirmation**
    - **Validates: Requirements 8.7**
  
  - [x] 18.3 Write unit tests for Contact page

    - Test company info is displayed
    - Test form validation errors

- [x] 19. Checkpoint - All Pages Complete
  - Ensure all pages render correctly
  - Verify navigation between pages works
  - Run all tests to ensure they pass
  - Ask the user if questions arise

- [-] 20. Routing and Navigation Integration
  - [x] 20.1 Set up React Router configuration
    - Create `src/App.tsx` with route definitions
    - Configure routes for all pages
    - Implement page transitions
    - _Requirements: 1.4, 11.3_
  
  - [x] 20.2 Write property test for navigation link routing

    - **Property 2: Navigation Link Routing**
    - **Validates: Requirements 1.4**
  

  - [x] 20.3 Write property test for page navigation transitions

    - **Property 15: Page Navigation Transitions**
    - **Validates: Requirements 11.3**

- [x] 21. Responsive Design Implementation
  - [x] 21.1 Implement responsive breakpoints across all components
    - Verify mobile (320-767px) layouts
    - Verify tablet (768-1023px) layouts
    - Verify desktop (1024px+) layouts
    - Ensure navigation adapts to mobile
    - Ensure grids adjust column counts
    - _Requirements: 9.1-9.6_
  
  - [x] 21.2 Write property test for responsive layout adaptation

    - **Property 11: Responsive Layout Adaptation**
    - **Validates: Requirements 9.1, 9.2, 9.3, 9.4, 9.5, 9.6**
  
  - [x] 21.3 Write unit tests for responsive edge cases

    - Test mobile menu toggle
    - Test grid column changes at breakpoints

- [x] 22. Scroll Animations Implementation
  - [x] 22.1 Implement scroll-triggered animations
    - Create intersection observer hook for scroll detection
    - Apply fade-in animations to sections
    - _Requirements: 11.4_
  
  - [x] 22.2 Write property test for scroll animation triggers

    - **Property 16: Scroll Animation Triggers**
    - **Validates: Requirements 11.4**

- [x] 23. Content and Copy Validation
  - [x] 23.1 Review all content for mission-themed copy
    - Ensure no lorem ipsum text exists
    - Verify mission labels are uppercase
    - Verify trust indicators are present
    - _Requirements: 12.1-12.5_
  
  - [x] 23.2 Write property test for no lorem ipsum content

    - **Property 17: No Lorem Ipsum Content**
    - **Validates: Requirements 12.2**
  

  - [x] 23.3 Write property test for mission label text transformation

    - **Property 12: Mission Label Text Transformation**
    - **Validates: Requirements 10.8**

- [x] 24. Final Integration and Polish
  - [x] 24.1 Implement 404 Not Found page
    - Create custom 404 page with tactical styling
    - "Mission Failed" theme
    - Navigation back to home
  
  - [x] 24.2 Add loading states and error boundaries
    - Implement loading spinners for async operations
    - Add error boundaries for graceful error handling
  
  - [x] 24.3 Optimize images and assets
    - Compress images
    - Add image fallbacks
    - Implement lazy loading for images
  
  - [x] 24.4 Accessibility improvements
    - Add ARIA labels
    - Ensure keyboard navigation works
    - Verify color contrast ratios
    - Add focus indicators

- [x] 25. Final Checkpoint - Complete System Test
  - Run full test suite (unit + property tests)
  - Manual testing of all pages and interactions
  - Verify responsive behavior on actual devices
  - Ensure all requirements are met
  - Ask the user if questions arise

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties
- Unit tests validate specific examples and edge cases
- The implementation follows a component-first approach for maximum reusability
