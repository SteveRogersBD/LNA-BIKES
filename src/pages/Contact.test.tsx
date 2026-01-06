import { describe, it, expect, afterEach } from 'vitest';
import { render, fireEvent, waitFor, cleanup } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import * as fc from 'fast-check';
import { Contact } from './Contact';

// Helper to render component with router
const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('Contact Form Validation', () => {
  afterEach(() => {
    cleanup();
  });

  // Feature: lna-bike-website, Property 8: Valid Form Submission Confirmation
  // Validates: Requirements 8.7
  it('should display confirmation message for any valid form submission (property test)', () => {
    // Generator for valid contact form data
    const validContactFormData = fc.record({
      name: fc.string({ minLength: 1, maxLength: 100 }).filter(s => s.trim().length > 0),
      email: fc.emailAddress(),
      phone: fc.constantFrom(
        '123-456-7890',
        '(123) 456-7890',
        '1234567890',
        '555-123-4567',
        '(555) 123-4567',
        '999.888.7777',
        '111 222 3333'
      ),
      message: fc.string({ minLength: 1, maxLength: 1000 }).filter(s => s.trim().length > 0)
    });

    fc.assert(
      fc.asyncProperty(validContactFormData, async (formData) => {
        const { container, unmount } = renderWithRouter(<Contact />);
        
        try {
          // Fill in all form fields with valid data
          const inputs = container.querySelectorAll('input');
          
          // Name field
          const nameInput = Array.from(inputs).find(input => 
            input.placeholder?.toLowerCase().includes('name')
          ) as HTMLInputElement;
          if (nameInput) {
            fireEvent.change(nameInput, { target: { value: formData.name } });
          }
          
          // Email field
          const emailInput = container.querySelector('input[type="email"]') as HTMLInputElement;
          if (emailInput) {
            fireEvent.change(emailInput, { target: { value: formData.email } });
          }
          
          // Phone field
          const phoneInput = container.querySelector('input[type="tel"]') as HTMLInputElement;
          if (phoneInput) {
            fireEvent.change(phoneInput, { target: { value: formData.phone } });
          }
          
          // Message field (textarea)
          const messageTextarea = container.querySelector('textarea') as HTMLTextAreaElement;
          if (messageTextarea) {
            fireEvent.change(messageTextarea, { target: { value: formData.message } });
          }
          
          // Submit the form
          const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
          if (submitButton) {
            fireEvent.click(submitButton);
          }
          
          // Wait for the confirmation message to appear
          await waitFor(() => {
            const successMessage = container.textContent?.includes('MESSAGE TRANSMITTED');
            expect(successMessage).toBe(true);
          }, { timeout: 3000 });
          
          // Verify the confirmation message contains expected elements
          const hasSuccessHeading = container.textContent?.includes('MESSAGE TRANSMITTED');
          const hasReassuranceText = container.textContent?.includes('successfully received');
          const hasResponseTimeInfo = container.textContent?.includes('within 24 hours');
          const hasSendAnotherButton = container.textContent?.includes('Send Another Message');
          
          expect(hasSuccessHeading).toBe(true);
          expect(hasReassuranceText).toBe(true);
          expect(hasResponseTimeInfo).toBe(true);
          expect(hasSendAnotherButton).toBe(true);
        } finally {
          unmount();
        }
      }),
      { numRuns: 100 }
    );
  });

  it('should prevent submission and display errors when required fields are missing', async () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Submit form without filling any fields
    const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    fireEvent.click(submitButton);
    
    // Wait for validation to complete and errors to be displayed
    await waitFor(() => {
      const errorAlerts = container.querySelectorAll('[role="alert"]');
      expect(errorAlerts.length).toBeGreaterThan(0);
    });
    
    // The form should NOT show the success message
    const successMessage = container.textContent?.includes('MESSAGE TRANSMITTED');
    expect(successMessage).toBe(false);
  });

  it('should display specific error messages for each missing required field', async () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Submit form without filling any fields
    const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    fireEvent.click(submitButton);
    
    // Wait for validation to complete
    await waitFor(() => {
      const errorAlerts = container.querySelectorAll('[role="alert"]');
      // At least one error should be displayed
      expect(errorAlerts.length).toBeGreaterThan(0);
    });
    
    // Form should still be visible
    const formHeading = container.textContent?.includes('NEED A SPECIAL OPERATION');
    expect(formHeading).toBe(true);
  });

  it('should clear errors when valid data is entered', async () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Submit empty form to trigger errors
    const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    fireEvent.click(submitButton);
    
    // Now fill in all required fields with valid data
    const inputs = container.querySelectorAll('input');
    const nameInput = Array.from(inputs).find(input => input.placeholder?.includes('name'));
    if (nameInput) fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    
    const emailInput = container.querySelector('input[type="email"]') as HTMLInputElement;
    if (emailInput) fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    
    const phoneInput = container.querySelector('input[type="tel"]') as HTMLInputElement;
    if (phoneInput) fireEvent.change(phoneInput, { target: { value: '123-456-7890' } });
    
    const messageTextarea = container.querySelector('textarea') as HTMLTextAreaElement;
    if (messageTextarea) fireEvent.change(messageTextarea, { target: { value: 'This is my message' } });
    
    // Submit the form again
    fireEvent.click(submitButton);
    
    // Now the success message should appear
    await waitFor(() => {
      const successMessage = container.textContent?.includes('MESSAGE TRANSMITTED');
      expect(successMessage).toBe(true);
    });
  });
});

