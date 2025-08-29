// src/components/forms/MultiStepIndicator.tsx
import { Check } from 'lucide-react';

interface MultiStepIndicatorProps {
  steps: string[];
  currentStep: number;
}

export const MultiStepIndicator = ({ steps, currentStep }: MultiStepIndicatorProps) => {
  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-xs flex items-center justify-between relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-border-soft"></div>
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-primary-teal transition-all duration-500"
          style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
        ></div>
        
        {steps.map((label, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isActive = stepNumber === currentStep;

          return (
            <div key={index} className="z-10 flex flex-col items-center">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all duration-300
                  ${isCompleted ? 'bg-primary-teal border-primary-teal text-white' : ''}
                  ${isActive ? 'bg-white border-primary-teal' : ''}
                  ${!isCompleted && !isActive ? 'bg-white border-border-soft' : ''}
                `}
              >
                {isCompleted ? <Check size={16} /> : null}
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-2 text-sm text-subtle-text">{steps[currentStep - 1]}</p>
    </div>
  );
};