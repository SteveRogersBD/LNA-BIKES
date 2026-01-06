import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, act } from '@testing-library/react';
import * as fc from 'fast-check';
import { useScrollAnimation } from './useScrollAnimation';
import React from 'react';

// Feature: lna-bike-website, Property 16: Scroll Animation Triggers
// Validates: Requirements 11.4

describe('Scroll Animation Triggers (Property-Based Tests)', () => {
  let observerCallback: IntersectionObserverCallback;
  let observerInstance: {
    observe: ReturnType<typeof vi.fn>;
    unobserve: ReturnType<typeof vi.fn>;
    disconnect: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    // Mock IntersectionObserver with callback capture
    observerInstance = {
      observe: vi.fn(),
      unobserve: vi.fn(),
      disconnect: vi.fn(),
    };

    global.IntersectionObserver = class MockIntersectionObserver {
      constructor(callback: IntersectionObserverCallback) {
        observerCallback = callback;
        return observerInstance as any;
      }
    } as any;
  });

  it('should trigger animation (add visible class) when element enters viewport for any threshold value', () => {
    // Generator for threshold values (0 to 1)
    const thresholdGenerator = fc.double({ min: 0, max: 1 });

    // Generator for rootMargin values
    const rootMarginGenerator = fc.oneof(
      fc.constant('0px'),
      fc.constant('10px'),
      fc.constant('-10px'),
      fc.constant('50px'),
      fc.constant('-50px')
    );

    // Generator for triggerOnce boolean
    const triggerOnceGenerator = fc.boolean();

    fc.assert(
      fc.property(
        thresholdGenerator,
        rootMarginGenerator,
        triggerOnceGenerator,
        (threshold, rootMargin, triggerOnce) => {
          // Test component that uses the hook
          const TestComponent: React.FC = () => {
            const { ref, isVisible } = useScrollAnimation({
              threshold,
              rootMargin,
              triggerOnce,
            });

            return (
              <div
                ref={ref as React.RefObject<HTMLDivElement>}
                className={`fade-in-on-scroll ${isVisible ? 'visible' : ''}`}
                data-testid="animated-element"
              >
                Test Content
              </div>
            );
          };

          const { container, unmount } = render(<TestComponent />);
          const element = container.querySelector('[data-testid="animated-element"]') as HTMLElement;

          // Initially, element should not have 'visible' class
          expect(element.className).toContain('fade-in-on-scroll');
          expect(element.className).not.toContain('visible');

          // Simulate element entering viewport
          const mockEntry: IntersectionObserverEntry = {
            isIntersecting: true,
            target: element,
            boundingClientRect: {} as DOMRectReadOnly,
            intersectionRatio: threshold,
            intersectionRect: {} as DOMRectReadOnly,
            rootBounds: null,
            time: Date.now(),
          };

          // Trigger the observer callback wrapped in act
          act(() => {
            observerCallback([mockEntry], {} as IntersectionObserver);
          });

          // After entering viewport, element should have 'visible' class
          expect(element.className).toContain('visible');

          unmount();
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should apply fade-in and translate-up effect when visible class is added for any element', () => {
    // Generator for different element types
    const elementTypeGenerator = fc.constantFrom('div', 'section', 'article', 'aside', 'main');

    // Generator for threshold values
    const thresholdGenerator = fc.double({ min: 0, max: 1 });

    fc.assert(
      fc.property(
        elementTypeGenerator,
        thresholdGenerator,
        (elementType, threshold) => {
          // Test component with dynamic element type
          const TestComponent: React.FC = () => {
            const { ref, isVisible } = useScrollAnimation({ threshold });
            const Element = elementType as keyof JSX.IntrinsicElements;

            return (
              <Element
                ref={ref as any}
                className={`fade-in-on-scroll ${isVisible ? 'visible' : ''}`}
                data-testid="animated-element"
              >
                Test Content
              </Element>
            );
          };

          const { container, unmount } = render(<TestComponent />);
          const element = container.querySelector('[data-testid="animated-element"]') as HTMLElement;

          // Verify initial state - should have fade-in-on-scroll class
          expect(element.className).toContain('fade-in-on-scroll');

          // Simulate intersection
          const mockEntry: IntersectionObserverEntry = {
            isIntersecting: true,
            target: element,
            boundingClientRect: {} as DOMRectReadOnly,
            intersectionRatio: threshold,
            intersectionRect: {} as DOMRectReadOnly,
            rootBounds: null,
            time: Date.now(),
          };

          act(() => {
            observerCallback([mockEntry], {} as IntersectionObserver);
          });

          // After intersection, should have visible class
          expect(element.className).toContain('fade-in-on-scroll');
          expect(element.className).toContain('visible');

          unmount();
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should not trigger animation when element is not intersecting for any configuration', () => {
    // Generator for various configuration options
    const configGenerator = fc.record({
      threshold: fc.double({ min: 0, max: 1 }),
      rootMargin: fc.constantFrom('0px', '10px', '-10px', '50px'),
      triggerOnce: fc.boolean(),
    });

    fc.assert(
      fc.property(configGenerator, (config) => {
        const TestComponent: React.FC = () => {
          const { ref, isVisible } = useScrollAnimation(config);

          return (
            <div
              ref={ref as React.RefObject<HTMLDivElement>}
              className={`fade-in-on-scroll ${isVisible ? 'visible' : ''}`}
              data-testid="animated-element"
            >
              Test Content
            </div>
          );
        };

        const { container, unmount } = render(<TestComponent />);
        const element = container.querySelector('[data-testid="animated-element"]') as HTMLElement;

        // Simulate element NOT intersecting (not in viewport)
        const mockEntry: IntersectionObserverEntry = {
          isIntersecting: false,
          target: element,
          boundingClientRect: {} as DOMRectReadOnly,
          intersectionRatio: 0,
          intersectionRect: {} as DOMRectReadOnly,
          rootBounds: null,
          time: Date.now(),
        };

        act(() => {
          observerCallback([mockEntry], {} as IntersectionObserver);
        });

        // Element should NOT have visible class when not intersecting
        expect(element.className).toContain('fade-in-on-scroll');
        expect(element.className).not.toContain('visible');

        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should maintain visible state after leaving viewport when triggerOnce is true', () => {
    const TestComponent: React.FC = () => {
      const { ref, isVisible } = useScrollAnimation({ triggerOnce: true });

      return (
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`fade-in-on-scroll ${isVisible ? 'visible' : ''}`}
          data-testid="animated-element"
        >
          Test Content
        </div>
      );
    };

    const { container, unmount } = render(<TestComponent />);
    const element = container.querySelector('[data-testid="animated-element"]') as HTMLElement;

    // Simulate entering viewport
    const enteringEntry: IntersectionObserverEntry = {
      isIntersecting: true,
      target: element,
      boundingClientRect: {} as DOMRectReadOnly,
      intersectionRatio: 0.5,
      intersectionRect: {} as DOMRectReadOnly,
      rootBounds: null,
      time: Date.now(),
    };

    act(() => {
      observerCallback([enteringEntry], {} as IntersectionObserver);
    });

    // Should have visible class
    expect(element.className).toContain('visible');

    // Simulate leaving viewport
    const leavingEntry: IntersectionObserverEntry = {
      isIntersecting: false,
      target: element,
      boundingClientRect: {} as DOMRectReadOnly,
      intersectionRatio: 0,
      intersectionRect: {} as DOMRectReadOnly,
      rootBounds: null,
      time: Date.now(),
    };

    act(() => {
      observerCallback([leavingEntry], {} as IntersectionObserver);
    });

    // Should STILL have visible class (triggerOnce = true)
    expect(element.className).toContain('visible');

    unmount();
  });

  it('should remove visible state after leaving viewport when triggerOnce is false', () => {
    const TestComponent: React.FC = () => {
      const { ref, isVisible } = useScrollAnimation({ triggerOnce: false });

      return (
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`fade-in-on-scroll ${isVisible ? 'visible' : ''}`}
          data-testid="animated-element"
        >
          Test Content
        </div>
      );
    };

    const { container, unmount } = render(<TestComponent />);
    const element = container.querySelector('[data-testid="animated-element"]') as HTMLElement;

    // Simulate entering viewport
    const enteringEntry: IntersectionObserverEntry = {
      isIntersecting: true,
      target: element,
      boundingClientRect: {} as DOMRectReadOnly,
      intersectionRatio: 0.5,
      intersectionRect: {} as DOMRectReadOnly,
      rootBounds: null,
      time: Date.now(),
    };

    act(() => {
      observerCallback([enteringEntry], {} as IntersectionObserver);
    });

    // Should have visible class
    expect(element.className).toContain('visible');

    // Simulate leaving viewport
    const leavingEntry: IntersectionObserverEntry = {
      isIntersecting: false,
      target: element,
      boundingClientRect: {} as DOMRectReadOnly,
      intersectionRatio: 0,
      intersectionRect: {} as DOMRectReadOnly,
      rootBounds: null,
      time: Date.now(),
    };

    act(() => {
      observerCallback([leavingEntry], {} as IntersectionObserver);
    });

    // Should NOT have visible class anymore (triggerOnce = false)
    expect(element.className).not.toContain('visible');

    unmount();
  });
});
