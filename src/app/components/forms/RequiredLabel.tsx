// src/components/forms/RequiredLabel.tsx
export const RequiredLabel = ({ htmlFor, children }: { htmlFor: string, children: React.ReactNode }) => (
  <label htmlFor={htmlFor} className="block text-sm font-medium text-dark-text mb-1.5">
    {children} <span className="text-red-500">*</span>
  </label>
);