
import React from 'react';
import { Check, Truck, Package, MapPin, Clock } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface TimelineStep {
  title: string;
  description?: string;
  date?: string;
  status: 'completed' | 'current' | 'pending';
  icon?: React.ElementType;
}

export function Timeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <div className="relative">
      {/* Vertical Line */}
      <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-slate-200" />

      <div className="space-y-8">
        {steps.map((step, idx) => {
          const Icon = step.icon || Check;
          const isLast = idx === steps.length - 1;

          return (
            <div key={idx} className="relative flex gap-6">
              {/* Icon Bubble */}
              <div 
                className={cn(
                  "relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 transition-all duration-500",
                  step.status === 'completed' ? "bg-primary border-primary text-white" :
                  step.status === 'current' ? "bg-white border-primary text-primary animate-pulse" :
                  "bg-slate-100 border-slate-200 text-slate-400"
                )}
              >
                <Icon className="h-5 w-5" />
              </div>

              {/* Content */}
              <div className={cn(
                "flex flex-col pt-1 transition-all duration-500",
                step.status === 'pending' ? "opacity-50" : "opacity-100"
              )}>
                <h4 className="text-sm font-bold text-slate-900">{step.title}</h4>
                {step.description && (
                    <p className="text-sm text-slate-500 mt-1">{step.description}</p>
                )}
                {step.date && (
                    <div className="flex items-center gap-1 mt-2 text-xs font-medium text-slate-400">
                        <Clock className="h-3 w-3" /> {step.date}
                    </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
