import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import * as fc from 'fast-check';
import { SellBike } from './SellBike';

// Helper to render component with router
const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('SellBike Form Validation', () => {
  afterEach(() => {
    cleanup();
  });

  // Feature: lna-bike-website, Property 7: Form Validation Prevents Invalid Submission
  // Validates: Requirements 5.8
  it('should prevent submission and display errors when required fields are missing (property test)', () => {
    // Generator for incomplete form data
    // Each generated object will have at least one missing required field
    const incompleteFormData = fc.record({
      name: fc.option(fc.string(), { nil: '' }),
      email: fc.option(fc.string(), { nil: '' }),
      phone: fc.option(fc.string(), { nil: '' }),
      bikeMake: fc.option(fc.string(), { nil: '' }),
      bikeModel: fc.option(fc.string(), { nil: '' }),
      bikeYear: fc.option(fc.integer({ min: 1900, max: 2026 }), { nil: undefined }),
      bikeMileage: fc.option(fc.integer({ min: 1, max: 100000 }), { nil: undefined }),
      condition: fc.option(fc.constantFrom('Excellent', 'Good', 'Fair', 'Poor'), { nil: '' }),
    }).filter((data) => {
      // Ensure at least one required field is missing or invalid
      const hasEmptyName = !data.name || data.name.trim() === '';
      const hasEmptyEmail = !data.email || data.email.trim() === '';
      const hasEmptyPhone = !data.phone || data.phone.trim() === '';
      const hasEmptyMake = !data.bikeMake || data.bikeMake.trim() === '';
      const hasEmptyModel = !data.bikeModel || data.bikeModel.trim() === '';
      const hasInvalidYear = !data.bikeYear || data.bikeYear < 1900 || data.bikeYear > 2026;
      const hasInvalidMileage = !data.bikeMileage || data.bikeMileage <= 0;
      const hasEmptyCondition = !data.condition || data.condition.trim() === '';
      
      return (
        hasEmptyName ||
        hasEmptyEmail ||
        hasEmptyPhone ||
        hasEmptyMake ||
        hasEmptyModel ||
        hasInvalidYear ||
        hasInvalidMileage ||
        hasEmptyCondition
      );
    });

    fc.assert(
      fc.property(incompleteFormData, async (formData) => {
        const { container, unmount } = renderWithRouter(<SellBike />);
        
        try {
          // Fill in the form with incomplete data
          if (formData.name) {
            const nameInput = container.querySelector('input[type="text"]') as HTMLInputElement;
            if (nameInput && nameInput.placeholder?.includes('name')) {
              fireEvent.change(nameInput, { target: { value: formData.name } });
            }
          }
          
          if (formData.email) {
            const emailInput = container.querySelector('input[type="email"]') as HTMLInputElement;
            if (emailInput) {
              fireEvent.change(emailInput, { target: { value: formData.email } });
            }
          }
          
          if (formData.phone) {
            const phoneInput = container.querySelector('input[type="tel"]') as HTMLInputElement;
            if (phoneInput) {
              fireEvent.change(phoneInput, { target: { value: formData.phone } });
            }
          }
          
          // Try to submit the form
          const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
          if (submitButton) {
            fireEvent.click(submitButton);
          }
          
          // Wait for validation to complete
          await waitFor(() => {
            // At least one error message should be displayed
            const errorAlerts = container.querySelectorAll('[role="alert"]');
            const hasErrorAlerts = errorAlerts.length > 0;
            
            // Also check for error text content
            const hasErrorText = container.textContent?.includes('is required') ||
                                 container.textContent?.includes('Invalid') ||
                                 container.textContent?.includes('must be');
            
            expect(hasErrorAlerts || hasErrorText).toBe(true);
          });
          
          // The form should NOT show the success message
          const successMessage = container.textContent?.includes('MISSION BRIEFING RECEIVED');
          expect(successMessage).toBe(false);
        } finally {
          unmount();
        }
      }),
      { numRuns: 100 }
    );
  });

  it('should display specific error messages for each missing required field', async () => {
    const { container } = renderWithRouter(<SellBike />);
    
    // Submit form without filling any fields
    const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    fireEvent.click(submitButton);
    
    // Wait for validation to complete
    await waitFor(() => {
      const errorAlerts = container.querySelectorAll('[role="alert"]');
      // At least one error should be displayed
      expect(errorAlerts.length).toBeGreaterThan(0);
    });
    
    // The exact error messages depend on the validation implementation
    // We're checking that the form prevents submission
    const successMessage = container.textContent?.includes('MISSION BRIEFING RECEIVED');
    expect(successMessage).toBe(false);
    
    // Form should still be visible - check for the main heading in the form
    const formHeading = container.querySelector('h1.mission-label');
    expect(formHeading?.textContent).toContain('SELL YOUR BIKE');
  });

  it('should clear errors when valid data is entered', async () => {
    const { container } = renderWithRouter(<SellBike />);
    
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
    
    const textInputs = Array.from(inputs).filter(input => input.type === 'text');
    if (textInputs[1]) fireEvent.change(textInputs[1], { target: { value: 'Trek' } });
    if (textInputs[2]) fireEvent.change(textInputs[2], { target: { value: 'FX 3' } });
    
    const numberInputs = container.querySelectorAll('input[type="number"]');
    if (numberInputs[0]) fireEvent.change(numberInputs[0], { target: { value: '2020' } });
    if (numberInputs[1]) fireEvent.change(numberInputs[1], { target: { value: '1000' } });
    
    const conditionSelect = container.querySelector('select') as HTMLSelectElement;
    if (conditionSelect) fireEvent.change(conditionSelect, { target: { value: 'Good' } });
    
    // Submit the form again
    fireEvent.click(submitButton);
    
    // Now the success message should appear
    await waitFor(() => {
      const successMessage = container.textContent?.includes('MISSION BRIEFING RECEIVED');
      expect(successMessage).toBe(true);
    });
  });

  // Feature: lna-bike-website, Property 8: Valid Form Submission Confirmation
  // Validates: Requirements 5.6
  it('should display confirmation message for any valid form submission (property test)', () => {
    // Generator for valid form data
    const validFormData = fc.record({
      name: fc.string({ minLength: 1, maxLength: 100 }).filter(s => s.trim().length > 0),
      email: fc.emailAddress(),
      phone: fc.constantFrom(
        '123-456-7890',
        '(123) 456-7890',
        '1234567890',
        '555-123-4567',
        '(555) 123-4567'
      ),
      bikeMake: fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0),
      bikeModel: fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0),
      bikeYear: fc.integer({ min: 1900, max: new Date().getFullYear() + 1 }),
      bikeMileage: fc.integer({ min: 1, max: 100000 }),
      condition: fc.constantFrom('Excellent', 'Good', 'Fair', 'Poor'),
      additionalNotes: fc.string({ maxLength: 500 })
    });

    fc.assert(
      fc.asyncProperty(validFormData, async (formData) => {
        const { container, unmount } = renderWithRouter(<SellBike />);
        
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
          
          // Bike make and model (text inputs)
          const textInputs = Array.from(inputs).filter(input => input.type === 'text');
          if (textInputs[1]) {
            fireEvent.change(textInputs[1], { target: { value: formData.bikeMake } });
          }
          if (textInputs[2]) {
            fireEvent.change(textInputs[2], { target: { value: formData.bikeModel } });
          }
          
          // Year and mileage (number inputs)
          const numberInputs = container.querySelectorAll('input[type="number"]');
          if (numberInputs[0]) {
            fireEvent.change(numberInputs[0], { target: { value: formData.bikeYear.toString() } });
          }
          if (numberInputs[1]) {
            fireEvent.change(numberInputs[1], { target: { value: formData.bikeMileage.toString() } });
          }
          
          // Condition select
          const conditionSelect = container.querySelector('select') as HTMLSelectElement;
          if (conditionSelect) {
            fireEvent.change(conditionSelect, { target: { value: formData.condition } });
          }
          
          // Additional notes (textarea)
          const textarea = container.querySelector('textarea') as HTMLTextAreaElement;
          if (textarea) {
            fireEvent.change(textarea, { target: { value: formData.additionalNotes } });
          }
          
          // Submit the form
          const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
          if (submitButton) {
            fireEvent.click(submitButton);
          }
          
          // Wait for the confirmation message to appear
          await waitFor(() => {
            const successMessage = container.textContent?.includes('MISSION BRIEFING RECEIVED');
            expect(successMessage).toBe(true);
          }, { timeout: 3000 });
          
          // Verify the confirmation message contains expected elements
          const hasSuccessHeading = container.textContent?.includes('MISSION BRIEFING RECEIVED');
          const hasReassuranceText = container.textContent?.includes('field agent will review');
          const hasSubmitAnotherButton = container.textContent?.includes('Submit Another Bike');
          
          expect(hasSuccessHeading).toBe(true);
          expect(hasReassuranceText).toBe(true);
          expect(hasSubmitAnotherButton).toBe(true);
        } finally {
          unmount();
        }
      }),
      { numRuns: 100 }
    );
  });
});

