import React from 'react';

export interface InputProps {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  placeholder?: string;
  id?: string;
  name?: string;
  className?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  type = 'text',
  value,
  onChange,
  error,
  required = false,
  placeholder,
  id,
  name,
  className = '',
}) => {
  const inputId = id || name || label.toLowerCase().replace(/\s+/g, '-');
  
  const baseInputStyles = 'w-full px-4 py-2.5 bg-[var(--bg-panel)] border rounded-md text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 transition-all duration-200';
  
  const errorStyles = error
    ? 'border-[var(--accent-primary)] focus:ring-[var(--accent-primary)] focus:border-[var(--accent-primary)]'
    : 'border-gray-700 focus:ring-[var(--accent-secondary)] focus:border-[var(--accent-secondary)]';
  
  const inputClassName = `${baseInputStyles} ${errorStyles}`.trim();
  
  return (
    <div className={`flex flex-col gap-1.5 ${className}`.trim()}>
      <label
        htmlFor={inputId}
        className="text-sm font-medium text-[var(--text-primary)] mission-label"
      >
        {label}
        {required && <span className="text-[var(--accent-primary)] ml-1">*</span>}
      </label>
      <input
        id={inputId}
        name={name || inputId}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className={inputClassName}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
      />
      {error && (
        <span
          id={`${inputId}-error`}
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
