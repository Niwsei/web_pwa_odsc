// src/components/forms/PickerInput.tsx
import { RequiredLabel } from "./RequiredLabel";
interface PickerInputProps {
  label: string;
  icon: React.ReactNode;
  placeholder: string;
}

export const PickerInput = ({ label, icon, placeholder }: PickerInputProps) => (
  <div>
    <RequiredLabel htmlFor="">{label}</RequiredLabel>
    <button type="button" className="w-full flex items-center gap-3 text-left rounded-lg border border-border-soft bg-white px-3 py-2.5 text-dark-text placeholder-gray-400 shadow-sm focus:border-primary-teal focus:outline-none focus:ring-1 focus:ring-primary-teal sm:text-sm">
      {icon}
      <span className="text-gray-500">{placeholder}</span>
    </button>
  </div>
);