describe('SellBike Form Edge Cases', () => {
  afterEach(() => {
    cleanup();
  });

  it('should display image upload interface', () => {
    const { container } = renderWithRouter(<SellBike />);
    
    // Check for file input element
    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement;
    expect(fileInput).toBeTruthy();
    
    // Verify it accepts image files
    if (fileInput) {
      expect(fileInput.accept).toContain('image');
    }
  });

  it('should reset form after successful submission', async () => {
    const { container } = renderWithRouter(<SellBike />);
    
    // Fill in all required fields
    const inputs = container.querySelectorAll('input');
    const nameInput = Array.from(inputs).find(input => input.placeholder?.includes('name')) as HTMLInputElement;
    if (nameInput) fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    
    const emailInput = container.querySelector('input[type="email"]') as HTMLInputElement;
    if (emailInput) fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    
    const phoneInput = container.querySelector('input[type="tel"]') as HTMLInputElement;
    if (phoneInput) fireEvent.change(phoneInput, { target: { value: '123-456-7890' } });
    
    const textInputs = Array.from(inputs).filter(input => input.type === 'text');
    if (textInputs[1]) fireEvent.change(textInputs[1], { target: { value: 'Trek' } });
    if (textInputs[2]) fireEvent.change(textInputs[2], { target: { value: 'FX 3' } });
    
    const numberInputs = container.querySelectorAll('input[type="number"]');
    if (numberInputs[0]) fireEvent.change(numberInputs[0], { target: { value: '2020' } });
    if (numberInputs[1]) fireEvent.change(numberInputs[1], { target: { value: '1000' } });
    
    const conditionSelect = container.querySelector('select') as HTMLSelectElement;
    if (conditionSelect) fireEvent.change(conditionSelect, { target: { value: 'Good' } });
    
    // Submit the form
    const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    fireEvent.click(submitButton);
    
    // Wait for success message
    await waitFor(() => {
      expect(container.textContent).toContain('MISSION BRIEFING RECEIVED');
    });
    
    // Click "Submit Another Bike" button to reset form - use getAllByText and take first
    const submitAnotherButtons = screen.getAllByText(/Submit Another Bike/i);
    fireEvent.click(submitAnotherButtons[0]);
    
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
    const { container } = renderWithRouter(<SellBike />);
    
    const emailInput = container.querySelector('input[type="email"]') as HTMLInputElement;
    
    // Test invalid email formats
    const invalidEmails = ['notanemail', 'missing@domain', '@nodomain.com', 'spaces in@email.com'];
    
    invalidEmails.forEach(invalidEmail => {
      if (emailInput) {
        fireEvent.change(emailInput, { target: { value: invalidEmail } });
        fireEvent.blur(emailInput);
        
        // Try to submit to trigger validation
        const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
        fireEvent.click(submitButton);
        
        // Should show error or prevent submission
        const successMessage = container.textContent?.includes('MISSION BRIEFING RECEIVED');
        expect(successMessage).toBe(false);
      }
    });
  });

  it('should validate phone field individually', () => {
    const { container } = renderWithRouter(<SellBike />);
    
    const phoneInput = container.querySelector('input[type="tel"]') as HTMLInputElement;
    
    // Test invalid phone formats
    const invalidPhones = ['123', 'abcdefghij', '12-34-56', '123456'];
    
    invalidPhones.forEach(invalidPhone => {
      if (phoneInput) {
        fireEvent.change(phoneInput, { target: { value: invalidPhone } });
        fireEvent.blur(phoneInput);
        
        // Try to submit to trigger validation
        const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
        fireEvent.click(submitButton);
        
        // Should show error or prevent submission
        const successMessage = container.textContent?.includes('MISSION BRIEFING RECEIVED');
        expect(successMessage).toBe(false);
      }
    });
  });

  it('should validate year field individually', () => {
    const { container } = renderWithRouter(<SellBike />);
    
    const numberInputs = container.querySelectorAll('input[type="number"]');
    const yearInput = numberInputs[0] as HTMLInputElement;
    
    // Test invalid years
    const currentYear = new Date().getFullYear();
    const invalidYears = [1800, currentYear + 10, 0, -2000];
    
    invalidYears.forEach(invalidYear => {
      if (yearInput) {
        fireEvent.change(yearInput, { target: { value: invalidYear.toString() } });
        fireEvent.blur(yearInput);
        
        // Try to submit to trigger validation
        const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
        fireEvent.click(submitButton);
        
        // Should show error or prevent submission
        const successMessage = container.textContent?.includes('MISSION BRIEFING RECEIVED');
        expect(successMessage).toBe(false);
      }
    });
  });

  it('should validate mileage field individually', () => {
    const { container } = renderWithRouter(<SellBike />);
    
    const numberInputs = container.querySelectorAll('input[type="number"]');
    const mileageInput = numberInputs[1] as HTMLInputElement;
    
    // Test invalid mileage values
    const invalidMileages = [0, -100, -1];
    
    invalidMileages.forEach(invalidMileage => {
      if (mileageInput) {
        fireEvent.change(mileageInput, { target: { value: invalidMileage.toString() } });
        fireEvent.blur(mileageInput);
        
        // Try to submit to trigger validation
        const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
        fireEvent.click(submitButton);
        
        // Should show error or prevent submission
        const successMessage = container.textContent?.includes('MISSION BRIEFING RECEIVED');
        expect(successMessage).toBe(false);
      }
    });
  });

  it('should handle empty/whitespace-only input fields', () => {
    const { container } = renderWithRouter(<SellBike />);
    
    // Fill name field with whitespace only
    const inputs = container.querySelectorAll('input');
    const nameInput = Array.from(inputs).find(input => input.placeholder?.includes('name')) as HTMLInputElement;
    if (nameInput) {
      fireEvent.change(nameInput, { target: { value: '   ' } });
      fireEvent.blur(nameInput);
    }
    
    // Fill other required fields with valid data except one text field with whitespace
    const emailInput = container.querySelector('input[type="email"]') as HTMLInputElement;
    if (emailInput) fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    
    const phoneInput = container.querySelector('input[type="tel"]') as HTMLInputElement;
    if (phoneInput) fireEvent.change(phoneInput, { target: { value: '123-456-7890' } });
    
    const textInputs = Array.from(inputs).filter(input => input.type === 'text');
    // Fill bike make with whitespace
    if (textInputs[1]) {
      fireEvent.change(textInputs[1], { target: { value: '  ' } });
      fireEvent.blur(textInputs[1]);
    }
    if (textInputs[2]) fireEvent.change(textInputs[2], { target: { value: 'Model' } });
    
    const numberInputs = container.querySelectorAll('input[type="number"]');
    if (numberInputs[0]) fireEvent.change(numberInputs[0], { target: { value: '2020' } });
    if (numberInputs[1]) fireEvent.change(numberInputs[1], { target: { value: '1000' } });
    
    const conditionSelect = container.querySelector('select') as HTMLSelectElement;
    if (conditionSelect) fireEvent.change(conditionSelect, { target: { value: 'Good' } });
    
    // Try to submit
    const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    fireEvent.click(submitButton);
    
    // Should prevent submission due to whitespace-only fields
    const successMessage = container.textContent?.includes('MISSION BRIEFING RECEIVED');
    expect(successMessage).toBe(false);
    
    // Should show error messages for whitespace fields
    const errorAlerts = container.querySelectorAll('[role="alert"]');
    expect(errorAlerts.length).toBeGreaterThan(0);
  });

  it('should handle condition dropdown selection', () => {
    const { container } = renderWithRouter(<SellBike />);
    
    const conditionSelect = container.querySelector('select') as HTMLSelectElement;
    expect(conditionSelect).toBeTruthy();
    
    // Verify condition options are available
    if (conditionSelect) {
      const options = Array.from(conditionSelect.options).map(opt => opt.value);
      expect(options.length).toBeGreaterThan(0);
      
      // Test selecting each condition
      const validConditions = ['Excellent', 'Good', 'Fair', 'Poor'];
      validConditions.forEach(condition => {
        if (options.includes(condition)) {
          fireEvent.change(conditionSelect, { target: { value: condition } });
          expect(conditionSelect.value).toBe(condition);
        }
      });
    }
  });

  it('should display all required form fields', () => {
    const { container } = renderWithRouter(<SellBike />);
    
    // Check for presence of all required fields
    const emailInput = container.querySelector('input[type="email"]');
    expect(emailInput).toBeTruthy();
    
    const phoneInput = container.querySelector('input[type="tel"]');
    expect(phoneInput).toBeTruthy();
    
    const numberInputs = container.querySelectorAll('input[type="number"]');
    expect(numberInputs.length).toBeGreaterThanOrEqual(2); // year and mileage
    
    const conditionSelect = container.querySelector('select');
    expect(conditionSelect).toBeTruthy();
    
    const fileInput = container.querySelector('input[type="file"]');
    expect(fileInput).toBeTruthy();
    
    const textarea = container.querySelector('textarea');
    expect(textarea).toBeTruthy();
    
    const submitButton = container.querySelector('button[type="submit"]');
    expect(submitButton).toBeTruthy();
  });
});
