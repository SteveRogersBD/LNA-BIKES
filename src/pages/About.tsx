import React from 'react';
import { PageLayout } from '../components/layout/PageLayout';
import { TestimonialCard } from '../components/shared/TestimonialCard';
import { testimonials } from '../data/testimonials';
import { useScrollAnimation } from '../hooks';

export const About: React.FC = () => {
  const missionRef = useScrollAnimation({ threshold: 0.2 });
  const trustRef = useScrollAnimation({ threshold: 0.2 });
  const timelineRef = useScrollAnimation({ threshold: 0.2 });
  const testimonialsRef = useScrollAnimation({ threshold: 0.2 });

  return (
    <PageLayout>
      <div className="min-h-screen bg-[var(--bg-primary)]">
        {/* Mission Statement Hero */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[var(--bg-panel)] to-[var(--bg-primary)]">
          <div 
            ref={missionRef.ref as React.RefObject<HTMLDivElement>}
            className={`max-w-4xl mx-auto text-center fade-in-on-scroll ${missionRef.isVisible ? 'visible' : ''}`}
          >
            <div className="inline-block mb-6">
              <span className="text-[var(--accent-secondary)] text-sm font-mono uppercase tracking-wider border border-[var(--accent-secondary)] px-4 py-2 rounded">
                CLASSIFIED: LEVEL 1
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-[var(--text-primary)] mb-6 mission-label">
              OUR MISSION
            </h1>
            <p className="text-xl md:text-2xl text-[var(--text-primary)] leading-relaxed mb-8">
              To revolutionize the bike marketplace through intelligence, transparency, and tactical precision.
            </p>
            <p className="text-lg text-[var(--text-muted)] leading-relaxed max-w-3xl mx-auto">
              LNA Bike was founded on a simple principle: buying and selling bikes should be as reliable as a well-executed mission. 
              No hidden defects, no surprises, no compromises. Just verified equipment, fair pricing, and field-tested expertise.
            </p>
          </div>
        </section>

        {/* Trust & Inspection Philosophy */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div 
            ref={trustRef.ref as React.RefObject<HTMLDivElement>}
            className={`max-w-6xl mx-auto fade-in-on-scroll ${trustRef.isVisible ? 'visible' : ''}`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Text Content */}
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-6 mission-label">
                  INTEL-VERIFIED TRUST
                </h2>
                <div className="space-y-4 text-[var(--text-muted)] leading-relaxed">
                  <p>
                    Every bike that enters our inventory undergoes a comprehensive 50-point tactical inspection. 
                    Our field agents are trained mechanics with years of experience identifying issues that others miss.
                  </p>
                  <p>
                    We document everything—from frame integrity to brake performance—and provide you with a complete 
                    dossier before you commit. No hidden damage, no undisclosed repairs, no mission failures.
                  </p>
                  <p>
                    When you buy from LNA Bike, you're not just getting a bike. You're getting peace of mind, 
                    backed by our inspection guarantee and field-tested expertise.
                  </p>
                </div>
                
                {/* Key Stats */}
                <div className="grid grid-cols-3 gap-4 mt-8">
                  <div className="bg-[var(--bg-panel)] border border-[var(--accent-primary)] rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-[var(--accent-primary)] mb-1">50+</div>
                    <div className="text-xs text-[var(--text-muted)] uppercase tracking-wide">Inspection Points</div>
                  </div>
                  <div className="bg-[var(--bg-panel)] border border-[var(--accent-secondary)] rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-[var(--accent-secondary)] mb-1">100%</div>
                    <div className="text-xs text-[var(--text-muted)] uppercase tracking-wide">Verified Bikes</div>
                  </div>
                  <div className="bg-[var(--bg-panel)] border border-[var(--accent-primary)] rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-[var(--accent-primary)] mb-1">24-48h</div>
                    <div className="text-xs text-[var(--text-muted)] uppercase tracking-wide">Response Time</div>
                  </div>
                </div>
              </div>

              {/* Visual Element */}
              <div className="bg-[var(--bg-panel)] border border-[var(--accent-secondary)] rounded-lg p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent-secondary)] opacity-5 rounded-full -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-[var(--accent-primary)] opacity-5 rounded-full -ml-12 -mb-12"></div>
                
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-[var(--text-primary)] mb-6 mission-label">
                    INSPECTION PROTOCOL
                  </h3>
                  <ul className="space-y-3">
                    {[
                      'Frame & Fork Integrity Analysis',
                      'Drivetrain Performance Assessment',
                      'Brake System Verification',
                      'Wheel & Tire Condition Check',
                      'Component Wear Evaluation',
                      'Safety Systems Validation'
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-[var(--accent-secondary)] mt-1">▸</span>
                        <span className="text-[var(--text-muted)]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[var(--bg-panel)]">
          <div 
            ref={timelineRef.ref as React.RefObject<HTMLDivElement>}
            className={`max-w-6xl mx-auto fade-in-on-scroll ${timelineRef.isVisible ? 'visible' : ''}`}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4 mission-label">
                MISSION TIMELINE
              </h2>
              <p className="text-[var(--text-muted)] text-lg">
                Key milestones in our tactical operations
              </p>
            </div>

            {/* Timeline - Horizontal on desktop, vertical on mobile */}
            <div className="relative">
              {/* Connecting line */}
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-primary)] opacity-30"></div>
              
              {/* Mobile connecting line */}
              <div className="md:hidden absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-primary)] opacity-30"></div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4">
                {[
                  {
                    year: '2020',
                    title: 'Mission Launch',
                    description: 'LNA Bike founded with a vision to bring military-grade precision to bike sales'
                  },
                  {
                    year: '2021',
                    title: 'Inspection Protocol',
                    description: 'Developed our proprietary 50-point tactical inspection system'
                  },
                  {
                    year: '2022',
                    title: 'Expansion',
                    description: 'Opened field operations in 5 major cities across the country'
                  },
                  {
                    year: '2023',
                    title: 'Mission Garage',
                    description: 'Launched comprehensive maintenance and customization services'
                  }
                ].map((milestone, index) => (
                  <div key={index} className="relative">
                    {/* Milestone marker */}
                    <div className="flex md:flex-col items-start md:items-center gap-4 md:gap-0">
                      <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 bg-[var(--bg-primary)] border-2 border-[var(--accent-secondary)] rounded-full flex items-center justify-center relative z-10 md:mb-4">
                        <span className="text-[var(--accent-secondary)] font-bold text-sm md:text-base">
                          {milestone.year}
                        </span>
                      </div>
                      
                      <div className="flex-1 md:text-center">
                        <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2 mission-label">
                          {milestone.title}
                        </h3>
                        <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Field Reports (Testimonials) */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div 
            ref={testimonialsRef.ref as React.RefObject<HTMLDivElement>}
            className={`max-w-7xl mx-auto fade-in-on-scroll ${testimonialsRef.isVisible ? 'visible' : ''}`}
          >
            <div className="text-center mb-12">
              <div className="inline-block mb-4">
                <span className="text-[var(--accent-secondary)] text-sm font-mono uppercase tracking-wider border border-[var(--accent-secondary)] px-4 py-2 rounded">
                  DECLASSIFIED REPORTS
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4 mission-label">
                FIELD REPORTS
              </h2>
              <p className="text-[var(--text-muted)] text-lg max-w-2xl mx-auto">
                Mission debriefs from verified field agents who've completed successful operations with LNA Bike
              </p>
            </div>

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-t from-[var(--bg-panel)] to-[var(--bg-primary)]">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-6 mission-label">
              READY TO START YOUR MISSION?
            </h2>
            <p className="text-lg text-[var(--text-muted)] mb-8 max-w-2xl mx-auto">
              Join the ranks of satisfied field agents who trust LNA Bike for their tactical cycling operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/buy"
                className="inline-block bg-[var(--accent-primary)] text-white px-8 py-4 rounded-lg font-semibold uppercase tracking-wide hover:shadow-[0_0_20px_rgba(239,68,68,0.3)] transition-all duration-300"
              >
                Browse Bikes
              </a>
              <a
                href="/contact"
                className="inline-block bg-transparent border-2 border-[var(--accent-secondary)] text-[var(--accent-secondary)] px-8 py-4 rounded-lg font-semibold uppercase tracking-wide hover:bg-[var(--accent-secondary)] hover:text-[var(--bg-primary)] transition-all duration-300"
              >
                Contact Command
              </a>
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
};
