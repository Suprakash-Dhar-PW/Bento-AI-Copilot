import React, { useState, useEffect } from 'react';
import { Search, Activity, HeartPulse, BrainCircuit, ListOrdered } from 'lucide-react';
import { cn } from '../utils/cn';

const steps = [
  { text: 'Researching ESPN...', icon: Search },
  { text: 'Researching statistics...', icon: Activity },
  { text: 'Checking injuries...', icon: HeartPulse },
  { text: 'Calculating Expected Value...', icon: BrainCircuit },
  { text: 'Ranking Opportunities...', icon: ListOrdered },
];

export function DynamicLoader() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Cycle through steps every 1.5 seconds
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  const Icon = steps[currentStep].icon;

  return (
    <div className="flex flex-col items-center justify-center p-12 bg-white/5 border border-white/5 rounded-2xl">
      <div className="relative w-16 h-16 flex items-center justify-center mb-6">
        <div className="absolute inset-0 border-4 border-accent/20 border-t-accent rounded-full animate-spin"></div>
        <Icon className="w-6 h-6 text-accent-blue animate-pulse" />
      </div>
      
      <div className="h-8 relative w-full flex justify-center">
        {steps.map((step, idx) => (
          <p
            key={idx}
            className={cn(
              "absolute text-sm font-medium transition-all duration-500",
              idx === currentStep 
                ? "opacity-100 transform translate-y-0 text-white"
                : "opacity-0 transform translate-y-2 text-slate-500"
            )}
          >
            {step.text}
          </p>
        ))}
      </div>
    </div>
  );
}
