import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  HeroSection,
  MissionConsole,
  WhyLNASection,
  FeaturedBikes,
  HowItWorks,
} from '../components/home';
import type { MissionParams } from '../components/home';
import { bikes } from '../data/bikes';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  const handleBrowseBikes = () => {
    navigate('/buy');
  };

  const handleSellBike = () => {
    navigate('/sell');
  };

  const handleStartMission = (params: MissionParams) => {
    // Navigate to buy page with query parameters for filtering
    navigate(`/buy?city=${params.city}&type=${params.bikeType}`);
  };

  const handleBikeClick = (bikeId: string) => {
    navigate(`/bike/${bikeId}`);
  };

  const handleViewInventory = () => {
    navigate('/buy');
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection
        onBrowseBikes={handleBrowseBikes}
        onSellBike={handleSellBike}
      />

      {/* Mission Console */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <MissionConsole onStartMission={handleStartMission} />
      </section>

      {/* Why LNA Bike Section */}
      <WhyLNASection />

      {/* Featured Bikes Section */}
      <FeaturedBikes
        bikes={bikes}
        onBikeClick={handleBikeClick}
        onViewInventory={handleViewInventory}
      />

      {/* How It Works Section */}
      <HowItWorks />
    </div>
  );
};
