import React from 'react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  label: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  id?: string;
  name?: string;
  placeholder?: string;
  className?: string;
}

export const Select: React.FC<SelectProps> = ({
  label,
  options,
  value,
  onChange,
  error,
  required = false,
  id,
  name,
  placeholder = 'Select an option',
  className = '',
}) => {
  const selectId = id || name || label.toLowerCase().replace(/\s+/g, '-');
  
  const baseSelectStyles = 'w-full px-4 py-2.5 bg-[var(--bg-panel)] border rounded-md text-[var(--text-primary)] focus:outline-none focus:ring-2 transition-all duration-200 cursor-pointer';
  
  const errorStyles = error
    ? 'border-[var(--accent-primary)] focus:ring-[var(--accent-primary)] focus:border-[var(--accent-primary)]'
    : 'border-gray-700 focus:ring-[var(--accent-secondary)] focus:border-[var(--accent-secondary)]';
  
  const selectClassName = `${baseSelectStyles} ${errorStyles}`.trim();
  
  return (
    <div className={`flex flex-col gap-1.5 ${className}`.trim()}>
      <label
        htmlFor={selectId}
        className="text-sm font-medium text-[var(--text-primary)] mission-label"
      >
        {label}
        {required && <span className="text-[var(--accent-primary)] ml-1">*</span>}
      </label>
      <select
        id={selectId}
        name={name || selectId}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className={selectClassName}
        aria-invalid={!!error}
        aria-describedby={error ? `${selectId}-error` : undefined}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <span
          id={`${selectId}-error`}
          className="text-sm text-[var(--accent-primary)] flex items-center gap-1"
          role="alert"
        >
          <svg
            className="w-4 h-4"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          {error}
        </span>
      )}
    </div>
  );
};
