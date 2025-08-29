// src/components/forms/InputField.tsx
import React from 'react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(({ label, id, ...props }, ref) => {
  return (
    <div className="w-full">
      <label htmlFor={id} className="block text-sm font-medium text-dark-text mb-1.5">
        {label}
      </label>
      <input
        id={id}
        ref={ref}
        className="block w-full rounded-lg border border-border-soft bg-white px-3 py-2 text-dark-text placeholder-gray-400 shadow-sm focus:border-primary-teal focus:outline-none focus:ring-1 focus:ring-primary-teal sm:text-sm"
        {...props}
      />
    </div>
  );
});

InputField.displayName = 'InputField';