// src/components/forms/RadioGroup.tsx
'use client';
import { RequiredLabel } from "./RequiredLabel";
interface RadioGroupProps {
  label: string;
  options: string[];
  name: string;
  value: string;
  onChange: (value: string) => void;
}

export const RadioGroup = ({ label, options, name, value, onChange }: RadioGroupProps) => (
  <div>
    <RequiredLabel htmlFor="">{label}</RequiredLabel>
    <div className="flex items-center gap-8 mt-2">
      {options.map(option => (
        <label key={option} className="flex items-center gap-2 cursor-pointer">
          <input 
            type="radio" 
            name={name}
            value={option}
            checked={value === option}
            onChange={(e) => onChange(e.target.value)}
            className="hidden peer"
          />
          <span className="w-5 h-5 border-2 rounded-full border-gray-300 peer-checked:border-primary-teal flex items-center justify-center transition-all">
            <span className="w-2.5 h-2.5 rounded-full bg-primary-teal scale-0 peer-checked:scale-100 transition-transform"></span>
          </span>
          <span>{option}</span>
        </label>
      ))}
    </div>
  </div>
);