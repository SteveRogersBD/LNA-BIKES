import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Select } from './Select';

describe('Select Component', () => {
  const options = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ];

  it('renders with label', () => {
    render(<Select label="Category" options={options} value="" onChange={() => {}} />);
    expect(screen.getByLabelText(/category/i)).toBeInTheDocument();
  });

  it('displays required asterisk when required', () => {
    render(<Select label="Category" options={options} value="" onChange={() => {}} required />);
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('renders all options', () => {
    render(<Select label="Category" options={options} value="" onChange={() => {}} />);
    expect(screen.getByText('Option 1')).toBeInTheDocument();
    expect(screen.getByText('Option 2')).toBeInTheDocument();
    expect(screen.getByText('Option 3')).toBeInTheDocument();
  });

  it('calls onChange handler when selection changes', async () => {
    const handleChange = vi.fn();
    const user = userEvent.setup();
    render(<Select label="Category" options={options} value="" onChange={handleChange} />);
    
    const select = screen.getByLabelText(/category/i);
    await user.selectOptions(select, 'option1');
    expect(handleChange).toHaveBeenCalledWith('option1');
  });

  it('displays error message when error prop is provided', () => {
    render(
      <Select
        label="Category"
        options={options}
        value=""
        onChange={() => {}}
        error="Please select a category"
      />
    );
    expect(screen.getByText('Please select a category')).toBeInTheDocument();
  });

  it('applies error styles when error is present', () => {
    render(
      <Select
        label="Category"
        options={options}
        value=""
        onChange={() => {}}
        error="Required field"
      />
    );
    const select = screen.getByLabelText(/category/i);
    expect(select).toHaveClass('border-[var(--accent-primary)]');
  });

  it('displays placeholder text', () => {
    render(
      <Select
        label="Category"
        options={options}
        value=""
        onChange={() => {}}
        placeholder="Choose a category"
      />
    );
    expect(screen.getByText('Choose a category')).toBeInTheDocument();
  });

  it('sets aria-invalid when error is present', () => {
    render(
      <Select
        label="Category"
        options={options}
        value=""
        onChange={() => {}}
        error="Required field"
      />
    );
    const select = screen.getByLabelText(/category/i);
    expect(select).toHaveAttribute('aria-invalid', 'true');
  });
});
