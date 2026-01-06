import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useScrollAnimation } from './useScrollAnimation';

describe('useScrollAnimation', () => {
  beforeEach(() => {
    // Mock IntersectionObserver is already set up in test setup
  });

  it('should return ref and isVisible state', () => {
    const { result } = renderHook(() => useScrollAnimation());
    
    expect(result.current.ref).toBeDefined();
    expect(result.current.isVisible).toBe(false);
  });

  it('should accept custom options', () => {
    const { result } = renderHook(() => 
      useScrollAnimation({ 
        threshold: 0.5, 
        rootMargin: '10px',
        triggerOnce: false 
      })
    );
    
    expect(result.current.ref).toBeDefined();
    expect(result.current.isVisible).toBe(false);
  });

  it('should use default options when none provided', () => {
    const { result } = renderHook(() => useScrollAnimation());
    
    expect(result.current.ref).toBeDefined();
    expect(result.current.isVisible).toBe(false);
  });
});