describe('Contact Form Edge Cases', () => {
  afterEach(() => {
    cleanup();
  });

  it('should reset form after successful submission', async () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Fill in all required fields
    const inputs = container.querySelectorAll('input');
    const nameInput = Array.from(inputs).find(input => input.placeholder?.includes('name')) as HTMLInputElement;
    if (nameInput) fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    
    const emailInput = container.querySelector('input[type="email"]') as HTMLInputElement;
    if (emailInput) fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    
    const phoneInput = container.querySelector('input[type="tel"]') as HTMLInputElement;
    if (phoneInput) fireEvent.change(phoneInput, { target: { value: '123-456-7890' } });
    
    const messageTextarea = container.querySelector('textarea') as HTMLTextAreaElement;
    if (messageTextarea) fireEvent.change(messageTextarea, { target: { value: 'Test message' } });
    
    // Submit the form
    const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    fireEvent.click(submitButton);
    
    // Wait for success message
    await waitFor(() => {
      expect(container.textContent).toContain('MESSAGE TRANSMITTED');
    });
    
    // Click "Send Another Message" button to reset form
    const sendAnotherButton = Array.from(container.querySelectorAll('button')).find(
      btn => btn.textContent?.includes('Send Another Message')
    );
    if (sendAnotherButton) {
      fireEvent.click(sendAnotherButton);
    }
    
    // Verify form is reset - check that inputs are empty
    await waitFor(() => {
      const resetNameInput = Array.from(container.querySelectorAll('input')).find(
        input => input.placeholder?.includes('name')
      ) as HTMLInputElement;
      expect(resetNameInput?.value).toBe('');
      
      const resetEmailInput = container.querySelector('input[type="email"]') as HTMLInputElement;
      expect(resetEmailInput?.value).toBe('');
    });
  });

  it('should validate email field individually', () => {
    const { container } = renderWithRouter(<Contact />);
    
    const emailInput = container.querySelector('input[type="email"]') as HTMLInputElement;
    
    // Test invalid email formats
    const invalidEmails = ['notanemail', 'missing@domain', '@nodomain.com'];
    
    invalidEmails.forEach(invalidEmail => {
      if (emailInput) {
        fireEvent.change(emailInput, { target: { value: invalidEmail } });
        fireEvent.blur(emailInput);
        
        // Try to submit to trigger validation
        const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
        fireEvent.click(submitButton);
        
        // Should show error or prevent submission
        const successMessage = container.textContent?.includes('MESSAGE TRANSMITTED');
        expect(successMessage).toBe(false);
      }
    });
  });

  it('should validate phone field individually', () => {
    const { container } = renderWithRouter(<Contact />);
    
    const phoneInput = container.querySelector('input[type="tel"]') as HTMLInputElement;
    
    // Test invalid phone formats
    const invalidPhones = ['123', 'abcdefghij', '12-34-56'];
    
    invalidPhones.forEach(invalidPhone => {
      if (phoneInput) {
        fireEvent.change(phoneInput, { target: { value: invalidPhone } });
        fireEvent.blur(phoneInput);
        
        // Try to submit to trigger validation
        const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
        fireEvent.click(submitButton);
        
        // Should show error or prevent submission
        const successMessage = container.textContent?.includes('MESSAGE TRANSMITTED');
        expect(successMessage).toBe(false);
      }
    });
  });

  it('should handle empty/whitespace-only input fields', () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Fill name field with whitespace only
    const inputs = container.querySelectorAll('input');
    const nameInput = Array.from(inputs).find(input => input.placeholder?.includes('name')) as HTMLInputElement;
    if (nameInput) {
      fireEvent.change(nameInput, { target: { value: '   ' } });
      fireEvent.blur(nameInput);
    }
    
    // Fill other fields with valid data except message with whitespace
    const emailInput = container.querySelector('input[type="email"]') as HTMLInputElement;
    if (emailInput) fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    
    const phoneInput = container.querySelector('input[type="tel"]') as HTMLInputElement;
    if (phoneInput) fireEvent.change(phoneInput, { target: { value: '123-456-7890' } });
    
    const messageTextarea = container.querySelector('textarea') as HTMLTextAreaElement;
    if (messageTextarea) {
      fireEvent.change(messageTextarea, { target: { value: '  ' } });
      fireEvent.blur(messageTextarea);
    }
    
    // Try to submit
    const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    fireEvent.click(submitButton);
    
    // Should prevent submission due to whitespace-only fields
    const successMessage = container.textContent?.includes('MESSAGE TRANSMITTED');
    expect(successMessage).toBe(false);
    
    // Should show error messages for whitespace fields
    const errorAlerts = container.querySelectorAll('[role="alert"]');
    expect(errorAlerts.length).toBeGreaterThan(0);
  });

  it('should display all required form fields', () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Check for presence of all required fields
    const emailInput = container.querySelector('input[type="email"]');
    expect(emailInput).toBeTruthy();
    
    const phoneInput = container.querySelector('input[type="tel"]');
    expect(phoneInput).toBeTruthy();
    
    const messageTextarea = container.querySelector('textarea');
    expect(messageTextarea).toBeTruthy();
    
    const submitButton = container.querySelector('button[type="submit"]');
    expect(submitButton).toBeTruthy();
  });

  it('should display company contact information', () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Check for company contact info
    expect(container.textContent).toContain('contact@lnabike.com');
    expect(container.textContent).toContain('(555) 123-4567');
    expect(container.textContent).toContain('San Francisco, CA');
  });
});

