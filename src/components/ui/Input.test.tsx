import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './Input';

describe('Input Component', () => {
  it('renders with label', () => {
    render(<Input label="Email" value="" onChange={() => {}} />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  });

  it('displays required asterisk when required', () => {
    render(<Input label="Email" value="" onChange={() => {}} required />);
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('calls onChange handler when value changes', async () => {
    const handleChange = vi.fn();
    const user = userEvent.setup();
    render(<Input label="Email" value="" onChange={handleChange} />);
    
    const input = screen.getByLabelText(/email/i);
    await user.type(input, 'test');
    expect(handleChange).toHaveBeenCalled();
  });

  it('displays error message when error prop is provided', () => {
    render(
      <Input
        label="Email"
        value=""
        onChange={() => {}}
        error="Invalid email format"
      />
    );
    expect(screen.getByText('Invalid email format')).toBeInTheDocument();
  });

  it('applies error styles when error is present', () => {
    render(
      <Input
        label="Email"
        value=""
        onChange={() => {}}
        error="Invalid email"
      />
    );
    const input = screen.getByLabelText(/email/i);
    expect(input).toHaveClass('border-[var(--accent-primary)]');
  });

  it('displays placeholder text', () => {
    render(
      <Input
        label="Email"
        value=""
        onChange={() => {}}
        placeholder="Enter your email"
      />
    );
    expect(screen.getByPlaceholderText('Enter your email')).toBeInTheDocument();
  });

  it('sets aria-invalid when error is present', () => {
    render(
      <Input
        label="Email"
        value=""
        onChange={() => {}}
        error="Invalid email"
      />
    );
    const input = screen.getByLabelText(/email/i);
    expect(input).toHaveAttribute('aria-invalid', 'true');
  });
});
