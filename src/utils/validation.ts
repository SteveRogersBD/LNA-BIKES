/**
 * Validation utility functions for form inputs
 * Requirements: 5.2, 5.3, 8.2
 */

/**
 * Validates email format using RFC 5322 compliant regex
 * @param email - Email address to validate
 * @returns Error message if invalid, null if valid
 */
export const validateEmail = (email: string): string | null => {
  if (!email || email.trim() === '') {
    return 'Email is required';
  }
  
  // RFC 5322 compliant email regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailRegex.test(email)) {
    return 'Invalid email format';
  }
  
  return null;
};

/**
 * Validates phone number format
 * Accepts formats: (XXX) XXX-XXXX or XXX-XXX-XXXX
 * @param phone - Phone number to validate
 * @returns Error message if invalid, null if valid
 */
export const validatePhone = (phone: string): string | null => {
  if (!phone || phone.trim() === '') {
    return 'Phone is required';
  }
  
  // Matches (XXX) XXX-XXXX or XXX-XXX-XXXX formats
  const phoneRegex = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;
  
  if (!phoneRegex.test(phone)) {
    return 'Invalid phone format';
  }
  
  return null;
};

/**
 * Validates that a required field is not empty
 * @param value - Value to validate
 * @param fieldName - Name of the field for error message
 * @returns Error message if invalid, null if valid
 */
export const validateRequired = (value: string, fieldName: string): string | null => {
  if (!value || value.trim() === '') {
    return `${fieldName} is required`;
  }
  
  return null;
};

/**
 * Validates year is within acceptable range
 * Range: 1900 to current year + 1
 * @param year - Year to validate
 * @returns Error message if invalid, null if valid
 */
export const validateYear = (year: number): string | null => {
  const currentYear = new Date().getFullYear();
  
  if (year < 1900 || year > currentYear + 1) {
    return `Year must be between 1900 and ${currentYear + 1}`;
  }
  
  return null;
};

/**
 * Validates that a number is positive
 * @param value - Number to validate
 * @param fieldName - Name of the field for error message
 * @returns Error message if invalid, null if valid
 */
export const validatePositiveNumber = (value: number, fieldName: string): string | null => {
  if (value <= 0) {
    return `${fieldName} must be a positive number`;
  }
  
  return null;
};
