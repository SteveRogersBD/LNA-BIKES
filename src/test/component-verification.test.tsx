import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';

// UI Components
import { Button, Card, Input, Select, Badge } from '../components/ui';

// Layout Components
import { Navigation } from '../components/layout/Navigation';
import { Footer } from '../components/layout/Footer';
import { PageLayout } from '../components/layout/PageLayout';

// Shared Components
import { MissionStatus } from '../components/shared/MissionStatus';

describe('Component Verification - All Core Components Render', () => {
  describe('UI Components', () => {
    it('Button component renders correctly', () => {
      render(<Button>Test Button</Button>);
      expect(screen.getByText('Test Button')).toBeInTheDocument();
    });

    it('Card component renders correctly', () => {
      render(<Card>Test Card Content</Card>);
      expect(screen.getByText('Test Card Content')).toBeInTheDocument();
    });

    it('Input component renders correctly', () => {
      render(<Input label="Test Input" value="" onChange={() => {}} />);
      expect(screen.getByLabelText('Test Input')).toBeInTheDocument();
    });

    it('Select component renders correctly', () => {
      const options = [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
      ];
      render(<Select label="Test Select" options={options} value="" onChange={() => {}} />);
      expect(screen.getByLabelText('Test Select')).toBeInTheDocument();
    });

    it('Badge component renders correctly', () => {
      render(<Badge>Test Badge</Badge>);
      expect(screen.getByText('Test Badge')).toBeInTheDocument();
    });
  });

  describe('Layout Components', () => {
    it('Navigation component renders correctly', () => {
      render(
        <BrowserRouter>
          <Navigation />
        </BrowserRouter>
      );
      expect(screen.getByText('LNA BIKE')).toBeInTheDocument();
      expect(screen.getByText('Home')).toBeInTheDocument();
      expect(screen.getByText('Buy a Bike')).toBeInTheDocument();
    });

    it('Footer component renders correctly', () => {
      render(
        <BrowserRouter>
          <Footer />
        </BrowserRouter>
      );
      expect(screen.getByText('LNA BIKE')).toBeInTheDocument();
      expect(screen.getByText(/Elite bike marketplace/i)).toBeInTheDocument();
    });

    it('PageLayout component renders correctly', () => {
      render(
        <BrowserRouter>
          <PageLayout>
            <div>Test Page Content</div>
          </PageLayout>
        </BrowserRouter>
      );
      expect(screen.getByText('Test Page Content')).toBeInTheDocument();
      // PageLayout includes Navigation and Footer, both contain "LNA BIKE"
      expect(screen.getAllByText('LNA BIKE').length).toBeGreaterThan(0);
    });
  });

  describe('Shared Components', () => {
    it('MissionStatus component renders correctly', () => {
      render(<MissionStatus />);
      expect(screen.getByText('MISSION STATUS:')).toBeInTheDocument();
      expect(screen.getByText('ONLINE')).toBeInTheDocument();
    });
  });
});

describe('Design System Verification', () => {
  it('Button variants apply correct classes', () => {
    const { rerender } = render(<Button variant="primary">Primary</Button>);
    expect(screen.getByText('Primary')).toHaveClass('bg-[var(--accent-primary)]');

    rerender(<Button variant="secondary">Secondary</Button>);
    expect(screen.getByText('Secondary')).toHaveClass('bg-[var(--accent-secondary)]');

    rerender(<Button variant="ghost">Ghost</Button>);
    expect(screen.getByText('Ghost')).toHaveClass('bg-transparent');
  });

  it('Card variants apply correct classes', () => {
    const { rerender } = render(<Card variant="default">Default</Card>);
    expect(screen.getByText('Default')).toHaveClass('bg-[var(--bg-panel)]');

    rerender(<Card variant="dossier">Dossier</Card>);
    expect(screen.getByText('Dossier')).toHaveClass('bg-[var(--bg-panel-alt)]');

    rerender(<Card variant="classified">Classified</Card>);
    expect(screen.getByText('Classified')).toHaveClass('bg-[var(--bg-panel)]');
  });

  it('Badge variants apply correct classes', () => {
    const { rerender } = render(<Badge variant="primary">Primary</Badge>);
    expect(screen.getByText('Primary')).toHaveClass('bg-[var(--accent-primary)]');

    rerender(<Badge variant="secondary">Secondary</Badge>);
    expect(screen.getByText('Secondary')).toHaveClass('bg-[var(--accent-secondary)]');
  });
});
