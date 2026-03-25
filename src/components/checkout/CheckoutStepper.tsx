
import { Check } from 'lucide-react';

interface Step {
  id: number;
  name: string;
  description: string;
}

interface CheckoutStepperProps {
  currentStep: number;
  steps: Step[];
}

export default function CheckoutStepper({ currentStep, steps }: CheckoutStepperProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1">
            <div className="flex flex-col items-center flex-1">
              {/* Step circle */}
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all ${
                  currentStep > step.id
                    ? 'bg-green-600 text-white'
                    : currentStep === step.id
                    ? 'bg-primary-600 text-white ring-4 ring-primary-200'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {currentStep > step.id ? (
                  <Check className="w-6 h-6" />
                ) : (
                  step.id
                )}
              </div>
              
              {/* Step name */}
              <div className="mt-2 text-center">
                <p className={`text-sm font-semibold ${
                  currentStep >= step.id ? 'text-primary-900' : 'text-gray-500'
                }`}>
                  {step.name}
                </p>
                <p className="text-xs text-gray-500 hidden md:block">
                  {step.description}
                </p>
              </div>
            </div>

            {/* Connector line */}
            {index < steps.length - 1 && (
              <div
                className={`h-1 flex-1 mx-2 transition-all ${
                  currentStep > step.id ? 'bg-green-600' : 'bg-gray-200'
                }`}
                style={{ marginTop: '-2rem' }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}