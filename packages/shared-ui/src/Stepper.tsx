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
    <div className={`w-full flex items-center justify-between gap-3 font-sans ${className}`}>
      {steps.map((step, idx) => {
        const stepNum = step.number ?? idx + 1;
        const stepLabel = step.title || step.label || `Step ${stepNum}`;
        const isCompleted = stepNum < currentStep;
        const isActive = stepNum === currentStep;

        return (
          <div key={stepNum} className="flex-1 flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-all ${
                  isCompleted
                    ? 'bg-[#137333] text-white shadow-xs'
                    : isActive
                    ? 'bg-[#1a73e8] text-white ring-4 ring-[#e8f0fe] shadow-xs'
                    : 'bg-[#f1f3f4] text-[#5f6368]'
                }`}
              >
                {isCompleted ? '✓' : stepNum}
              </span>
              <span
                className={`text-xs truncate font-sans ${
                  isActive ? 'text-[#1a73e8] font-medium' : isCompleted ? 'text-[#202124]' : 'text-[#5f6368]'
                }`}
              >
                {stepLabel}
              </span>
            </div>
            {/* Progress bar line */}
            <div
              className={`h-1.5 rounded-full w-full transition-all duration-300 ${
                isCompleted || isActive ? 'bg-[#1a73e8]' : 'bg-[#dadce0]'
              }`}
            />
          </div>
        );
      })}
    </div>
  );
};
