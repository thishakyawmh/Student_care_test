import React from 'react';

export interface StepItem {
  number?: number;
  label?: string;
  title?: string;
  description?: string;
}

export interface StepperProps {
  steps: StepItem[];
  currentStep: number;
  className?: string;
}

export const Stepper: React.FC<StepperProps> = ({ steps, currentStep, className = '' }) => {
  return (
    <div className={`w-full flex items-center justify-between gap-3 ${className}`}>
      {steps.map((step, idx) => {
        const stepNum = step.number ?? idx + 1;
        const stepLabel = step.title || step.label || `Step ${stepNum}`;
        const isCompleted = stepNum < currentStep;
        const isActive = stepNum === currentStep;

        return (
          <div key={stepNum} className="flex-1 flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  isCompleted
                    ? 'bg-[#146c43] text-white'
                    : isActive
                    ? 'bg-[#6750a4] text-white ring-2 ring-[#eaddff]'
                    : 'bg-[#e2e8f0] text-[#49454f]'
                }`}
              >
                {isCompleted ? '✓' : stepNum}
              </span>
              <span
                className={`text-xs font-medium truncate ${
                  isActive ? 'text-[#6750a4] font-bold' : isCompleted ? 'text-[#1d1b20]' : 'text-[#79747e]'
                }`}
              >
                {stepLabel}
              </span>
            </div>
            {/* Progress bar line */}
            <div
              className={`h-1.5 rounded-full w-full ${
                isCompleted || isActive ? 'bg-[#6750a4]' : 'bg-[#e2e8f0]'
              }`}
            />
          </div>
        );
      })}
    </div>
  );
};
