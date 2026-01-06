import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { validateEmail, validatePhone, validateYear, validatePositiveNumber, validateRequired } from './validation';

describe('Email Validation', () => {
  // Feature: lna-bike-website, Property 18: Email Validation Format
  // Validates: Requirements 5.2, 8.2
  it('should reject invalid email formats (property test)', () => {
    // Generator for invalid emails - missing @
    const emailWithoutAt = fc.string({ minLength: 1 }).map(s => s.replace(/@/g, ''));
    
    // Generator for invalid emails - missing domain
    const emailWithoutDomain = fc.string({ minLength: 1 }).map(s => `${s}@`);
    
    // Generator for invalid emails - missing local part
    const emailWithoutLocal = fc.string({ minLength: 1 }).map(s => `@${s}`);
    
    // Generator for invalid emails - missing dot in domain
    const emailWithoutDot = fc.tuple(
      fc.string({ minLength: 1 }).filter(s => !s.includes('@') && !s.includes('.')),
      fc.string({ minLength: 1 }).filter(s => !s.includes('@') && !s.includes('.'))
    ).map(([local, domain]) => `${local}@${domain}`);
    
    // Generator for emails with spaces (invalid)
    const emailWithSpaces = fc.tuple(
      fc.string({ minLength: 1 }),
      fc.string({ minLength: 1 }),
      fc.string({ minLength: 1 })
    ).map(([local, domain, tld]) => `${local} ${domain}@${tld}.com`);
    
    // Test various invalid email patterns
    fc.assert(
      fc.property(
        fc.oneof(
          emailWithoutAt,
          emailWithoutDomain,
          emailWithoutLocal,
          emailWithoutDot,
          emailWithSpaces
        ),
        (invalidEmail) => {
          const result = validateEmail(invalidEmail);
          // Invalid emails should return an error message
          expect(result).not.toBeNull();
          expect(typeof result).toBe('string');
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should accept valid email formats (property test)', () => {
    // Generator for valid emails
    const validEmail = fc.tuple(
      fc.stringMatching(/^[a-zA-Z0-9._-]+$/),
      fc.stringMatching(/^[a-zA-Z0-9-]+$/),
      fc.stringMatching(/^[a-zA-Z]{2,}$/)
    )
      .filter(([local, domain, tld]) => local.length > 0 && domain.length > 0 && tld.length >= 2)
      .map(([local, domain, tld]) => `${local}@${domain}.${tld}`);
    
    fc.assert(
      fc.property(validEmail, (email) => {
        const result = validateEmail(email);
        // Valid emails should return null (no error)
        expect(result).toBeNull();
      }),
      { numRuns: 100 }
    );
  });

  it('should reject empty or whitespace-only emails', () => {
    expect(validateEmail('')).toBe('Email is required');
    expect(validateEmail('   ')).toBe('Email is required');
  });
});

describe('Phone Validation', () => {
  // Feature: lna-bike-website, Property 19: Phone Validation Format
  // Validates: Requirements 5.2, 8.2
  it('should reject invalid phone formats (property test)', () => {
    // Generator for phones with wrong number of digits
    const phoneWithWrongDigits = fc.oneof(
      fc.stringMatching(/^[0-9]{1,9}$/), // Too few digits
      fc.stringMatching(/^[0-9]{11,15}$/) // Too many digits
    );
    
    // Generator for phones with letters
    const phoneWithLetters = fc.stringMatching(/^[a-zA-Z0-9]{10}$/)
      .filter(s => /[a-zA-Z]/.test(s)); // Must contain at least one letter
    
    // Generator for phones with invalid separators
    const phoneWithInvalidSeparators = fc.tuple(
      fc.stringMatching(/^[0-9]{3}$/),
      fc.stringMatching(/^[0-9]{3}$/),
      fc.stringMatching(/^[0-9]{4}$/)
    ).map(([area, prefix, line]) => `${area}/${prefix}/${line}`);
    
    // Generator for phones with wrong format structure
    const phoneWithWrongStructure = fc.oneof(
      fc.stringMatching(/^[0-9]{2}-[0-9]{4}-[0-9]{4}$/), // Wrong grouping
      fc.stringMatching(/^[0-9]{4}-[0-9]{3}-[0-9]{3}$/), // Wrong grouping
      fc.stringMatching(/^\([0-9]{2}\) [0-9]{4}-[0-9]{4}$/) // Wrong grouping
    );
    
    // Test various invalid phone patterns
    fc.assert(
      fc.property(
        fc.oneof(
          phoneWithWrongDigits,
          phoneWithLetters,
          phoneWithInvalidSeparators,
          phoneWithWrongStructure
        ),
        (invalidPhone) => {
          const result = validatePhone(invalidPhone);
          // Invalid phones should return an error message
          expect(result).not.toBeNull();
          expect(typeof result).toBe('string');
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should accept valid phone formats (property test)', () => {
    // Generator for valid phone numbers in accepted formats
    const validPhone = fc.tuple(
      fc.stringMatching(/^[0-9]{3}$/),
      fc.stringMatching(/^[0-9]{3}$/),
      fc.stringMatching(/^[0-9]{4}$/)
    ).chain(([area, prefix, line]) => 
      fc.oneof(
        fc.constant(`(${area}) ${prefix}-${line}`), // (XXX) XXX-XXXX
        fc.constant(`${area}-${prefix}-${line}`),   // XXX-XXX-XXXX
        fc.constant(`${area}.${prefix}.${line}`),   // XXX.XXX.XXXX (also valid per regex)
        fc.constant(`${area} ${prefix} ${line}`)    // XXX XXX XXXX (also valid per regex)
      )
    );
    
    fc.assert(
      fc.property(validPhone, (phone) => {
        const result = validatePhone(phone);
        // Valid phones should return null (no error)
        expect(result).toBeNull();
      }),
      { numRuns: 100 }
    );
  });

  it('should reject empty or whitespace-only phones', () => {
    expect(validatePhone('')).toBe('Phone is required');
    expect(validatePhone('   ')).toBe('Phone is required');
  });
});

describe('Year Validation', () => {
  // Feature: lna-bike-website, Property 20: Year Validation Range
  // Validates: Requirements 5.3
  it('should reject years outside valid range (property test)', () => {
    const currentYear = new Date().getFullYear();
    
    // Generator for years below 1900
    const yearTooOld = fc.integer({ max: 1899 });
    
    // Generator for years above current year + 1
    const yearTooNew = fc.integer({ min: currentYear + 2 });
    
    // Test years outside the valid range
    fc.assert(
      fc.property(
        fc.oneof(yearTooOld, yearTooNew),
        (invalidYear) => {
          const result = validateYear(invalidYear);
          // Invalid years should return an error message
          expect(result).not.toBeNull();
          expect(typeof result).toBe('string');
          expect(result).toContain('Year must be between 1900 and');
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should accept years within valid range (property test)', () => {
    const currentYear = new Date().getFullYear();
    
    // Generator for valid years (1900 to current year + 1)
    const validYear = fc.integer({ min: 1900, max: currentYear + 1 });
    
    fc.assert(
      fc.property(validYear, (year) => {
        const result = validateYear(year);
        // Valid years should return null (no error)
        expect(result).toBeNull();
      }),
      { numRuns: 100 }
    );
  });

  it('should accept boundary years', () => {
    const currentYear = new Date().getFullYear();
    
    // Test exact boundaries
    expect(validateYear(1900)).toBeNull();
    expect(validateYear(currentYear)).toBeNull();
    expect(validateYear(currentYear + 1)).toBeNull();
    
    // Test just outside boundaries
    expect(validateYear(1899)).not.toBeNull();
    expect(validateYear(currentYear + 2)).not.toBeNull();
  });
});

describe('Email Validation Edge Cases', () => {
  it('should handle special characters correctly', () => {
    // Valid special characters in local part
    expect(validateEmail('user.name@example.com')).toBeNull();
    expect(validateEmail('user_name@example.com')).toBeNull();
    expect(validateEmail('user+tag@example.com')).toBeNull();
    expect(validateEmail('user-name@example.com')).toBeNull();
    
    // The regex allows most special characters except whitespace and @
    // This is a simplified validation - stricter validation would be needed for production
    expect(validateEmail('user#name@example.com')).toBeNull(); // allowed by current regex
    expect(validateEmail('user$name@example.com')).toBeNull(); // allowed by current regex
    
    // Invalid: whitespace and multiple @
    expect(validateEmail('user name@example.com')).not.toBeNull(); // space
    expect(validateEmail('user@name@example.com')).not.toBeNull(); // multiple @
  });

  it('should handle whitespace edge cases', () => {
    expect(validateEmail('  ')).toBe('Email is required');
    expect(validateEmail('\t')).toBe('Email is required');
    expect(validateEmail('\n')).toBe('Email is required');
    expect(validateEmail('   \t\n   ')).toBe('Email is required');
  });

  it('should handle boundary cases', () => {
    // Very short but valid
    expect(validateEmail('a@b.c')).toBeNull();
    
    // Missing parts
    expect(validateEmail('@example.com')).not.toBeNull();
    expect(validateEmail('user@')).not.toBeNull();
    expect(validateEmail('user@example')).not.toBeNull();
    expect(validateEmail('userexample.com')).not.toBeNull();
  });
});

describe('Phone Validation Edge Cases', () => {
  it('should handle special characters correctly', () => {
    // Valid formats with different separators
    expect(validatePhone('123-456-7890')).toBeNull();
    expect(validatePhone('(123) 456-7890')).toBeNull();
    expect(validatePhone('123.456.7890')).toBeNull();
    expect(validatePhone('123 456 7890')).toBeNull();
    
    // Invalid special characters
    expect(validatePhone('123/456/7890')).not.toBeNull();
    expect(validatePhone('123*456*7890')).not.toBeNull();
    expect(validatePhone('123#456#7890')).not.toBeNull();
    expect(validatePhone('+1-123-456-7890')).not.toBeNull(); // country code
  });

  it('should handle whitespace edge cases', () => {
    expect(validatePhone('  ')).toBe('Phone is required');
    expect(validatePhone('\t')).toBe('Phone is required');
    expect(validatePhone('\n')).toBe('Phone is required');
    expect(validatePhone('   \t\n   ')).toBe('Phone is required');
  });

  it('should handle boundary cases', () => {
    // Too few digits
    expect(validatePhone('123-456-789')).not.toBeNull();
    expect(validatePhone('12-456-7890')).not.toBeNull();
    expect(validatePhone('123-45-7890')).not.toBeNull();
    
    // Too many digits
    expect(validatePhone('1234-456-7890')).not.toBeNull();
    expect(validatePhone('123-4567-7890')).not.toBeNull();
    expect(validatePhone('123-456-78901')).not.toBeNull();
    
    // Letters mixed in
    expect(validatePhone('abc-def-ghij')).not.toBeNull();
    expect(validatePhone('123-abc-7890')).not.toBeNull();
  });
});

describe('Required Field Validation', () => {
  it('should reject empty strings', () => {
    expect(validateRequired('', 'Name')).toBe('Name is required');
    expect(validateRequired('', 'Email')).toBe('Email is required');
  });

  it('should reject whitespace-only strings', () => {
    expect(validateRequired('   ', 'Name')).toBe('Name is required');
    expect(validateRequired('\t', 'Email')).toBe('Email is required');
    expect(validateRequired('\n', 'Phone')).toBe('Phone is required');
    expect(validateRequired('  \t\n  ', 'Message')).toBe('Message is required');
  });

  it('should accept non-empty strings', () => {
    expect(validateRequired('John', 'Name')).toBeNull();
    expect(validateRequired('a', 'Name')).toBeNull();
    expect(validateRequired('  text  ', 'Name')).toBeNull(); // has non-whitespace content
  });
});

describe('Positive Number Validation', () => {
  it('should reject zero and negative numbers', () => {
    expect(validatePositiveNumber(0, 'Price')).toBe('Price must be a positive number');
    expect(validatePositiveNumber(-1, 'Mileage')).toBe('Mileage must be a positive number');
    expect(validatePositiveNumber(-100, 'Price')).toBe('Price must be a positive number');
    expect(validatePositiveNumber(-0.01, 'Amount')).toBe('Amount must be a positive number');
  });

  it('should accept positive numbers', () => {
    expect(validatePositiveNumber(1, 'Price')).toBeNull();
    expect(validatePositiveNumber(0.01, 'Price')).toBeNull();
    expect(validatePositiveNumber(1000, 'Mileage')).toBeNull();
    expect(validatePositiveNumber(999999, 'Price')).toBeNull();
  });

  it('should handle boundary values', () => {
    // Just above zero
    expect(validatePositiveNumber(0.0001, 'Price')).toBeNull();
    expect(validatePositiveNumber(Number.MIN_VALUE, 'Price')).toBeNull();
    
    // Zero is not positive
    expect(validatePositiveNumber(0, 'Price')).not.toBeNull();
    
    // Very large numbers
    expect(validatePositiveNumber(Number.MAX_SAFE_INTEGER, 'Price')).toBeNull();
  });
});
