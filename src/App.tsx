import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Home, BuyBikes, BikeDetail, SellBike, MissionGarage, About, Contact } from './pages';
import NotFound from './pages/NotFound';
import { PageLayout } from './components/layout/PageLayout';
import { ErrorBoundary } from './components/ErrorBoundary';
import { useEffect, useState } from 'react';

// Animated Routes wrapper component for page transitions
function AnimatedRoutes() {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState('fadeIn');

  useEffect(() => {
    if (location !== displayLocation) {
      setTransitionStage('fadeOut');
    }
  }, [location, displayLocation]);

  return (
    <div
      className={`page-transition ${transitionStage}`}
      onAnimationEnd={() => {
        if (transitionStage === 'fadeOut') {
          setTransitionStage('fadeIn');
          setDisplayLocation(location);
        }
      }}
    >
      <Routes location={displayLocation}>
        <Route path="/" element={<Home />} />
        <Route path="/buy" element={<BuyBikes />} />
        <Route path="/bike/:id" element={<BikeDetail />} />
        <Route path="/sell" element={<SellBike />} />
        <Route path="/garage" element={<MissionGarage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <PageLayout>
          <AnimatedRoutes />
        </PageLayout>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
