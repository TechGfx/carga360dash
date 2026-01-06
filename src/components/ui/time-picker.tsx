"use client";

import React, { useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface TimePickerProps {
  date: Date | undefined;
  onTimeChange: (part: 'hours' | 'minutes', value: number) => void;
}

const TimeColumn = ({
  values,
  selectedValue,
  onSelect,
  className,
}: {
  values: string[];
  selectedValue: string;
  onSelect: (value: string) => void;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll the selected value into view
    const selectedElement = ref.current?.querySelector(`[data-value="${selectedValue}"]`);
    selectedElement?.scrollIntoView({ block: 'center' });
  }, [selectedValue]);

  return (
    <div ref={ref} className={cn("h-40 overflow-y-scroll snap-y snap-mandatory scroll-smooth hide-scrollbar", className)}>
      <div className="flex flex-col items-center">
        {/* Add padding elements for snapping */}
        <div className="h-[4.5rem] shrink-0"></div>
        {values.map((value) => (
          <button
            key={value}
            data-value={value}
            onClick={() => onSelect(value)}
            className={cn(
              'w-16 h-8 flex items-center justify-center text-lg snap-center shrink-0 rounded-md transition-all',
              selectedValue === value
                ? 'bg-primary text-primary-foreground font-bold'
                : 'text-muted-foreground hover:bg-accent'
            )}
          >
            {value}
          </button>
        ))}
        <div className="h-[4.5rem] shrink-0"></div>
      </div>
    </div>
  );
};

export function TimePicker({ date, onTimeChange }: TimePickerProps) {
    const hours = Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0'));
    const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'));
    const ampm = ['AM', 'PM'];

    const selectedHour = date ? date.getHours() : 0;
    const selectedMinute = date ? date.getMinutes() : 0;

    const displayHour = (selectedHour % 12 === 0 ? 12 : selectedHour % 12).toString().padStart(2, '0');
    const displayMinute = selectedMinute.toString().padStart(2, '0');
    const displayAmPm = selectedHour >= 12 ? 'PM' : 'AM';

    const handleHourChange = (hourStr: string) => {
        let newHour = parseInt(hourStr, 10);
        if (displayAmPm === 'PM' && newHour !== 12) newHour += 12;
        if (displayAmPm === 'AM' && newHour === 12) newHour = 0;
        onTimeChange('hours', newHour);
    };

    const handleAmPmChange = (amPmStr: string) => {
        let currentHour = date ? date.getHours() : 0;
        if (amPmStr === 'PM' && currentHour < 12) {
            onTimeChange('hours', currentHour + 12);
        } else if (amPmStr === 'AM' && currentHour >= 12) {
            onTimeChange('hours', currentHour - 12);
        }
    };

    return (
        <div className="flex justify-center items-center gap-2 p-2">
            <TimeColumn values={hours} selectedValue={displayHour} onSelect={handleHourChange} />
            <div className="text-2xl font-bold text-muted-foreground">:</div>
            <TimeColumn values={minutes} selectedValue={displayMinute} onSelect={(m) => onTimeChange('minutes', parseInt(m, 10))} />
            <div className="flex flex-col gap-2">
                {ampm.map(val => (
                    <button
                        key={val}
                        onClick={() => handleAmPmChange(val)}
                        className={cn('w-12 h-10 flex items-center justify-center text-sm font-semibold rounded-md transition-all',
                            displayAmPm === val ? 'bg-primary text-primary-foreground' : 'bg-muted/50 hover:bg-accent'
                        )}
                    >
                        {val}
                    </button>
                ))}
            </div>
        </div>
    );
}
