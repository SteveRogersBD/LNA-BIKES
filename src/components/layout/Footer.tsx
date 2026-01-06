import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--bg-panel)] border-t border-[var(--border-glow)] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-xl font-bold text-[var(--accent-primary)] mb-3">
              LNA BIKE
            </h3>
            <p className="text-[var(--text-muted)] text-sm">
              Elite bike marketplace with mission-grade inspection and secure transactions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mission-label mb-3">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/buy"
                  className="text-[var(--text-muted)] hover:text-[var(--accent-primary)] text-sm transition-colors"
                >
                  Buy a Bike
                </Link>
              </li>
              <li>
                <Link
                  to="/sell"
                  className="text-[var(--text-muted)] hover:text-[var(--accent-primary)] text-sm transition-colors"
                >
                  Sell Your Bike
                </Link>
              </li>
              <li>
                <Link
                  to="/mission-garage"
                  className="text-[var(--text-muted)] hover:text-[var(--accent-primary)] text-sm transition-colors"
                >
                  Mission Garage
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[var(--text-muted)] hover:text-[var(--accent-primary)] text-sm transition-colors"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mission-label mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-[var(--text-muted)]">
              <li>Email: command@lnabike.com</li>
              <li>Phone: (555) 123-4567</li>
              <li>Location: San Francisco, CA</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-[var(--border-glow)]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[var(--text-muted)] text-sm">
              © {currentYear} LNA Bike. All rights reserved.
            </p>
            <p className="mission-label text-xs">
              MISSION STATUS: OPERATIONAL
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