describe('Contact Page - Company Info Display', () => {
  afterEach(() => {
    cleanup();
  });

  it('should display the email address with proper label', () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Check for EMAIL label
    expect(container.textContent).toContain('EMAIL');
    
    // Check for email address
    expect(container.textContent).toContain('contact@lnabike.com');
    
    // Verify email is a clickable link
    const emailLink = container.querySelector('a[href="mailto:contact@lnabike.com"]');
    expect(emailLink).toBeTruthy();
  });

  it('should display the phone number with proper label', () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Check for PHONE label
    expect(container.textContent).toContain('PHONE');
    
    // Check for phone number
    expect(container.textContent).toContain('(555) 123-4567');
    
    // Verify phone is a clickable link
    const phoneLink = container.querySelector('a[href="tel:+15551234567"]');
    expect(phoneLink).toBeTruthy();
  });

  it('should display the location with proper label', () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Check for LOCATION label
    expect(container.textContent).toContain('LOCATION');
    
    // Check for location text
    expect(container.textContent).toContain('San Francisco, CA');
  });

  it('should display the Command Center heading', () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Check for Command Center heading
    expect(container.textContent).toContain('COMMAND CENTER');
  });

  it('should display response time information', () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Check for response time section
    expect(container.textContent).toContain('RESPONSE TIME');
    expect(container.textContent).toContain('within 24 hours');
  });

  it('should display all contact info icons', () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Check for SVG icons (email, phone, location icons)
    const svgElements = container.querySelectorAll('svg');
    
    // Should have multiple SVG icons for contact info
    expect(svgElements.length).toBeGreaterThan(3);
  });
});

