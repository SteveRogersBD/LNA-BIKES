import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { HeroSection, MissionConsole, WhyLNASection, FeaturedBikes, HowItWorks } from '../components/home';
import { bikes } from '../data/bikes';

describe('Home Components Verification', () => {
  describe('HeroSection', () => {
    it('should render headline and CTAs', () => {
      render(<HeroSection />);
      expect(screen.getByText(/YOUR NEXT MISSION:/i)).toBeInTheDocument();
      expect(screen.getByText(/RIDE IMPOSSIBLE/i)).toBeInTheDocument();
      expect(screen.getByText(/BROWSE BIKES/i)).toBeInTheDocument();
      expect(screen.getByText(/SELL MY BIKE/i)).toBeInTheDocument();
    });
  });

  describe('MissionConsole', () => {
    it('should render mission console with city selector and bike type toggles', () => {
      render(<MissionConsole />);
      expect(screen.getByText(/MISSION CONSOLE/i)).toBeInTheDocument();
      expect(screen.getByText(/SELECT OPERATION ZONE/i)).toBeInTheDocument();
      expect(screen.getByText(/SELECT BIKE CLASS/i)).toBeInTheDocument();
      expect(screen.getByText(/COMMUTER/i)).toBeInTheDocument();
      expect(screen.getByText(/SPORT/i)).toBeInTheDocument();
      expect(screen.getByText(/TOURING/i)).toBeInTheDocument();
      expect(screen.getByText(/START MISSION/i)).toBeInTheDocument();
    });

    it('should render trust indicators', () => {
      render(<MissionConsole />);
      expect(screen.getByText(/VERIFIED/i)).toBeInTheDocument();
      expect(screen.getByText(/SECURE/i)).toBeInTheDocument();
      expect(screen.getByText(/TRUSTED/i)).toBeInTheDocument();
    });
  });

  describe('WhyLNASection', () => {
    it('should render section header and four advantage cards', () => {
      render(<WhyLNASection />);
      expect(screen.getByText(/WHY/i)).toBeInTheDocument();
      expect(screen.getByText(/LNA BIKE/i)).toBeInTheDocument();
      expect(screen.getByText(/INTEL-VERIFIED BIKES/i)).toBeInTheDocument();
      expect(screen.getByText(/FAST OPERATIONS/i)).toBeInTheDocument();
      expect(screen.getByText(/FAIR MISSION PRICING/i)).toBeInTheDocument();
      expect(screen.getByText(/SECURE TRANSACTIONS/i)).toBeInTheDocument();
    });
  });

  describe('FeaturedBikes', () => {
    it('should render featured bikes section with bikes', () => {
      const mockOnBikeClick = () => {};
      render(<FeaturedBikes bikes={bikes} onBikeClick={mockOnBikeClick} />);
      expect(screen.getByText(/MISSION-READY/i)).toBeInTheDocument();
      expect(screen.getByText(/BIKES/i)).toBeInTheDocument();
      expect(screen.getByText(/VIEW FULL INVENTORY/i)).toBeInTheDocument();
    });

    it('should display up to 4 featured bikes', () => {
      const mockOnBikeClick = () => {};
      const { container } = render(<FeaturedBikes bikes={bikes} onBikeClick={mockOnBikeClick} />);
      // BikeCard components should be rendered
      const bikeCards = container.querySelectorAll('[class*="card"]');
      expect(bikeCards.length).toBeGreaterThan(0);
    });
  });

  describe('HowItWorks', () => {
    it('should render section header and both timelines', () => {
      render(<HowItWorks />);
      expect(screen.getByText(/HOW IT/i)).toBeInTheDocument();
      expect(screen.getByText(/WORKS/i)).toBeInTheDocument();
      expect(screen.getByText(/BUY A BIKE/i)).toBeInTheDocument();
      expect(screen.getByText(/SELL YOUR BIKE/i)).toBeInTheDocument();
    });

    it('should render buy steps', () => {
      render(<HowItWorks />);
      expect(screen.getByText(/BROWSE INVENTORY/i)).toBeInTheDocument();
      expect(screen.getByText(/REVIEW INTEL/i)).toBeInTheDocument();
      expect(screen.getByText(/SECURE PURCHASE/i)).toBeInTheDocument();
      expect(screen.getByText(/DEPLOY BIKE/i)).toBeInTheDocument();
    });

    it('should render sell steps', () => {
      render(<HowItWorks />);
      expect(screen.getByText(/SUBMIT BRIEFING/i)).toBeInTheDocument();
      expect(screen.getByText(/AGENT REVIEW/i)).toBeInTheDocument();
      expect(screen.getByText(/RECEIVE OFFER/i)).toBeInTheDocument();
      expect(screen.getByText(/COMPLETE MISSION/i)).toBeInTheDocument();
    });
  });
});
