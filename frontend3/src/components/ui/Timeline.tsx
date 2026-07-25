import { Check, Circle } from 'lucide-react';
import { cn } from '../../lib/utils';

interface TimelineStep {
  id: number;
  label: string;
  description?: string;
  status: 'completed' | 'active' | 'pending';
}

interface TimelineProps {
  steps: TimelineStep[];
  orientation?: 'vertical' | 'horizontal';
}

export default function Timeline({ steps, orientation = 'horizontal' }: TimelineProps) {
  if (orientation === 'vertical') {
    return (
      <div className="flex flex-col gap-0">
        {steps.map((step, i) => (
          <div key={step.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 z-10',
                step.status === 'completed' && 'bg-emerald-500 border-emerald-500',
                step.status === 'active' && 'bg-transparent border-emerald-500 animate-pulse-glow',
                step.status === 'pending' && 'bg-transparent border-[#2D3748]'
              )}>
                {step.status === 'completed'
                  ? <Check size={14} className="text-[#0D1117]" />
                  : <Circle size={8} className={step.status === 'active' ? 'text-emerald-400 fill-emerald-400' : 'text-[#2D3748] fill-[#2D3748]'} />
                }
              </div>
              {i < steps.length - 1 && (
                <div className={cn('w-0.5 h-10 mt-1', step.status === 'completed' ? 'bg-emerald-500/50' : 'bg-[#2D3748]/50')} />
              )}
            </div>
            <div className="pb-8">
              <p className={cn('text-sm font-semibold', step.status === 'pending' ? 'text-[#A1A1AA]' : 'text-[#F9FAFB]')}>{step.label}</p>
              {step.description && <p className="text-xs text-[#A1A1AA] mt-0.5">{step.description}</p>}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center w-full">
      {steps.map((step, i) => (
        <div key={step.id} className="flex items-center flex-1 last:flex-none">
          <div className="flex flex-col items-center gap-2">
            <div className={cn(
              'w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all duration-500',
              step.status === 'completed' && 'bg-emerald-500 border-emerald-500',
              step.status === 'active' && 'border-emerald-500 bg-emerald-500/10',
              step.status === 'pending' && 'border-[#2D3748] bg-transparent'
            )}>
              {step.status === 'completed'
                ? <Check size={16} className="text-[#0D1117] font-bold" />
                : <span className={cn('text-xs font-bold', step.status === 'active' ? 'text-emerald-400' : 'text-[#A1A1AA]')}>{step.id}</span>
              }
            </div>
            <span className={cn('text-xs font-medium whitespace-nowrap', step.status === 'pending' ? 'text-[#A1A1AA]' : 'text-[#F9FAFB]')}>
              {step.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className={cn('flex-1 h-0.5 mx-3 mb-5 transition-all duration-500', step.status === 'completed' ? 'bg-emerald-500/60' : 'bg-[#2D3748]/60')} />
          )}
        </div>
      ))}
    </div>
  );
}
