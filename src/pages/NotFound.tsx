import { Link } from 'react-router-dom';
import { Button } from '../components/ui';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-primary flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        {/* Mission Failed Header */}
        <div className="mb-8">
          <div className="inline-block px-4 py-2 bg-panel border border-accent-primary/30 rounded mb-4">
            <span className="mission-label text-accent-primary">MISSION STATUS: FAILED</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold text-accent-primary mb-4">404</h1>
          <h2 className="text-2xl md:text-4xl font-bold text-text-primary mb-4">
            TARGET NOT FOUND
          </h2>
          <p className="text-text-muted text-lg mb-8">
            The coordinates you're searching for don't exist in our database.
            <br />
            The mission objective may have been moved or deleted.
          </p>
        </div>

        {/* Tactical Grid Background Effect */}
        <div className="relative bg-panel border border-accent-primary/20 rounded-lg p-8 mb-8">
          <div className="absolute inset-0 opacity-5">
            <div className="grid grid-cols-8 grid-rows-8 h-full w-full">
              {Array.from({ length: 64 }).map((_, i) => (
                <div key={i} className="border border-accent-primary/50" />
              ))}
            </div>
          </div>
          
          <div className="relative z-10">
            <p className="text-text-muted mb-6">
              <span className="text-accent-secondary font-mono">[ERROR CODE: 404]</span>
              <br />
              Resource not located in mission database
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/">
                <Button variant="primary" size="lg">
                  RETURN TO BASE
                </Button>
              </Link>
              <Link to="/buy">
                <Button variant="secondary" size="lg">
                  BROWSE BIKES
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Additional Navigation Options */}
        <div className="text-text-muted text-sm">
          <p className="mb-4">ALTERNATIVE MISSION OBJECTIVES:</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/sell" className="hover:text-accent-primary transition-colors">
              Sell Your Bike
            </Link>
            <span className="text-text-muted/50">|</span>
            <Link to="/mission-garage" className="hover:text-accent-primary transition-colors">
              Mission Garage
            </Link>
            <span className="text-text-muted/50">|</span>
            <Link to="/about" className="hover:text-accent-primary transition-colors">
              About LNA
            </Link>
            <span className="text-text-muted/50">|</span>
            <Link to="/contact" className="hover:text-accent-primary transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