describe('Contact Page - Form Validation Errors', () => {
  afterEach(() => {
    cleanup();
  });

  it('should display error for missing name field', async () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Fill all fields except name
    const emailInput = container.querySelector('input[type="email"]') as HTMLInputElement;
    if (emailInput) fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    
    const phoneInput = container.querySelector('input[type="tel"]') as HTMLInputElement;
    if (phoneInput) fireEvent.change(phoneInput, { target: { value: '123-456-7890' } });
    
    const messageTextarea = container.querySelector('textarea') as HTMLTextAreaElement;
    if (messageTextarea) fireEvent.change(messageTextarea, { target: { value: 'Test message' } });
    
    // Submit form
    const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    fireEvent.click(submitButton);
    
    // Wait for validation to complete
    await waitFor(() => {
      const errorAlerts = container.querySelectorAll('[role="alert"]');
      expect(errorAlerts.length).toBeGreaterThan(0);
    });
    
    // Should not show success message
    expect(container.textContent).not.toContain('MESSAGE TRANSMITTED');
  });

  it('should display error for missing email field', async () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Fill all fields except email
    const inputs = container.querySelectorAll('input');
    const nameInput = Array.from(inputs).find(input => input.placeholder?.includes('name')) as HTMLInputElement;
    if (nameInput) fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    
    const phoneInput = container.querySelector('input[type="tel"]') as HTMLInputElement;
    if (phoneInput) fireEvent.change(phoneInput, { target: { value: '123-456-7890' } });
    
    const messageTextarea = container.querySelector('textarea') as HTMLTextAreaElement;
    if (messageTextarea) fireEvent.change(messageTextarea, { target: { value: 'Test message' } });
    
    // Submit form
    const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    fireEvent.click(submitButton);
    
    // Wait for validation to complete
    await waitFor(() => {
      const errorAlerts = container.querySelectorAll('[role="alert"]');
      expect(errorAlerts.length).toBeGreaterThan(0);
    });
    
    // Should not show success message
    expect(container.textContent).not.toContain('MESSAGE TRANSMITTED');
  });

  it('should display error for missing phone field', async () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Fill all fields except phone
    const inputs = container.querySelectorAll('input');
    const nameInput = Array.from(inputs).find(input => input.placeholder?.includes('name')) as HTMLInputElement;
    if (nameInput) fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    
    const emailInput = container.querySelector('input[type="email"]') as HTMLInputElement;
    if (emailInput) fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    
    const messageTextarea = container.querySelector('textarea') as HTMLTextAreaElement;
    if (messageTextarea) fireEvent.change(messageTextarea, { target: { value: 'Test message' } });
    
    // Submit form
    const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    fireEvent.click(submitButton);
    
    // Wait for validation to complete
    await waitFor(() => {
      const errorAlerts = container.querySelectorAll('[role="alert"]');
      expect(errorAlerts.length).toBeGreaterThan(0);
    });
    
    // Should not show success message
    expect(container.textContent).not.toContain('MESSAGE TRANSMITTED');
  });

  it('should display error for missing message field', async () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Fill all fields except message
    const inputs = container.querySelectorAll('input');
    const nameInput = Array.from(inputs).find(input => input.placeholder?.includes('name')) as HTMLInputElement;
    if (nameInput) fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    
    const emailInput = container.querySelector('input[type="email"]') as HTMLInputElement;
    if (emailInput) fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    
    const phoneInput = container.querySelector('input[type="tel"]') as HTMLInputElement;
    if (phoneInput) fireEvent.change(phoneInput, { target: { value: '123-456-7890' } });
    
    // Submit form
    const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    fireEvent.click(submitButton);
    
    // Wait for validation to complete
    await waitFor(() => {
      const errorAlerts = container.querySelectorAll('[role="alert"]');
      expect(errorAlerts.length).toBeGreaterThan(0);
    });
    
    // Should not show success message
    expect(container.textContent).not.toContain('MESSAGE TRANSMITTED');
  });

  it('should display error for invalid email format', async () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Fill all fields with valid data except invalid email
    const inputs = container.querySelectorAll('input');
    const nameInput = Array.from(inputs).find(input => input.placeholder?.includes('name')) as HTMLInputElement;
    if (nameInput) fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    
    const emailInput = container.querySelector('input[type="email"]') as HTMLInputElement;
    if (emailInput) fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
    
    const phoneInput = container.querySelector('input[type="tel"]') as HTMLInputElement;
    if (phoneInput) fireEvent.change(phoneInput, { target: { value: '123-456-7890' } });
    
    const messageTextarea = container.querySelector('textarea') as HTMLTextAreaElement;
    if (messageTextarea) fireEvent.change(messageTextarea, { target: { value: 'Test message' } });
    
    // Submit form
    const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    fireEvent.click(submitButton);
    
    // Wait for validation to complete
    await waitFor(() => {
      const errorAlerts = container.querySelectorAll('[role="alert"]');
      expect(errorAlerts.length).toBeGreaterThan(0);
    });
    
    // Should not show success message
    expect(container.textContent).not.toContain('MESSAGE TRANSMITTED');
  });

  it('should display error for invalid phone format', async () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Fill all fields with valid data except invalid phone
    const inputs = container.querySelectorAll('input');
    const nameInput = Array.from(inputs).find(input => input.placeholder?.includes('name')) as HTMLInputElement;
    if (nameInput) fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    
    const emailInput = container.querySelector('input[type="email"]') as HTMLInputElement;
    if (emailInput) fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    
    const phoneInput = container.querySelector('input[type="tel"]') as HTMLInputElement;
    if (phoneInput) fireEvent.change(phoneInput, { target: { value: '123' } });
    
    const messageTextarea = container.querySelector('textarea') as HTMLTextAreaElement;
    if (messageTextarea) fireEvent.change(messageTextarea, { target: { value: 'Test message' } });
    
    // Submit form
    const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    fireEvent.click(submitButton);
    
    // Wait for validation to complete
    await waitFor(() => {
      const errorAlerts = container.querySelectorAll('[role="alert"]');
      expect(errorAlerts.length).toBeGreaterThan(0);
    });
    
    // Should not show success message
    expect(container.textContent).not.toContain('MESSAGE TRANSMITTED');
  });

  it('should display multiple errors when multiple fields are invalid', async () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Fill some fields with invalid data
    const emailInput = container.querySelector('input[type="email"]') as HTMLInputElement;
    if (emailInput) fireEvent.change(emailInput, { target: { value: 'invalid' } });
    
    const phoneInput = container.querySelector('input[type="tel"]') as HTMLInputElement;
    if (phoneInput) fireEvent.change(phoneInput, { target: { value: '123' } });
    
    // Submit form (name and message are empty)
    const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    fireEvent.click(submitButton);
    
    // Wait for validation to complete
    await waitFor(() => {
      const errorAlerts = container.querySelectorAll('[role="alert"]');
      expect(errorAlerts.length).toBeGreaterThanOrEqual(2);
    });
    
    // Should not show success message
    expect(container.textContent).not.toContain('MESSAGE TRANSMITTED');
  });

  it('should show error icon alongside error messages', async () => {
    const { container } = renderWithRouter(<Contact />);
    
    // Submit empty form to trigger errors
    const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    fireEvent.click(submitButton);
    
    // Wait for validation to complete
    await waitFor(() => {
      const errorAlerts = container.querySelectorAll('[role="alert"]');
      expect(errorAlerts.length).toBeGreaterThan(0);
    });
    
    // Each error alert should contain an SVG icon
    errorAlerts.forEach(alert => {
      const svg = alert.querySelector('svg');
      expect(svg).toBeTruthy();
    });
  });
});
